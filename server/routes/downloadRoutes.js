const express = require('express');
const router = express.Router();
const downloadController = require('../controller/downloadController');

// GET /api/downloads/:userId
router.get('/:userId', downloadController.getDownloadsByUser);

module.exports = router;
