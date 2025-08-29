const express = require('express');
const router = express.Router();
const chatController = require('../controller/chatController');
const auth = require('../middleware/auth'); 

router.get('/messages/:chatId', chatController.getMessagesByChatId);
router.post('/message/send', chatController.sendMessage);

module.exports = router;
