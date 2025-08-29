// routes/depositRouter.js
const express = require("express");
const depositController = require("../controller/depositeController.js");

const router = express.Router();

// ✅ Make a deposit
router.post("/", depositController.depositFunds);

// ✅ Get deposit history
router.get("/", depositController.getDeposits);

module.exports = router;
