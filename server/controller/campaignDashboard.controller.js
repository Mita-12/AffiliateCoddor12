// controllers/campaignDashboard.controller.js
const db = require("../db");

// Helper to format stats
const formatStats = (stats) => ({
  totalCampaigns: stats.totalCampaigns || 0,
  totalViews: stats.totalViews || 0,
  totalImpressions: stats.totalImpressions || 0,
  totalDailyBudget: stats.totalDailyBudget || 0,
  totalInvestment: stats.totalInvestment || 0,
  totalSales: stats.totalSales || 0,
});

exports.getCampaignDashboard = async (req, res) => {
  try {
    const userId = req.user.id; // ✅ assuming JWT middleware adds `req.user`

    // ✅ 1. Campaign Stats
    const [statsResult] = await db.query(
      `
      SELECT 
        COUNT(*) as totalCampaigns,
        COALESCE(SUM(views),0) as totalViews,
        COALESCE(SUM(impressions),0) as totalImpressions,
        COALESCE(SUM(daily_budget),0) as totalDailyBudget,
        COALESCE(SUM(investment),0) as totalInvestment,
        COALESCE(SUM(sales),0) as totalSales
      FROM campaigns
      WHERE user_id = ?
      `,
      [userId]
    );

    // ✅ 2. Campaign Distribution (Pie Chart)
    const [campaignDistribution] = await db.query(
      `
      SELECT 
        campaign_name as name,
        SUM(investment) as value
      FROM campaigns
      WHERE user_id = ?
      GROUP BY campaign_name
      `,
      [userId]
    );

    // ✅ 3. Monthly Performance (Bar Chart)
    const [monthlyPerformance] = await db.query(
      `
      SELECT 
        DATE_FORMAT(created_at, '%b') as month,
        SUM(views) as views,
        SUM(clicks) as clicks,
        SUM(conversions) as conversions
      FROM campaign_stats
      WHERE user_id = ?
      GROUP BY MONTH(created_at)
      ORDER BY MONTH(created_at)
      `,
      [userId]
    );

    res.json({
      stats: formatStats(statsResult[0]),
      campaignDistribution,
      monthlyPerformance,
    });
  } catch (error) {
    console.error("Dashboard Error:", error);
    res.status(500).json({ error: "Failed to load campaign dashboard" });
  }
};
