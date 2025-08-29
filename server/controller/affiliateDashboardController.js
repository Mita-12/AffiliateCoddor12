

// const db = require('../db');
//     const affiliateId = req.user.userId; // Get from authenticated user

// async function executeQuery(query, params) {
//   try {
//     const [results] = await db.query(query, params);
//     return results;
//   } catch (err) {
//     console.error('Database query error:', err);
//     throw err;
//   }
// }

// // In your affiliateDashboardController.js
// exports.getAffiliateDashboardStats = async (req, res) => {
//   try {
//     const affiliateId = req.query.userId;
    
//     if (!affiliateId) {
//       return res.status(400).json({
//         success: false,
//         error: 'User ID is required'
//       });
//     }

//     // Updated query to count distinct user_ids as signups and sum referal_earning
//     const [results] = await db.query(`
//       SELECT 
//         COUNT(*) AS total_clicks,
//         COUNT(DISTINCT user_id) AS total_signups,
//         SUM(commission) AS total_commission,
//         SUM(CASE WHEN status = 'paid' THEN commission ELSE 0 END) AS paid,
//         SUM(CASE WHEN status = 'pending' THEN commission ELSE 0 END) AS pending,
//         SUM(referal_earning) AS total_earning
//       FROM refer 
//       WHERE user_id = ?
//       GROUP BY user_id
//     `, [affiliateId]);

//     if (!results.length) {
//       return res.json({
//         success: true,
//         stats: {
//           clicks: 0,
//           signups: 0,
//           total_earning: 0,
//           pending: 0,
//           paid: 0,
//           history: []
//         }
//       });
//     }

//     const [history] = await db.query(`
//       SELECT id, name, email, status, 
//              commission, 
//              created_at 
//       FROM refer 
//       WHERE user_id = ? 
//       ORDER BY created_at DESC 
//       LIMIT 5
//     `, [affiliateId]);

//     res.json({
//       success: true,
//       stats: {
//         clicks: results[0].total_clicks || 0,
//         signups: results[0].total_signups || 0,
//         referal_earning: results[0].total_earning || 0,
//         pending: results[0].pending || 0,
//         paid: results[0].paid || 0,
//         history: history || []
//       }
//     });

//   } catch (err) {
//     console.error('Database error:', err);
//     res.status(500).json({
//       success: false,
//       error: 'Database error'
//     });
//   }
// };
// exports.getAffiliateReferralHistory = async (req, res) => {
//   try {
//     if (!req.user?.userId) {
//       return res.status(401).json({ success: false, error: 'Unauthorized' });
//     }

//     const affiliateId = req.user.userId;
//     const { page = 1, limit = 10, status } = req.query;
    
//     // Validate inputs
//     const pageNum = Math.max(1, parseInt(page)) || 1;
//     const limitNum = Math.max(1, parseInt(limit)) || 10;
//     const offset = (pageNum - 1) * limitNum;

//     // Build query
//     let query = `SELECT id, name, email, status, 
//                 commission AS referal_earning, created_at 
//                 FROM refer WHERE user_id = ?`;
//     const params = [affiliateId];

//     if (['completed', 'pending', 'paid'].includes(status)) {
//       query += ' AND status = ?';
//       params.push(status);
//     }

//     query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
//     params.push(limitNum, offset);

//     // Execute queries
//     const [history] = await db.query(query, params);
//     const [[total]] = await db.query(
//       `SELECT COUNT(*) AS total FROM refer WHERE user_id = ?` + 
//       (status ? ' AND status = ?' : ''),
//       [affiliateId].concat(status || [])
//     );

//     res.json({
//       success: true,
//       history,
//       pagination: {
//         total: total.total,
//         page: pageNum,
//         limit: limitNum,
//         totalPages: Math.ceil(total.total / limitNum)
//       }
//     });

//   } catch (err) {
//     console.error('Controller error:', err);
//     res.status(500).json({
//       success: false,
//       error: 'Internal server error',
//       ...(process.env.NODE_ENV === 'development' && { detail: err.message })
//     });
//   }
// };
// // In your affiliateDashboardController.js
// const generateReferralCode = (userId, userName) => {
//   const namePart = (userName || 'usr').substring(0, 3).padEnd(3, 'x').toLowerCase();
//   const randomPart = Math.floor(1000 + Math.random() * 9000);
//   return `${namePart}${randomPart}${userId}`.toUpperCase();
// };

