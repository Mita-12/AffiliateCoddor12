// const db = require('../db');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');

// exports.signupAffiliate = async (req, res) => {
//   const { fullName, email, phoneNumber, password, country, state, city, referralCode } = req.body;
  
//   // Validation (keep your existing validation)
//   const errors = [];
//   if (!fullName) errors.push('Full name is required');
//   if (!email) errors.push('Email is required');
//   if (!phoneNumber) errors.push('Phone number is required');
//   if (!password) errors.push('Password is required');
//   if (!country) errors.push('Country is required');
//   if (!state) errors.push('State is required');
//   if (!city) errors.push('City is required');
//   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email format');
//   if (password.length < 8) errors.push('Password must be at least 8 characters');

//   if (errors.length > 0) {
//     return res.status(400).json({ success: false, errors });
//   }

//   try {
//     // Check if user already exists
//     const [existing] = await db.query(
//       'SELECT id FROM affiliate_users WHERE email = ? OR phoneNumber = ?',
//       [email, phoneNumber]
//     );

//     if (existing.length > 0) {
//       return res.status(409).json({ 
//         success: false, 
//         error: 'Email or phone number already registered' 
//       });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create new affiliate user with referral code if provided
//     const [result] = await db.query(
//       `INSERT INTO affiliate_users 
//       (userName, email, phoneNumber, country, state, city, password, referal_code) 
//       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
//       [fullName, email, phoneNumber, country, state, city, hashedPassword, referralCode || null]
//     );

//     // Generate referral code for the new user
//     const userReferralCode = generateReferralCode(result.insertId, fullName);
//     await db.query(
//       'UPDATE affiliate_users SET referal_code = ? WHERE id = ?',
//       [userReferralCode, result.insertId]
//     );

//     // Handle referral if one was provided
//     // if (referralCode) {
//     //   // Verify the referral code exists
//     //   const [referrer] = await db.query(
//     //     'SELECT id FROM affiliate_users WHERE referal_code = ?',
//     //     [referralCode]
//     //   );

//     //   if (referrer.length > 0) {
//     //     // Create referral relationship
//     //     await db.query(
//     //       `INSERT INTO affiliate_referrals 
//     //       (affiliate_id, referred_user_id, referal_code, status) 
//     //       VALUES (?, ?, ?, 'pending')`,
//     //       [referrer[0].id, result.insertId, referralCode]
//     //     );

//     //     // Update referrer's stats
//     //     await db.query(
//     //       `UPDATE affiliate_stats 
//     //       SET referrals = referrals + 1 
//     //       WHERE affiliate_id = ?`,
//     //       [referrer[0].id]
//     //     );
//     //   }
//     // }

//     // Generate JWT token
//     const token = jwt.sign(
//       { 
//         userId: result.insertId, 
//         email, 
//         role: 'affiliate' 
//       },
//       process.env.JWT_SECRET,
//       { expiresIn: '1h' }
//     );

//     // Return success response
//     return res.status(201).json({
//       success: true,
//       message: 'Affiliate registration successful',
//       token,
//       user: {
//         id: result.insertId,
//         userName: fullName,
//         email,
//         phoneNumber,
//         country,
//         state,
//         city,
//         referralCode: userReferralCode
//       }
//     });

//   } catch (err) {
//     console.error('Affiliate Signup Error:', err);
//     res.status(500).json({ 
//       success: false, 
//       error: 'Internal server error' 
//     });
//   }
// };

// // Helper function to generate referral code
// function generateReferralCode(userId, userName) {
//   const namePart = (userName || 'usr').substring(0, 3).padEnd(3, 'x').toLowerCase();
//   const randomPart = Math.floor(1000 + Math.random() * 9000);
//   return `${namePart}${randomPart}${userId}`.toUpperCase();
// }
// // In your backend controller
// exports.getAffiliateProfile = async (req, res) => {
//   try {
//     // Safely get userId with optional chaining
//     const userId = req.user?.userId;
    
//     if (!userId) {
//       return res.status(401).json({ 
//         success: false, 
//         error: 'User not authenticated' 
//       });
//     }
    
//     // Fetch user from database
//     const [user] = await db.query(
//       'SELECT id, userName, email, phoneNumber, country, state, city FROM affiliate_users WHERE id = ?',
//       [userId]
//     );

//     if (user.length === 0) {
//       return res.status(404).json({ 
//         success: false, 
//         error: 'User not found' 
//       });
//     }

//     res.json({ 
//       success: true, 
//       user: user[0] 
//     });
//   } catch (error) {
//     console.error('Error fetching affiliate profile:', error);
//     res.status(500).json({ 
//       success: false, 
//       error: 'Internal server error',
//       // Only send detailed error in development
//       ...(process.env.NODE_ENV === 'development' && { 
//         detail: error.message 
//       })
//     });
//   }
// };


const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Helper function to generate referral code
function generateReferralCode(userId, userName) {
  const namePart = (userName || 'usr').substring(0, 3).padEnd(3, 'x').toLowerCase();
  const randomPart = Math.floor(1000 + Math.random() * 9000);
  return `${namePart}${randomPart}${userId}`.toUpperCase();
}

