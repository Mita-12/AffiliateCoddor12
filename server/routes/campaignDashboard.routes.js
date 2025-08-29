// routes/campaignDashboard.routes.js
const express = require("express");
const { getCampaignDashboard } = require("../controller/campaignDashboard.controller.js");
// const authMiddleware = require("../middleware/authMiddleware.js");

const router = express.Router();

router.get("/dashboard", getCampaignDashboard);

module.exports = router;
