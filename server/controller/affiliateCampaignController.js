const db = require("../db");

// ✅ CREATE a new campaign
const createCampaign = async (req, res) => {
  try {
    const { userId, keywords, campaignName, dailyBudget, bidPrice, country, status, product } = req.body;

    if (!userId || !campaignName || !dailyBudget) {
      return res.status(400).json({ error: "userId, campaignName, and dailyBudget are required" });
    }

    const query = `
      INSERT INTO campaigns (userId, keywords, campaignName, dailyBudget, bidPrice, country, status, product)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;
    const [result] = await db.query(query, [
      userId,
      keywords,
      campaignName,
      dailyBudget,
      bidPrice,
      country,
      status,
      product,
    ]);

    res.status(201).json({ message: "Campaign created successfully", campaignId: result.insertId });
  } catch (err) {
    console.error("Server error (createCampaign):", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ READ all campaigns with user details
const getAllCampaigns = async (req, res) => {
  try {
    const query = `
      SELECT 
        c.id AS campaignId,
        c.keywords,
        c.campaignName,
        c.dailyBudget,
        c.bidPrice,
        c.country,
        c.status,
        c.product,
        c.userId,
        u.id AS userId,
        u.userName AS userName,
        u.email AS userEmail
      FROM campaigns c
      JOIN affiliate_users u ON c.userId = u.id
    `;
    const [rows] = await db.query(query);
    res.status(200).json(rows);
  } catch (err) {
    console.error("Server error (getAllCampaigns):", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ READ single campaign by ID
const getCampaignById = async (req, res) => {
  try {
    const { id } = req.params;

    const query = `
      SELECT 
        c.id AS campaignId,
        c.keywords,
        c.campaignName,
        c.dailyBudget,
        c.bidPrice,
        c.country,
        c.status,
        c.product,
        c.userId,
        u.id AS userId,
        u.userName AS userName,
        u.email AS userEmail
      FROM campaigns c
      JOIN affiliate_users u ON c.userId = u.id
      WHERE c.id = ?
    `;
    const [rows] = await db.query(query, [id]);

    if (rows.length === 0) {
      return res.status(404).json({ error: "Campaign not found" });
    }

    res.status(200).json(rows[0]);
  } catch (err) {
    console.error("Server error (getCampaignById):", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ UPDATE a campaign
const updateCampaign = async (req, res) => {
  try {
    const { id } = req.params;
    const { keywords, campaignName, dailyBudget, bidPrice, country, status, product } = req.body;

    const query = `
      UPDATE campaigns
      SET keywords = ?, campaignName = ?, dailyBudget = ?, bidPrice = ?, country = ?, status = ?, product = ?
      WHERE id = ?
    `;
    const [result] = await db.query(query, [
      keywords,
      campaignName,
      dailyBudget,
      bidPrice,
      country,
      status,
      product,
      id,
    ]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Campaign not found" });
    }

    res.status(200).json({ message: "Campaign updated successfully" });
  } catch (err) {
    console.error("Server error (updateCampaign):", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ✅ DELETE a campaign
const deleteCampaign = async (req, res) => {
  try {
    const { id } = req.params;

    const query = `DELETE FROM campaigns WHERE id = ?`;
    const [result] = await db.query(query, [id]);

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Campaign not found" });
    }

    res.status(200).json({ message: "Campaign deleted successfully" });
  } catch (err) {
    console.error("Server error (deleteCampaign):", err);
    res.status(500).json({ error: "Server error" });
  }
};

module.exports = {
  createCampaign,
  getAllCampaigns,
  getCampaignById,
  updateCampaign,
  deleteCampaign,
};
