const express = require('express');
const router = express.Router();
const keywordController = require('../controller/keywordController');

// Routes
router.get('/campaign/:campaignId', keywordController.getKeywordsByCampaign);
router.post('/add', keywordController.addKeyword);
router.put('/update-bid/:id', keywordController.updateBid);
router.delete('/delete/:id', keywordController.deleteKeyword);

module.exports = router;
