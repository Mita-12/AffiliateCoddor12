const pool = require("../db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


// exports.login = async (req, res) => {
//   const { email, password,role } = req.body;

//   try {
//     const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);

//     if (rows.length === 0) {
//       return res.status(400).json({ message: "User not found" });
//     }

//     const user = rows[0];

//     const isPasswordMatch = await bcrypt.compare(password, user.password);
//     if (!isPasswordMatch) {
//       return res.status(401).json({ message: "Incorrect password" });
//     }

//     const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
//       expiresIn: "1d",
//     });

//     res.json({
//       message: "Login successful",
//       token,
//       user: {
//         id: user.id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// };

exports.login = async (req, res) => {
  const { email, password, role } = req.body;

  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);

    if (rows.length === 0) {
      return res.status(400).json({ message: "User not found" });
    }

    const user = rows[0];

    const isPasswordMatch = await bcrypt.compare(password, user.password);
    if (!isPasswordMatch) {
      return res.status(401).json({ message: "Incorrect password" });
    }

    // Optional: Verify role matches
    if (role && role !== user.role) {
      return res.status(403).json({ message: "Unauthorized role" });
    }

    const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.updateProfile = async (req, res) => {
  const { name, email, password } = req.body;
  const profilePhoto = req.file ? req.file.filename : null;
  const userId =  req.params.id; 

  try {
    // empty arry to store new inputs 
    const fields = [];
    const values = [];

    if (name) {
      fields.push("name = ?");
      values.push(name);
    }
    if (email) {
      fields.push("email = ?");
      values.push(email);
    }
    if (password) {
      const hashedPassword = await bcrypt.hash(password, 10);
      fields.push("password = ?");
      values.push(hashedPassword);
    }
    if (profilePhoto) {
      fields.push("profilePhoto = ?");
      values.push(profilePhoto);
    }

    if (fields.length === 0) {
      return res.status(400).json({ success: false, message: "No data to update" });
    }

    values.push(userId);

    const [result] = await pool.query(
      `UPDATE users SET ${fields.join(", ")} WHERE id = ?`,
      values
    );

    res.json({
      success: true,
      message: "Profile updated successfully",
      updatedFields: fields.map((f) => f.split(" = ")[0]),
    });
  } catch (err) {
    console.error("Update Profile Error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};



// exports.adminLogin = async (req, res) => {
//   const { email, password } = req.body;

//   try {
//     const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
//     if (rows.length === 0) {
//       return res.status(404).json({ success: false, message: 'User not found' });
//     }

//     const user = rows[0];

//     // Allow only internal roles
//     const allowedRoles = ['admin', 'support', 'accountant', 'affiliate'];
//     if (!allowedRoles.includes(user.role)) {
//       return res.status(403).json({ success: false, message: 'Unauthorized role' });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(401).json({ success: false, message: 'Invalid credentials' });
//     }

//     const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, { expiresIn: '1d' });

//     res.cookie('token', token, {
//       httpOnly: true,
//       sameSite: 'Lax',
//       secure: false, // Set to true in production with HTTPS
//       maxAge: 24 * 60 * 60 * 1000,
//     });

//     res.json({
//       success: true,
//       message: 'Login successful',
//       user: {
//         id: user.id,
//         name: user.name,
//         email: user.email,
//         role: user.role,
//       },
//     });
//   } catch (err) {
//     console.error('Admin Login Error:', err);
//     res.status(500).json({ success: false, message: 'Internal server error' });
//   }
// };
