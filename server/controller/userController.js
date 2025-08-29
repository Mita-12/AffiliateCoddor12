const db = require('../db'); 



exports.getAllBuyers = async (req, res) => {
  try {
    const [buyers] = await db.query("SELECT * FROM users WHERE role = 'buyer'");
    res.status(200).json({ success: true, buyers });
  } catch (err) {
    console.error("Error fetching buyers:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};




exports.getAllSellers = async (req, res) => {
  try {
    const [sellers] = await db.query("SELECT * FROM users WHERE role = 'seller'");
    res.status(200).json({ success: true, sellers });
  } catch (err) {
    console.error("Error fetching buyers:", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

