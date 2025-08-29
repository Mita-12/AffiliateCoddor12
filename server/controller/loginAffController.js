// const db = require('../db');
// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');

// exports.loginAffiliate = async (req, res) => {
//   const { email, password } = req.body;

//   // Validation
//   const errors = [];
//   if (!email) errors.push('Email is required');
//   if (!password) errors.push('Password is required');
//   if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.push('Invalid email format');

//   if (errors.length > 0) {
//     return res.status(400).json({ success: false, errors });
//   }

//   try {
//     // Check if affiliate exists
//     const [existing] = await db.query(
//       'SELECT * FROM affiliate_users WHERE email = ?',
//       [email]
//     );

//     if (existing.length === 0) {
//       return res.status(404).json({ 
//         success: false, 
//         error: 'Affiliate not found' 
//       });
//     }

//     const affiliate = existing[0];

//     // Compare passwords
//     const isPasswordMatch = await bcrypt.compare(password, affiliate.password);
//     if (!isPasswordMatch) {
//       return res.status(401).json({ 
//         success: false, 
//         error: 'Incorrect password' 
//       });
//     }

//     // Generate JWT token
//     const token = jwt.sign(
//       { 
//         userId: affiliate.id, 
//         email: affiliate.email, 
//         role: 'affiliate' 
//       },
//       process.env.JWT_SECRET,
//       { expiresIn: '1h' }
//     );

//     // Return success response
//     return res.status(200).json({
//       success: true,
//       message: 'Affiliate login successful',
//       token,
//       user: {
//         id: affiliate.id,
//         userName: affiliate.userName,
//         email: affiliate.email,
//         phoneNumber: affiliate.phoneNumber,
//         country: affiliate.country,
//         state: affiliate.state,
//         city: affiliate.city
//       }
//     });

//   } catch (err) {
//     console.error('Affiliate Login Error:', err);
//     res.status(500).json({ 
//       success: false, 
//       error: 'Internal server error' 
//     });
//   }
// };
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.loginAffiliate = async (req, res) => {
  const { email, password } = req.body;

  // Enhanced validation
  if (!email || !password) {
    return res.status(400).json({ 
      success: false, 
      error: 'Email and password are required' 
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ 
      success: false, 
      error: 'Invalid email format' 
    });
  }

  try {
    console.log(`Login attempt for email: ${email}`);
    
    // Check if affiliate exists
    const [existing] = await db.query(
      'SELECT * FROM affiliate_users WHERE email = ?',
      [email]
    );

    if (existing.length === 0) {
      console.log('Affiliate not found');
      return res.status(404).json({ 
        success: false, 
        error: 'Invalid credentials' // Generic message for security
      });
    }

    const affiliate = existing[0];
    console.log(`Affiliate found: ${affiliate.userName}`);

    // Compare passwords
    const isPasswordMatch = await bcrypt.compare(password, affiliate.password);
    if (!isPasswordMatch) {
      console.log('Password mismatch');
      return res.status(401).json({ 
        success: false, 
        error: 'Invalid credentials' // Generic message for security
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { 
        userId: affiliate.id, 
        email: affiliate.email, 
        role: 'affiliate',
        userName: affiliate.userName
      },
      process.env.JWT_SECRET,
      { expiresIn: '1h' }
    );

    console.log('Login successful, token generated');

    // Return success response
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: affiliate.id,
        userName: affiliate.userName,
        email: affiliate.email,
        phoneNumber: affiliate.phoneNumber,
        country: affiliate.country,
        state: affiliate.state,
        city: affiliate.city
      }
    });

  } catch (err) {
    console.error('Affiliate Login Error:', err);
    return res.status(500).json({ 
      success: false, 
      error: 'Internal server error' 
    });
  }
};