// exports.createAffiliate = async (req, res) => {
//   try {
//     const { userId } = req.user; // From auth middleware
//     const { userName, email } = req.body;

//     // Check if user already has a referral code
//     const [existing] = await db.query(
//       'SELECT referral_code FROM refer WHERE user_id = ?',
//       [userId]
//     );

//     if (existing.length > 0 && existing[0].referral_code) {
//       return res.json({
//         success: true,
//         referralCode: existing[0].referral_code
//       });
//     }

//     // Generate new unique code
//     let referralCode;
//     let attempts = 0;
//     do {
//       referralCode = generateReferralCode(userId, userName);
//       attempts++;
//       if (attempts > 5) {
//         throw new Error('Failed to generate unique referral code');
//       }
//     } while (await checkCodeExists(referralCode));

//     // Save to database
//     await db.query(
//       `INSERT INTO refer (user_id, name, email, referral_code, status, created_at)
//        VALUES (?, ?, ?, ?, 'active', NOW())`,
//       [userId, userName, email, referralCode]
//     );

//     res.json({
//       success: true,
//       referralCode
//     });

//   } catch (err) {
//     console.error('Error generating referral code:', err);
//     res.status(500).json({
//       success: false,
//       error: 'Failed to generate referral code'
//     });
//   }
// };

// async function checkCodeExists(code) {
//   const [existing] = await db.query(
//     'SELECT id FROM refer WHERE referral_code = ?',
//     [code]
//   );
//   return existing.length > 0;
// }

const db = require('../db');

async function executeQuery(query, params) {
  try {
    const [results] = await db.query(query, params);
    return results;
  } catch (err) {
    console.error('Database query error:', err);
    throw err;
  }
}

// In your affiliateDashboardController.js
exports.getAffiliateDashboardStats = async (req, res) => {
  try {
    const affiliateId = req.query.userId;
    
    if (!affiliateId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    // Updated query to count distinct user_ids as signups and sum referal_earning
    const [results] = await db.query(`
      SELECT 
        COUNT(*) AS total_clicks,
        COUNT(DISTINCT user_id) AS total_signups,
        SUM(commission) AS total_commission,
        SUM(CASE WHEN status = 'paid' THEN commission ELSE 0 END) AS paid,
        SUM(CASE WHEN status = 'pending' THEN commission ELSE 0 END) AS pending,
        SUM(referal_earning) AS total_earning
      FROM refer 
      WHERE user_id = ?
      GROUP BY user_id
    `, [affiliateId]);

    if (!results.length) {
      return res.json({
        success: true,
        stats: {
          clicks: 0,
          signups: 0,
          total_earning: 0,
          pending: 0,
          paid: 0,
          history: []
        }
      });
    }

    const [history] = await db.query(`
      SELECT id, name, email, status, 
             commission, 
             created_at 
      FROM refer 
      WHERE user_id = ? 
      ORDER BY created_at DESC 
      LIMIT 5
    `, [affiliateId]);

    res.json({
      success: true,
      stats: {
        clicks: results[0].total_clicks || 0,
        signups: results[0].total_signups || 0,
        referal_earning: results[0].total_earning || 0,
        pending: results[0].pending || 0,
        paid: results[0].paid || 0,
        history: history || []
      }
    });

  } catch (err) {
    console.error('Database error:', err);
    res.status(500).json({
      success: false,
      error: 'Database error'
    });
  }
};
exports.getAffiliateReferralHistory = async (req, res) => {
  try {
    if (!req.user?.userId) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }

    const affiliateId = req.user.userId;
    const { page = 1, limit = 10, status } = req.query;
    
    // Validate inputs
    const pageNum = Math.max(1, parseInt(page)) || 1;
    const limitNum = Math.max(1, parseInt(limit)) || 10;
    const offset = (pageNum - 1) * limitNum;

    // Build query
    let query = `SELECT id, name, email, status, 
                commission AS referal_earning, created_at 
                FROM refer WHERE user_id = ?`;
    const params = [affiliateId];

    if (['completed', 'pending', 'paid'].includes(status)) {
      query += ' AND status = ?';
      params.push(status);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limitNum, offset);

    // Execute queries
    const [history] = await db.query(query, params);
    const [[total]] = await db.query(
      `SELECT COUNT(*) AS total FROM refer WHERE user_id = ?` + 
      (status ? ' AND status = ?' : ''),
      [affiliateId].concat(status || [])
    );

    res.json({
      success: true,
      history,
      pagination: {
        total: total.total,
        page: pageNum,
        limit: limitNum,
        totalPages: Math.ceil(total.total / limitNum)
      }
    });

  } catch (err) {
    console.error('Controller error:', err);
    res.status(500).json({
      success: false,
      error: 'Internal server error',
      ...(process.env.NODE_ENV === 'development' && { detail: err.message })
    });
  }
};
// In your affiliateDashboardController.js
// Generate referral code function
const generateReferralCode = (userId, userName) => {
  const namePart = (userName || 'usr').substring(0, 3).padEnd(3, 'x').toLowerCase();
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `${namePart}${randomPart}${userId}`.toUpperCase();
};

