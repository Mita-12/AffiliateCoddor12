const db = require("../db");

const sendProblemController = {
  // Submit a new problem report
  submitProblem: async (req, res) => {
    try {
      const { subject, description } = req.body;
      const user_id = req.user.userId; // Using userId from your auth middleware
console.log(user_id);

      if (!subject || !description) {
        return res.status(400).json({
          success: false,
          error: "Subject and description are required"
        });
      }

      // Insert the problem report
      const [result] = await db.query(
        "INSERT INTO sendproblem (user_id, subject, description) VALUES (?, ?, ?)",
        [user_id, subject, description]
      );

      // Get user details (email and username) from database
      const [user] = await db.query(
        "SELECT email FROM users WHERE id = ?",
        [user_id]
      );

      if (user.length === 0) {
        return res.status(404).json({
          success: false,
          error: "User not found"
        });
      }

      res.status(201).json({
        success: true,
        message: "Problem report submitted successfully",
        data: {
          report_id: result.insertId,
          user_email: user[0].email,
          user_name: user[0].userName,
          subject,
          description,
          status: "pending"
        }
      });

    } catch (err) {
      console.error("Submit problem error:", err);
      res.status(500).json({
        success: false,
        error: "Failed to submit problem report"
      });
    }
  },

  // Get all problem reports for the authenticated user
  getUserProblems: async (req, res) => {
    try {
      const user_id = req.user.userId; // Using userId from your auth middleware

      const [problems] = await db.query(
        `SELECT 
          sp.id, 
          sp.subject, 
          sp.description, 
         
          sp.created_at
        FROM sendproblem sp
        WHERE sp.user_id = ?
        ORDER BY sp.created_at DESC`,
        [user_id]
      );

      res.json({
        success: true,
        data: problems
      });

    } catch (err) {
      console.error("Get user problems error:", err);
      res.status(500).json({
        success: false,
        error: "Failed to fetch problem reports"
      });
    }
  },

  // Get details of a specific problem report
  getProblemDetails: async (req, res) => {
    try {
      const { id } = req.params;
      const user_id = req.user.userId;

      const [problem] = await db.query(
        `SELECT 
          sp.id, 
          sp.subject, 
          sp.description, 
       
          sp.created_at
        FROM sendproblem sp
        WHERE sp.id = ? AND sp.user_id = ?`,
        [id, user_id]
      );

      if (problem.length === 0) {
        return res.status(404).json({
          success: false,
          error: "Problem report not found"
        });
      }

      res.json({
        success: true,
        data: problem[0]
      });

    } catch (err) {
      console.error("Get problem error:", err);
      res.status(500).json({
        success: false,
        error: "Failed to fetch problem report"
      });
    }
  },

  // Admin-only: Get all problem reports (for admin dashboard)
  getAllProblems: async (req, res) => {
    try {
      // Note: This endpoint should be protected by additional admin check
      const [problems] = await db.query(
        `SELECT 
          sp.id, 
          sp.subject, 
          sp.created_at,
          u.username,
          u.email
        FROM sendproblem sp
        JOIN users u ON sp.user_id = u.id
        ORDER BY sp.created_at DESC`
      );

      res.json({
        success: true,
        data: problems
      });

    } catch (err) {
      console.error("Get all problems error:", err);
      res.status(500).json({
        success: false,
        error: "Failed to fetch problem reports"
      });
    }
  },

  // Admin-only: Update problem status
  updateProblemStatus: async (req, res) => {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status || !['pending', 'in_progress', 'resolved'].includes(status)) {
        return res.status(400).json({
          success: false,
          error: "Valid status is required (pending, in_progress, resolved)"
        });
      }

      const [result] = await db.query(
        "UPDATE sendproblem SET status = ? WHERE id = ?",
        [status, id]
      );

      if (result.affectedRows === 0) {
        return res.status(404).json({
          success: false,
          error: "Problem report not found"
        });
      }

      res.json({
        success: true,
        message: "Problem status updated successfully"
      });

    } catch (err) {
      console.error("Update problem status error:", err);
      res.status(500).json({
        success: false,
        error: "Failed to update problem status"
      });
    }
  }
};

module.exports = sendProblemController;
