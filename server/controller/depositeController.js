// controller/depositController.js
const db = require("../db");

// ✅ Make a deposit into affiliate_wallet
exports.depositFunds = async (req, res) => {
  try {
    const userId = req.query.userId;
    const { amount, payment_method_id } = req.body;

    if (!userId || !amount || !payment_method_id) {
      return res.status(400).json({
        success: false,
        error: "User ID, amount, and method are required",
      });
    }

    if (typeof amount !== "number" || amount <= 0) {
      return res.status(400).json({
        success: false,
        error: "Invalid amount - must be a positive number",
      });
    }

    // ✅ Check if wallet exists, else create it
    const [wallet] = await db.query(
      "SELECT id FROM affiliate_wallets WHERE user_id = ?",
      [userId]
    );

    console.log('debug')

    if (!wallet.length) {
      await db.query(
        `INSERT INTO affiliate_wallets 
        (user_id, balance, pending, lifetime_earnings, payout_threshold, created_at, updated_at)
        VALUES (?, 0, 0, 0, 100, NOW(), NOW())`,
        [userId]
      );
    }

    // ✅ Start transaction
    await db.query("START TRANSACTION");

    try {
      // 1. Update wallet balance
      await db.query(
        "UPDATE affiliate_wallets SET balance = balance + ? WHERE user_id = ?",
        [amount, userId]
      );

      // 2. Insert deposit record
      const [result] = await db.query(
        `INSERT INTO affiliate_deposit
        (user_id, amount, payment_method_id, status, created_at) 
        VALUES (?, ?, ?, 'success', NOW())`,
        [userId, amount, payment_method_id|| null]
      );

      await db.query("COMMIT");

      return res.json({
        success: true,
        depositId: result.insertId,
        message: "Deposit successful",
      });
    } catch (err) {
      await db.query("ROLLBACK");
      throw err;
    }
  } catch (err) {
    console.error("Deposit error:", err);
    res.status(500).json({
      success: false,
      error: "Failed to process deposit",
      details: process.env.NODE_ENV === "development" ? err.message : undefined,
    });
  }
};

// ✅ Get deposit history
exports.getDeposits = async (req, res) => {
  try {
    const userId = req.query.userId;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: "User ID is required",
      });
    }

    const [deposits] = await db.query(
      `SELECT 
         id, 
         amount, 
         payment_method_id, 
       
         status, 
         DATE_FORMAT(created_at, '%Y-%m-%d %H:%i:%s') AS createdAt 
       FROM affiliate_deposit
       WHERE user_id = ? 
       ORDER BY created_at DESC`,
      [userId]
    );

    res.json({
      success: true,
      deposits,
    });
  } catch (err) {
    console.error("Error fetching deposits:", err);
    res.status(500).json({
      success: false,
      error: "Failed to get deposits",
    });
  }
};
