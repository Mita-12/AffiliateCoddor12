const db = require('../db');

// Helper function to format wallet response
const formatWalletResponse = (wallet) => ({
  balance: wallet.balance,
  pending: wallet.pending,
  lifetimeEarnings: wallet.lifetime_earnings,
  payoutThreshold: wallet.payout_threshold,
  nextPayoutDate: wallet.next_payout_date
});

// Get wallet balance
exports.getWalletBalance = async (req, res) => {
  try {
    const userId = req.query.userId;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    // Get wallet balance from database
    const [wallet] = await db.query(`
      SELECT 
        balance,
        pending,
        lifetime_earnings,
        payout_threshold,
        DATE_FORMAT(DATE_ADD(NOW(), INTERVAL 7 DAY), '%Y-%m-%d') AS next_payout_date
      FROM affiliate_wallets
      WHERE user_id = ?
    `, [userId]);

    // If no wallet exists, create one with default values
    if (!wallet || wallet.length === 0) {
      const [earnings] = await db.query(`
        SELECT 
          COALESCE(SUM(commission), 0) AS total_earnings,
          COALESCE(SUM(CASE WHEN status = 'pending' THEN commission ELSE 0 END), 0) AS pending_earnings
        FROM refer
        WHERE user_id = ?
      `, [userId]);

      const totalEarnings = earnings[0].total_earnings;
      const pendingEarnings = earnings[0].pending_earnings;
      const availableBalance = totalEarnings - pendingEarnings;

      await db.query(`
        INSERT INTO affiliate_wallets (
          user_id,
          balance,
          pending,
          lifetime_earnings,
          payout_threshold,
          created_at,
          updated_at
        ) VALUES (?, ?, ?, ?, 100, NOW(), NOW())
      `, [userId, availableBalance, pendingEarnings, totalEarnings]);

      return res.json({
        success: true,
        wallet: {
          balance: availableBalance,
          pending: pendingEarnings,
          lifetimeEarnings: totalEarnings,
          payoutThreshold: 100,
          nextPayoutDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        }
      });
    }

    res.json({
      success: true,
      wallet: {
        balance: wallet[0].balance,
        pending: wallet[0].pending,
        lifetimeEarnings: wallet[0].lifetime_earnings,
        payoutThreshold: wallet[0].payout_threshold,
        nextPayoutDate: wallet[0].next_payout_date
      }
    });

  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({
      success: false,
      error: 'Database operation failed',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Request withdrawal
exports.requestWithdrawal = async (req, res) => {
  try {
    const userId = req.query.userId; // Get from query params
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required as query parameter'
      });
    }

    const { amount, methodId } = req.body;

    // Validate amount
    if (typeof amount !== 'number' || amount <= 0) {
      return res.status(400).json({
        success: false,
        error: 'Invalid amount - must be a positive number'
      });
    }

    // Validate methodId
    if (!methodId || typeof methodId !== 'number') {
      return res.status(400).json({
        success: false,
        error: 'Valid payment method ID required'
      });
    }

    // Check wallet exists
    const [wallet] = await db.query(
      'SELECT balance FROM affiliate_wallets WHERE user_id = ?',
      [userId]
    );

    if (!wallet.length) {
      return res.status(404).json({
        success: false,
        error: 'Wallet not found for this user'
      });
    }

    // Check sufficient balance
    if (amount > wallet[0].balance) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient balance'
      });
    }

    // Process withdrawal
    await db.query('START TRANSACTION');

    try {
      // Deduct from wallet
      await db.query(
        'UPDATE affiliate_wallets SET balance = balance - ? WHERE user_id = ?',
        [amount, userId]
      );

      // Create withdrawal record
      const [result] = await db.query(
        `INSERT INTO affiliate_withdrawals 
        (user_id, amount, payment_method_id, status, created_at)
        VALUES (?, ?, ?, 'pending', NOW())`,
        [userId, amount, methodId]
      );

      await db.query('COMMIT');

      res.json({
        success: true,
        withdrawalId: result.insertId,
        message: 'Withdrawal request submitted'
      });

    } catch (err) {
      await db.query('ROLLBACK');
      throw err;
    }

  } catch (err) {
    console.error('Withdrawal processing error:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to process withdrawal',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// controller/walletController.js

// Get payment methods - matches getWalletBalance pattern
exports.getPaymentMethods = async (req, res) => {
  try {
    const userId = req.query.userId;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const [methods] = await db.query(`
      SELECT 
        id,
        type,
        details,
        is_primary AS isPrimary,
        created_at AS createdAt
      FROM affiliate_payment_methods
      WHERE user_id = ?
      ORDER BY is_primary DESC, created_at DESC
    `, [userId]);

    res.json({
      success: true,
      methods: methods || [] // Always return array even if empty
    });

  } catch (err) {
    console.error('Error getting payment methods:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to get payment methods',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Add payment method - standardized response
exports.addPaymentMethod = async (req, res) => {
  try {
    const userId = req.query.userId;
    const { type, details } = req.body;
    
    if (!userId || !type || !details) {
      return res.status(400).json({
        success: false,
        error: 'User ID, type and details are required'
      });
    }

    // Check if this is the first method (will be set as primary)
    const [existingMethods] = await db.query(`
      SELECT COUNT(*) AS count 
      FROM affiliate_payment_methods 
      WHERE user_id = ?
    `, [userId]);

    const isPrimary = existingMethods[0].count === 0;

    // Insert new payment method
    const [result] = await db.query(`
      INSERT INTO affiliate_payment_methods (
        user_id,
        type,
        details,
        is_primary,
        created_at,
        updated_at
      ) VALUES (?, ?, ?, ?, NOW(), NOW())
    `, [userId, type, details, isPrimary]);

    // Return the created method in same format as get
    const [method] = await db.query(`
      SELECT 
        id,
        type,
        details,
        is_primary AS isPrimary,
        created_at AS createdAt
      FROM affiliate_payment_methods
      WHERE id = ?
    `, [result.insertId]);

    res.json({
      success: true,
      method: method[0],
      message: 'Payment method added successfully'
    });

  } catch (err) {
    console.error('Error adding payment method:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to add payment method',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Set primary method - standardized response
exports.setPrimaryMethod = async (req, res) => {
  try {
    const userId = req.query.userId;
    const { methodId } = req.body;
    
    if (!userId || !methodId) {
      return res.status(400).json({
        success: false,
        error: 'User ID and Method ID are required'
      });
    }

    // Start transaction
    await db.query('START TRANSACTION');

    try {
      // Reset all primary methods for this user
      await db.query(`
        UPDATE affiliate_payment_methods
        SET is_primary = false
        WHERE user_id = ?
      `, [userId]);

      // Set the new primary method
      await db.query(`
        UPDATE affiliate_payment_methods
        SET is_primary = true
        WHERE id = ? AND user_id = ?
      `, [methodId, userId]);

      await db.query('COMMIT');

      res.json({
        success: true,
        message: 'Primary payment method updated successfully'
      });

    } catch (err) {
      await db.query('ROLLBACK');
      throw err;
    }

  } catch (err) {
    console.error('Error setting primary payment method:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to set primary payment method',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// Delete payment method - standardized response
exports.deletePaymentMethod = async (req, res) => {
  try {
    const userId = req.query.userId;
    const methodId = req.params.id;
    
    if (!userId || !methodId) {
      return res.status(400).json({
        success: false,
        error: 'User ID and Method ID are required'
      });
    }

    // Check if method exists and belongs to user
    const [method] = await db.query(`
      SELECT is_primary 
      FROM affiliate_payment_methods 
      WHERE id = ? AND user_id = ?
    `, [methodId, userId]);

    if (!method.length) {
      return res.status(404).json({
        success: false,
        error: 'Payment method not found'
      });
    }

    // Can't delete primary method if there are others
    if (method[0].is_primary) {
      const [otherMethods] = await db.query(`
        SELECT COUNT(*) AS count 
        FROM affiliate_payment_methods 
        WHERE user_id = ? AND id != ?
      `, [userId, methodId]);

      if (otherMethods[0].count > 0) {
        return res.status(400).json({
          success: false,
          error: 'Cannot delete primary payment method. Set another method as primary first.'
        });
      }
    }

    // Delete the method
    await db.query(`
      DELETE FROM affiliate_payment_methods
      WHERE id = ? AND user_id = ?
    `, [methodId, userId]);

    res.json({
      success: true,
      message: 'Payment method deleted successfully'
    });

  } catch (err) {
    console.error('Error deleting payment method:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to delete payment method',
      details: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};
// Get transactions
exports.getTransactions = async (req, res) => {
  try {
    const userId = req.query.userId;
    const { limit = 5, offset = 0 } = req.query;
    
    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    const [transactions] = await db.query(`
      SELECT 
        id,
        amount,
        status,
        payment_method_id AS methodId,
        DATE_FORMAT(created_at, '%Y-%m-%d') AS date,
        'withdrawal' AS type
      FROM affiliate_withdrawals
      WHERE user_id = ?
      ORDER BY created_at DESC
      LIMIT ? OFFSET ?
    `, [userId, parseInt(limit), parseInt(offset)]);

    // Get payment method names for each transaction
    const transactionsWithMethods = await Promise.all(
      transactions.map(async tx => {
        const [method] = await db.query(`
          SELECT type FROM affiliate_payment_methods WHERE id = ?
        `, [tx.methodId]);
        
        return {
          ...tx,
          method: method[0]?.type || 'Unknown'
        };
      })
    );

    res.json({
      success: true,
      transactions: transactionsWithMethods
    });

  } catch (err) {
    console.error('Error getting transactions:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to get transactions'
    });
  }
};