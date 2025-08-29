// const db = require('../db');

// // Get all messages for a specific chat ID
// exports.getMessagesByChatId = async (req, res) => {
//   const { chatId } = req.params;

//   try {
//     const [rows] = await db.query(
//       'SELECT * FROM userchat_msg WHERE chat_id = ? ORDER BY msg_date ASC',
//       [chatId]
//     );

//     res.json({ success: true, messages: rows });
//   } catch (err) {
//     console.error('Error fetching messages:', err);
//     res.status(500).json({ success: false, message: 'Failed to fetch messages' });
//   }
// };

// // Send a new message
// exports.sendMessage = async (req, res) => {
//   const { chat_id, sender, recipient, msg_text } = req.body;

//   if (!chat_id || !sender || !recipient || !msg_text) {
//     return res.status(400).json({ success: false, message: 'Missing required fields' });
//   }

//   const msg_date = Math.floor(Date.now() / 1000); // UNIX timestamp
//   const msg_status = 1; // 1 = sent

//   try {
//     const [result] = await db.query(
//       `INSERT INTO userchat_msg (chat_id, msg_owner, sender, recipient, msg_date, msg_status, msg_text) 
//        VALUES (?, ?, ?, ?, ?, ?, ?)`,
//       [chat_id, sender, sender, recipient, msg_date, msg_status, msg_text]
//     );

//     const insertedMessage = {
//       id: result.insertId,
//       chat_id,
//       sender,
//       recipient,
//       msg_date,
//       msg_status,
//       msg_text
//     };

//     res.json({ success: true, message: insertedMessage });
//   } catch (err) {
//     console.error('Error sending message:', err);
//     res.status(500).json({ success: false, message: 'Failed to send message' });
//   }
// };


const db = require('../db');

// Get all messages for a specific chat ID
exports.getMessagesByChatId = async (req, res) => {
  const { chatId } = req.params;

  try {
    const [rows] = await db.query(
      'SELECT * FROM userchat_msg WHERE chat_id = ? ORDER BY msg_date ASC',
      [chatId]
    );

    res.json({ success: true, messages: rows });
  } catch (err) {
    console.error('Error fetching messages:', err);
    res.status(500).json({ success: false, message: 'Failed to fetch messages' });
  }
};

// Send a new message
exports.sendMessage = async (req, res) => {
  const { chat_id, sender, recipient, msg_text } = req.body;

  if (!chat_id || !sender || !recipient || !msg_text) {
    return res.status(400).json({ success: false, message: 'Missing required fields' });
  }

  const msg_date = Math.floor(Date.now() / 1000); // UNIX timestamp (seconds)
  const msg_status = 1; // 1 = sent

  try {
    const [result] = await db.query(
      `INSERT INTO userchat_msg (chat_id, msg_owner, sender, recipient, msg_date, msg_status, msg_text) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [chat_id, sender, sender, recipient, msg_date, msg_status, msg_text]
    );

    const insertedMessage = {
      id: result.insertId,
      chat_id,
      sender,
      recipient,
      msg_date,
      msg_status,
      msg_text
    };

    res.json({ success: true, message: insertedMessage });
  } catch (err) {
    console.error('Error sending message:', err);
    res.status(500).json({ success: false, message: 'Failed to send message' });
  }
};
