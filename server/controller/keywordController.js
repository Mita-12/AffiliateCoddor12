const express = require('express')
const db = require('../db')

// Get keywords for a campaign
exports.getKeywordsByCampaign = (req, res) => {
  const { campaignId } = req.params;
  console.log(campaignId);
  db.query(
    'SELECT * FROM campaign_keywords WHERE campaign_id = ?',
    [campaignId],
    (err, results) => {
      if (err) {
        console.error("❌ Error fetching keywords:", err);
        return res.status(500).json({ success: false, error: 'Database error' });
      }

      res.json({ success: true, keywords: results });
    }
  );
};


// Add a new keyword
exports.addKeyword = (req, res) => {
  const { campaignId, keyword, bid } = req.body;

  if (!campaignId || !keyword || !bid) {
    return res.status(400).json({ success: false, error: 'All fields are required' });
  }

  const sql = `
    INSERT INTO campaign_keywords (campaign_id, keyword, bid)
    VALUES (?, ?, ?)`;

  db.query(sql, [campaignId, keyword, bid], (err, result) => {
    if (err) {
      console.error("❌ Error adding keyword:", err);
      return res.status(500).json({ success: false, error: 'Database error' });
    }

    res.json({ success: true, message: 'Keyword added successfully', keywordId: result.insertId });
  });
};

// Update keyword bid
exports.updateBid = (req, res) => {
  const { id } = req.params;
  const { bid } = req.body;

  if (!bid) {
    return res.status(400).json({ success: false, error: 'Bid value required' });
  }

  db.query(
    'UPDATE campaign_keywords SET bid = ? WHERE id = ?',
    [bid, id],
    (err) => {
      if (err) {
        console.error("❌ Error updating bid:", err);
        return res.status(500).json({ success: false, error: 'Database error' });
      }

      res.json({ success: true, message: 'Bid updated successfully' });
    }
  );
};

// Delete keyword
exports.deleteKeyword = (req, res) => {
  const { id } = req.params;

  db.query('DELETE FROM campaign_keywords WHERE id = ?', [id], (err) => {
    if (err) {
      console.error("❌ Error deleting keyword:", err);
      return res.status(500).json({ success: false, error: 'Database error' });
    }

    res.json({ success: true, message: 'Keyword deleted successfully' });
  });
};
