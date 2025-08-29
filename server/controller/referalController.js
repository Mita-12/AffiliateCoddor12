// const db = require('../db');
// const { v4: uuidv4 } = require('uuid');

// // Generate a referal code for a user
// exports.generateReferalCode = async (req, res) => {
//     try {
//         const { userId } = req.body;
        
//         if (!userId) {
//             return res.status(400).json({ success: false, message: 'User ID is required' });
//         }

//         // Generate a unique referal code
//         const referalCode = uuidv4().substring(0, 8).toUpperCase();

//         // Check if user already has a referal code
//         const [existing] = await db.query('SELECT * FROM referal WHERE user_id = ?', [userId]);
        
//         if (existing.length > 0) {
//             return res.status(200).json({ 
//                 success: true, 
//                 message: 'User already has a referal code',
//                 referalCode: existing[0].referal_code 
//             });
//         }

//         // Insert new referal code
//         await db.query(
//             'INSERT INTO referal (user_id, referal_code, created_at) VALUES (?, ?, NOW())',
//             [userId, referalCode],
            
//         );

//         res.status(201).json({ success: true, referalCode });
//     } catch (error) {
//         console.error('Error generating referal code:', error);
//         res.status(500).json({ success: false, message: 'Internal server error' });
//     }
// };

// // Track a referal click
// exports.trackReferalClick = async (req, res) => {
//     try {
//         const { referalCode } = req.params;
        
//         if (!referalCode) {
//             return res.status(400).json({ success: false, message: 'Referal code is required' });
//         }

//         // Find the referring user
//         const [referrer] = await db.query('SELECT * FROM referal WHERE referal_code = ?', [referalCode]);
        
//         if (referrer.length === 0) {
//             return res.status(404).json({ success: false, message: 'Invalid referal code' });
//         }

//         // Update click count (you might want to add a clicks column to your table)
//         await db.query(
//             'UPDATE referal SET clicks = IFNULL(clicks, 0) + 1 WHERE id = ?',
//             [referrer[0].id]
//         );

//         res.status(200).json({ success: true });
//     } catch (error) {
//         console.error('Error tracking referal click:', error);
//         res.status(500).json({ success: false, message: 'Internal server error' });
//     }
// };

// // Get referal history for a user
// // In your backend route handler
// exports.getReferalHistory = async (req, res) => {
//   try {
//     // const userId = req.body; // Get from authenticated user
//     // console.log(userId);
    
//     const [referals] = await db.query(`SELECT * FROM referal`, []);

//     res.status(200).json({ success: true, referals: referals || [] });

//   } catch (error) {
//     console.error('Error getting referral history:', error);
//     res.status(500).json({ success: false, message: 'Internal server error' });
//   }
// };

// // Track when a referred user signs up
// exports.trackReferalSignup = async (req, res) => {
//     try {
//         const { referalCode, newUserId } = req.body;
        
//         if (!referalCode || !newUserId) {
//             return res.status(400).json({ success: false, message: 'Referal code and new user ID are required' });
//         }

//         // Find the referring user
//         const [referrer] = await db.query('SELECT * FROM referal WHERE referal_code = ?', [referalCode]);
        
//         if (referrer.length === 0) {
//             return res.status(404).json({ success: false, message: 'Invalid referal code' });
//         }

//         // Update the referal record with the new user
//         await db.query(
//             'UPDATE referal SET joined_count = IFNULL(joined_count, 0) + 1, referred_user_id = ? WHERE id = ?',
//             [newUserId, referrer[0].id]
//         );

//         res.status(200).json({ success: true });
//     } catch (error) {
//         console.error('Error tracking referal signup:', error);
//         res.status(500).json({ success: false, message: 'Internal server error' });
//     }
// };

// // Get referal statistics for dashboard
// // Get referal stats with proper authorization
// // In referalController.js
// // Example using Sequelize
// exports.getReferalStats = async (req, res) => {
//   try {
//     const totalReferals = await Referal.count();
//     const totalClicks = await Click.count(); // Example - add your actual metrics
//    const [totalJoined] = await db.query(`
//       SELECT COUNT(*) as count 
//       FROM referral 
//       WHERE status = 'completed'
//     `);
//     // Add other calculations as needed
    
//     res.status(200).json({
//       success: true,
//       totalReferals,
//       totalClicks,
//       totalJoined,
//       earnings: 0, // Replace with actual calculation
//       referalRevenue: 0, // Replace with actual calculation
//       domainSells: 0 // Replace with actual calculation
//     });
//   } catch (error) {
//     res.status(500).json({ success: false, message: error.message });
//   }
// };

// ;



const db = require('../db');
const { v4: uuidv4 } = require('uuid');

// Generate a unique referral code
const generateReferralCode = () => uuidv4().substring(0, 8).toUpperCase();

// Check if code exists in database
async function checkCodeExists(code) {
  const [existing] = await db.query(
    'SELECT id FROM refer WHERE referral_code = ?',
    [code]
  );
  return existing.length > 0;
}