// Check if code exists in database
async function checkCodeExists(code) {
  const [existing] = await db.query(
    'SELECT id FROM refer WHERE referral_code = ?',
    [code]
  );
  return existing.length > 0;
}

// Create or get affiliate referral code
exports.createAffiliate = async (req, res) => {
  try {
    const { userId, userName, email } = req.body;

    if (!userId) {
      return res.status(400).json({
        success: false,
        error: 'User ID is required'
      });
    }

    // Check if user already has a referral code
    const [existing] = await db.query(
      'SELECT referal_code FROM refer WHERE user_id = ?',
      [userId]
    );

    // If code exists, return it
    if (existing.length > 0 && existing[0].referal_code) {
      return res.json({
        success: true,
        referalCode: existing[0].referal_code
      });
    }

    // Generate new unique code
    let referalCode;
    let attempts = 0;
    const maxAttempts = 5;
    
    do {
      referalCode = generateReferralCode(userId, userName);
      attempts++;
      if (attempts > maxAttempts) {
        throw new Error('Failed to generate unique referral code');
      }
    } while (await checkCodeExists(referalCode));

    // Save to database
    await db.query(
      `INSERT INTO refer (user_id, name, email, referal_code, status, created_at)
       VALUES (?, ?, ?, ?, 'active', NOW())`,
      [userId, userName, email, referalCode]
    );

    res.json({
      success: true,
      referalCode
    });

  } catch (err) {
    console.error('Error generating referral code:', err);
    res.status(500).json({
      success: false,
      error: 'Failed to generate referral code'
    });
  }
};

exports.createAffiliate = async (req, res) => {
  try {
    // Validate request body exists
    if (!req.body) {
      return res.status(400).json({
        success: false,
        error: 'Request body is required'
      });
    }

    const { userId, userName, email } = req.body;

    // Validate required fields
    if (!userId || !userName || !email) {
      return res.status(400).json({
        success: false,
        error: 'userId, userName, and email are required fields'
      });
    }
    // Check if user already has a referral code
    const [existing] = await db.query(
      'SELECT referal_code FROM refer WHERE user_id = ?',
      [userId]
    );

    console.log('Existing referral codes:', existing); // Log existing codes

    // If code exists, return it
    if (existing.length > 0 && existing[0].referal_code) {
      return res.json({
        success: true,
        referralCode: existing[0].referal_code
      });
    }

    // Generate new unique code
    let referralCode;
    let attempts = 0;
    const maxAttempts = 5;
    
    do {
      referralCode = generateReferralCode(userId, userName);
      attempts++;
      if (attempts > maxAttempts) {
        throw new Error('Failed to generate unique referral code');
      }
    } while (await checkCodeExists(referralCode));

    console.log('Generated new referral code:', referralCode); // Log new code

    // Save to database
    await db.query(
      `INSERT INTO refer (user_id, name, email, referal_code, status, created_at)
       VALUES (?, ?, ?, ?, 'active', NOW())`,
      [userId, userName, email, referralCode]
    );

    res.json({
      success: true,
      referralCode
    });

  } catch (err) {
    console.error('Error in createAffiliate:', err); // Detailed error logging
    res.status(500).json({
      success: false,
      error: err.message || 'Failed to generate referral code',
      stack: process.env.NODE_ENV === 'development' ? err.stack : undefined
    });
  }
};

async function checkCodeExists(code) {
  const [existing] = await db.query(
    'SELECT id FROM refer WHERE referal_code = ?',
    [code]
  );
  return existing.length > 0;
}