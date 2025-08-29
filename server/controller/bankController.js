const db = require('../db');


exports.addBankDetail = async (req, res) => {
  const {
    user_id,
    account_holder_name,
    bank_name,
    account_number,
    ifsc_code,
    account_type,
    upi_id,
    is_default
  } = req.body;
console.log(user_id);

  try {
    if (is_default) {
      // Reset previous default if new one is being set
      await db.query('UPDATE bank_details SET is_default = 0 WHERE user_id = ?', [user_id]);
    }

    const [result] = await db.query(
      `INSERT INTO bank_details 
      (user_id, account_holder_name, bank_name, account_number, ifsc_code, account_type, upi_id, is_default) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [user_id, account_holder_name, bank_name, account_number, ifsc_code, account_type, upi_id, is_default || 0]
    );

    res.status(201).json({ success: true, message: 'Bank details added', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get all bank details for a user
exports.getBankDetails = async (req, res) => {
  const { userId } = req.params;

  try {
    const [details] = await db.query('SELECT * FROM bank_details WHERE user_id = ?', [userId]);
    res.json({ success: true, details });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update bank details
exports.updateBankDetail = async (req, res) => {
  const { id } = req.params;
  const {
    account_holder_name,
    bank_name,
    account_number,
    ifsc_code,
    account_type,
    upi_id,
    is_default
  } = req.body;

  try {
    if (is_default) {
      const [[row]] = await db.query('SELECT user_id FROM bank_details WHERE id = ?', [id]);
      if (row) {
        await db.query('UPDATE bank_details SET is_default = 0 WHERE user_id = ?', [row.user_id]);
      }
    }

    await db.query(
      `UPDATE bank_details 
       SET account_holder_name = ?, bank_name = ?, account_number = ?, ifsc_code = ?, 
           account_type = ?, upi_id = ?, is_default = ? 
       WHERE id = ?`,
      [account_holder_name, bank_name, account_number, ifsc_code, account_type, upi_id, is_default || 0, id]
    );

    res.json({ success: true, message: 'Bank details updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Delete 
exports.deleteBankDetail = async (req, res) => {
  const { id } = req.params;

  try {
    await db.query('DELETE FROM bank_details WHERE id = ?', [id]);
    res.json({ success: true, message: 'Bank detail deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Set a bank detail as default
exports.setDefaultBankDetail = async (req, res) => {
  const { userId, bankId } = req.body;

  try {
    await db.query('UPDATE bank_details SET is_default = 0 WHERE user_id = ?', [userId]);
    await db.query('UPDATE bank_details SET is_default = 1 WHERE id = ? AND user_id = ?', [bankId, userId]);

    res.json({ success: true, message: 'Default bank detail updated' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
