const db = require('../db');

const helpdeskController = {
  submitTicket: async (req, res) => {
    try {
      const { email, problem } = req.body;

      if (!email || !problem) {
        return res.status(400).json({ 
          error: 'Missing required fields',
          required: ['email', 'problem']
        });
      }

      // Basic email validation
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
      }

      // Problem length validation
      if (problem.length < 10) {
        return res.status(400).json({ error: 'Problem description too short' });
      }

      const [result] = await db.execute(
        'INSERT INTO helpdesk (email, problem) VALUES (?, ?)',
        [email, problem]
      );

      res.status(201).json({
        message: 'Ticket submitted successfully',
        ticketId: result.insertId
      });
      
    } catch (error) {
      console.error('Helpdesk submission error:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  },

  getTickets: async (req, res) => {
    try {
      const { email } = req.query;
      
      if (!email) {
        return res.status(400).json({ error: 'Email parameter required' });
      }

      const [tickets] = await db.execute(
        `SELECT id, email, problem, status, created_at 
         FROM helpdesk 
         WHERE email = ? 
         ORDER BY created_at DESC`,
        [email]
      );
      
      res.json(tickets);
    } catch (error) {
      console.error('Error fetching tickets:', error);
      res.status(500).json({ 
        error: 'Internal server error',
        details: process.env.NODE_ENV === 'development' ? error.message : undefined
      });
    }
  }
};

module.exports = helpdeskController;