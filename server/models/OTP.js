const db = require('../db');

class OTP {
  static async create({ userId, phoneNumber, email, otpCode, expiresAt }) {
    const [result] = await db.promisePool.query(
      'INSERT INTO otps (user_id, phone_number, email, otp_code, expires_at) VALUES (?, ?, ?, ?, ?)',
      [userId, phoneNumber, email, otpCode, expiresAt]
    );
    return result.insertId;
  }

  static async findValidOTP({ phoneNumber, email, otpCode }) {
    const [rows] = await db.promisePool.query(
      `SELECT * FROM otps 
       WHERE (phone_number = ? OR email = ?) 
       AND otp_code = ? 
       AND is_used = FALSE 
       AND expires_at > NOW()
       ORDER BY created_at DESC 
       LIMIT 1`,
      [phoneNumber, email, otpCode]
    );
    return rows[0];
  }

  static async markAsUsed(id) {
    await db.promisePool.query(
      'UPDATE otps SET is_used = TRUE WHERE id = ?',
      [id]
    );
  }
}

module.exports = OTP;