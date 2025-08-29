const express = require('express');
const router = express.Router();
const authenticate=require('./../middleware/auth');
const helpdeskController = require('../controller/helpdeskController');

router.post('/tickets', authenticate, helpdeskController.submitTicket);
router.get('/tickets', authenticate, helpdeskController.getTickets);

module.exports = router;