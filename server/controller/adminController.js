const db = require("../db");
const bcrypt = require("bcrypt");

// Get admin profile info
exports.getAdminProfile = async (req, res) => {
  const { adminId } = req.params;

  try {
    const [rows] = await db.query("SELECT * FROM admins WHERE id = ?", [adminId]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "Admin not found" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("Error fetching admin profile:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get recent admin activity logs
exports.getAdminActivity = async (req, res) => {
  try {
    const [rows] = await db.query(`
      SELECT id, type, description, timestamp
      FROM admin_activity
      ORDER BY timestamp DESC
      LIMIT 5
    `);

    res.json(rows);
  } catch (err) {
    console.error("Error fetching admin activity:", err);
    res.status(500).json({ message: "Server error" });
  }
};

exports.createMember = async (req, res) => {
  const { name, email, phoneNumber, permission, password } = req.body;

  try {
    // 1. Check for duplicate email
    const [existing] = await db.query("SELECT * FROM support_members WHERE email = ?", [email]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, message: "Email already exists" });
    }

    // 2. Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // 3. Insert new user
    await db.query(
      "INSERT INTO support_members (name, email, phoneNumber, permission, password) VALUES (?, ?, ?, ?, ?)",
      [name, email, phoneNumber, permission, hashedPassword]
    );
     await db.query(
      "INSERT INTO users (name, email, phoneNumber, role, password) VALUES (?, ?, ?, ?, ?)",
      [name, email, phoneNumber,permission , hashedPassword]
    );


    res.json({ success: true, message: "Member created successfully" });
  } catch (err) {
    console.error("Error creating member:", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

exports.getAllMembers = async (req, res) => {
  try {
    const [members] = await db.query("SELECT id, name, email, permission FROM support_members");
    res.json({ success: true, members });
  } catch (err) {
    console.error("Failed to fetch members:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

//coupon  
exports.approveCouponRequest = async (req, res) => {
  const { id, action } = req.body;


  if (!id || !action) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  const newStatus = action === "approve" ? "approved" : "rejected";

  try {
    const [request] = await db.query("SELECT * FROM coupon_requests WHERE id = ?", [id]);
    if (!request.length) {
      return res.status(404).json({ message: "Request not found" });
    }

    await db.query("UPDATE coupon_requests SET status = ? WHERE id = ?", [newStatus, id]);

    return res.json({ message: `Coupon request ${newStatus}` });
  } catch (err) {
    return res.status(500).json({ message: "Server error" });
  }
};

exports.getApprovedCoupons = async (req, res) => {
  try {
    const [rows] = await db.query(
      "SELECT * FROM coupon_requests WHERE  status = 'approved'"
    );
    res.json(rows);
  } catch (err) {
    console.error("Error fetching approved coupons:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

exports.getRejectedCoupons = async(req, res) =>{
  
  try {
    const [rows] = await db.query(
      "SELECT  * FROM coupon_requests WHERE  status = 'rejected' ",[]
    )
    res.json(rows);

  } catch (err) {
    console.error("Error while fetching Rejected coupons:",err)
    res.status(500).json({message:"Internal server Error "})
  }
}

