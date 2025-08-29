const express = require('express');
const router = express.Router();
const withdrawController = require('../controller/withdrawController');

// POST /api/withdraw/:userId
router.post('/withdraw/:userId', withdrawController.initiateWithdrawal);
router.get('/getWithdrawHistory/:userId', withdrawController.getWithdrawHistory);
module.exports = router;
