const db = require('../db'); // adjust path as needed

exports.initiateWithdrawal = async (req, res) => {
  const { userId } = req.params;
  const { amount, method, destination } = req.body;

  if (!userId || !amount || !method || !destination) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  try {
    
    const [user] = await db.query('SELECT id FROM users WHERE id = ?', [userId]);
    if (user.length === 0) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Insert withdrawal request
    await db.query(
      `INSERT INTO withdrawals (user_id, amount, method, destination, status, created_at) 
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [userId, amount, method, destination, 'pending'] // status could be: pending, success, failed
    );

    return res.status(200).json({ success: true, message: 'Withdrawal initiated successfully' });
  } catch (error) {
    console.error('Withdrawal error:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};

exports.getWithdrawHistory = async (req,res) =>{
  const {userId} = req.params;
  if(!userId){
  return  res.status(400).json({success:false , message:"Missing userId"})
  }
    try {
    const [withdrawals] = await db.query(
      `SELECT id, amount, method, destination, status, created_at 
       FROM withdrawals 
       WHERE user_id = ? 
       ORDER BY created_at DESC`,
      [userId]
    );

    return res.status(200).json({ success: true, withdrawals });
  } catch (error) {
    console.error('Error fetching withdrawal history:', error);
    return res.status(500).json({ success: false, message: 'Server error' });
  }
};