// Generate referral code for a user
exports.generateReferralCode = async (req, res) => {
  try {
    const { userId } = req.body;
    const userName = req.user?.name;
    const email = req.user?.email;
    
    if (!userId) {
      return res.status(400).json({ 
        success: false, 
        message: 'User ID is required' 
      });
    }

    // Check for existing code
    const [existing] = await db.query(
      'SELECT referral_code FROM refer WHERE user_id = ?', 
      [userId]
    );

    if (existing.length > 0) {
      return res.json({ 
        success: true, 
        referralCode: existing[0].referral_code 
      });
    }

    // Generate and verify unique code
    let referralCode;
    let attempts = 0;
    const maxAttempts = 5;
    
    do {
      referralCode = generateReferralCode();
      attempts++;
      if (attempts > maxAttempts) {
        throw new Error('Failed to generate unique referral code');
      }
    } while (await checkCodeExists(referralCode));

    // Insert new record
    await db.query(
      `INSERT INTO refer (user_id, name, email, referal_code, status, created_at)
       VALUES (?, ?, ?, ?, 'active', NOW())`,
      [userId, userName, email, referralCode]
    );

    res.status(201).json({ 
      success: true, 
      referralCode 
    });
  } catch (error) {
    console.error('Error generating referral code:', error);
    res.status(500).json({ 
      success: false, 
      message: error.message || 'Failed to generate referral code'
    });
  }
};

// Track referral click
exports.trackReferralClick = async (req, res) => {
  try {
    const { referralCode } = req.params;
    
    if (!referralCode) {
      return res.status(400).json({ 
        success: false, 
        message: 'Referral code is required' 
      });
    }

    // Update click count
    await db.query(
      `UPDATE refer 
       SET clicks = IFNULL(clicks, 0) + 1 
       WHERE referral_code = ?`,
      [referralCode]
    );

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error tracking referral click:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};

// Track referral signup
exports.trackReferralSignup = async (req, res) => {
  try {
    const { referralCode, newUserId } = req.body;
    
    if (!referralCode || !newUserId) {
      return res.status(400).json({ 
        success: false, 
        message: 'Referral code and new user ID are required' 
      });
    }

    // Update referral record
    await db.query(
      `UPDATE refer 
       SET referred_user_id = ?, 
           status = 'pending',
           updated_at = NOW()
       WHERE referral_code = ?`,
      [newUserId, referralCode]
    );

    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error tracking referral signup:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};

// Get admin statistics (all referrals)
exports.getReferStats = async (req, res) => {
  try {
    const [stats] = await db.query(`
      SELECT 
        COUNT(*) AS totalClicks,
        COUNT(DISTINCT user_id) AS totalReferrals,
        SUM(commission) AS totalEarnings,
        SUM(CASE WHEN status = 'paid' THEN commission ELSE 0 END) AS paid,
        SUM(CASE WHEN status = 'pending' THEN commission ELSE 0 END) AS pending,
        SUM(referal_earning) AS referralRevenue
      FROM refer 
    `);
    
    res.status(200).json({ success: true, ...stats[0] });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getReferHistory = async (req, res) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const [referrals] = await db.query(`
      SELECT r.id, r.user_id,  r.name , r.email, 
             r.referal_code, r.status, r.commission, 
             r.created_at
      FROM refer r
      LEFT JOIN users u ON r.user_id = u.id
      ORDER BY r.created_at DESC
      LIMIT ? OFFSET ?
    `, [parseInt(limit), parseInt(offset)]);
    console.log(referrals);
    
    const [[total]] = await db.query('SELECT COUNT(*) as total FROM refer');

    res.status(200).json({
      success: true,
      referrals,
      pagination: {
        total: total.total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total.total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching history:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get user-specific stats
exports.getUserReferralStats = async (req, res) => {
  try {
    const userId = req.user.id;
    
    const [stats] = await db.query(`
      SELECT 
        COUNT(*) AS totalClicks,
        COUNT(DISTINCT user_id) AS totalSignups,
        SUM(commission) AS totalCommission,
        SUM(CASE WHEN status = 'paid' THEN commission ELSE 0 END) AS paid,
        SUM(CASE WHEN status = 'pending' THEN commission ELSE 0 END) AS pending,
        SUM(referal_earning) AS totalEarning
      FROM refer
      WHERE user_id = ?
    `, [userId]);

    res.status(200).json({
      success: true,
      stats: stats[0] || {
        totalClicks: 0,
        totalSignups: 0,
        totalCommission: 0,
        paid: 0,
        pending: 0,
        totalEarning: 0
      }
    });
  } catch (error) {
    console.error('Error fetching user stats:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};

// Get user-specific history
exports.getUserReferralHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10, status } = req.query;
    const offset = (page - 1) * limit;

    let query = `
      SELECT id, referal_code, status, 
             commission, created_at 
      FROM refer 
      WHERE user_id = ?`;
    const params = [userId];

    if (['completed', 'pending', 'paid'].includes(status)) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(parseInt(limit), parseInt(offset));

    const [history] = await db.query(query, params);
    const [[total]] = await db.query(
      `SELECT COUNT(*) AS total FROM refer WHERE user_id = ?` + 
      (status ? ' AND status = ?' : ''),
      [userId].concat(status || [])
    );

    res.status(200).json({
      success: true,
      history,
      pagination: {
        total: total.total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total.total / limit)
      }
    });
  } catch (error) {
    console.error('Error fetching user history:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Internal server error' 
    });
  }
};