const express = require("express");
const router = express.Router();
const { getBuyerProfile } = require("../controller/buyerController");

router.get("/profile/:id",  getBuyerProfile);

module.exports = router;