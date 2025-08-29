const express = require("express");
const {
  createCampaign,
  getAllCampaigns,
  getCampaignById,
  updateCampaign,
  deleteCampaign,
} = require("../controller/affiliateCampaignController");

const router = express.Router();

router.post("/", createCampaign);       // Create
router.get("/", getAllCampaigns);       // Read all
router.get("/:id", getCampaignById);    // Read one
router.put("/:id", updateCampaign);     // Update
router.delete("/:id", deleteCampaign);  // Delete

module.exports = router;
