class User {
  static async findByPhoneNumber(phoneNumber) {
    const [rows] = await db.promisePool.query(
      'SELECT * FROM users WHERE phoneNumber = ?',
      [phoneNumber]
    );
    return rows[0];
  }

   async create({ phoneNumber, email }) {
    const [result] = await db.promisePool.query(
      'INSERT INTO users (phoneumber, email) VALUES (?, ?)',
      [phoneNumber, email]
    );
    return result.insertId;
  }
}

module.exports = User;