const pool = require("../db");


exports.getBuyerProfile = async (req, res) => {
  const { id } = req.params;

  try {
    const [rows] = await pool.query("SELECT * FROM users WHERE id = ?", [id]);

    if (rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }

    const user = rows[0]; 

    const profileData = {
      id: user.id,
      name: user.name,
      email: user.email,
      profilePhoto: user.profilePhoto,
      role: user.role,
      created_at: user.created_at,
      earnings: 5450.00, 
      rating: 4.9,       
      reviews: 128       
    };

    res.json(profileData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
