app.get('/api/messages/:user1/:user2', (req, res) => {
  const { user1, user2 } = req.params;

  const query = `
    SELECT * FROM messages 
    WHERE (sender_id = ? AND receiver_id = ?) OR (sender_id = ? AND receiver_id = ?)
    ORDER BY created_at ASC
  `;

  db.query(query, [user1, user2, user2, user1], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
});

app.post('/api/messages', (req, res) => {
  const { sender_id, receiver_id, message } = req.body;

  const query = `INSERT INTO messages (sender_id, receiver_id, message) VALUES (?, ?, ?)`;
  db.query(query, [sender_id, receiver_id, message], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ id: result.insertId, status: 'sent' });

    // Emit real-time message
    io.to(receiver_id.toString()).emit("new_message", {
      id: result.insertId,
      sender_id,
      receiver_id,
      message,
      status: 'sent',
      created_at: new Date()
    });
  });
});
