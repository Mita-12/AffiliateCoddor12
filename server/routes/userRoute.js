const express = require('express');
const router = express.Router();
const userController = require('../controller/userController.js');
const {getAllBuyers , getAllSellers} = require('../controller/userController.js')

router.get('/buyers', getAllBuyers);
router.get('/sellers', getAllSellers);
module.exports = router;