exports.signupAffiliate = async (req, res) => {
  const { fullName, email, phoneNumber, password, country, state, city, referralCode } = req.body;
  
  // Validation
  const errors = [];
  if (!fullName) errors.push('Full name is required');
  if (!email) errors.push('Email is required');
  if (!phoneNumber) errors.push('Phone number is required');
  if (!password) errors.push('Password is required');
  if (!country) errors.push('Country is required');
  if (!state) errors.push('State is required');
  if (!city) errors.push('City is required');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email format');
  if (password.length < 8) errors.push('Password must be at least 8 characters');

  if (errors.length > 0) {
    return res.status(400).json({ success: false, errors });
  }

  try {
    // Check if user already exists
    const [existing] = await db.query(
      'SELECT id FROM affiliate_users WHERE email = ? OR phoneNumber = ?',
      [email, phoneNumber]
    );

    if (existing.length > 0) {
      return res.status(409).json({ 
        success: false, 
        error: 'Email or phone number already registered' 
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create new affiliate user
    const [result] = await db.query(
      `INSERT INTO affiliate_users 
      (userName, email, phoneNumber, country, state, city, password, refered_by) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [fullName, email, phoneNumber, country, state, city, hashedPassword, referralCode || null]
    );

    // Generate referral code for the new user
    const userReferralCode = generateReferralCode(result.insertId, fullName);
    await db.query(
      'UPDATE affiliate_users SET referal_code = ? WHERE id = ?',
      [userReferralCode, result.insertId]
    );

    // Handle referral if one was provided
    if (referralCode) {
      // Verify the referral code exists
      const [referrer] = await db.query(
        'SELECT id FROM affiliate_users WHERE referal_code = ?',
        [referralCode]
      );

      if (referrer.length > 0) {
        // Create referral relationship
        await db.query(
          `INSERT INTO affiliate_referrals 
          (affiliate_id, referred_user_id, referal_code, status) 
          VALUES (?, ?, ?, 'pending')`,
          [referrer[0].id, result.insertId, referralCode]
        );

        // Update referrer's stats
        await db.query(
          `UPDATE affiliate_stats 
          SET referrals = referrals + 1 
          WHERE affiliate_id = ?`,
          [referrer[0].id]
        );
      }
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: result.insertId, 
        email, 
        role: 'affiliate' 
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    return res.status(201).json({
      success: true,
      message: 'Affiliate registration successful',
      token,
      user: {
        id: result.insertId,
        userName: fullName,
        email,
        phoneNumber,
        country,
        state,
        city,
        referralCode: userReferralCode
      }
    });

  } catch (err) {
    console.error('Affiliate Signup Error:', err);
    res.status(500).json({ 
      success: false, 
      error: 'Internal server error',
      detail: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
  }
};

// exports.getAffiliateProfile = async (req, res) => {
//   try {
//     const userId = req.user?.userId;
    
//     if (!userId) {
//       return res.status(401).json({ 
//         success: false, 
//         error: 'User not authenticated' 
//       });
//     }
    
//     const [user] = await db.query(
//       'SELECT id, userName, email, phoneNumber, country, state, city, referal_code FROM affiliate_users WHERE id = ?',
//       [userId]
//     );

//     if (user.length === 0) {
//       return res.status(404).json({ 
//         success: false, 
//         error: 'User not found' 
//       });
//     }

//     res.json({ 
//       success: true, 
//       user: user[0] 
//     });
//   } catch (error) {
//     console.error('Error fetching affiliate profile:', error);
//     res.status(500).json({ 
//       success: false, 
//       error: 'Internal server error',
//       ...(process.env.NODE_ENV === 'development' && { 
//         detail: error.message 
//       })
//     });
//   }
// };
// controller/affiliateController.js
// exports.getAffiliateProfile = (req, res) => {
//   const { id } = req.params; 
//   console.log(id);
//   // Validate
//   if (!id || isNaN(id)) {
//     return res.status(400).json({ success: false, error: 'Invalid user ID format' });
//   }

//   const sql = `
//     SELECT id, userName, email, referal_code  
//     FROM affiliate_users
//     WHERE id = ?
//   `;

//   console.log('🔍 Querying for ID:', id);

//   db.query(sql, [id], (err, results) => {
//     if (err) {
//       console.error('❌ DB Error:', err);
//       return res.status(500).json({ success: false, error: 'Database error' });
//     }

//     if (results.length === 0) {
//       return res.status(404).json({ success: false, error: 'Affiliate not found' });
//     }

//     return res.json({ success: true, profile: results[0] });
//   });
// };
exports.getAffiliateProfile = (req, res) => {
  const { id } = req.params;
  console.log("➡️ Fetching profile for ID:", id);

  if (!id || isNaN(id)) {
    return res.status(400).json({
      success: false,
      error: 'Invalid user ID format'
    });
  }

  db.query(
    `SELECT id, userName, email,
     IFNULL(referal_code, 'Not assigned') AS referal_code
     FROM affiliate_users
     WHERE id = ?`,
    [id],
    (err, results) => {
      if (err) {
        console.error('❌ DB Error:', err);
        return res.status(500).json({
          success: false,
          error: 'Database error'
        });
      }

      if (results.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Affiliate not found'
        });
      }

      console.log("✅ Retrieved profile:", results[0]);
      return res.json({
        success: true,
        profile: results[0]
      });
    }
  );
};







