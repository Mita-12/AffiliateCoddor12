const express = require('express');
const router = express.Router();
const bankController = require('../controller/bankController');

router.post('/bank', bankController.addBankDetail);
router.get('/bank/:userId', bankController.getBankDetails);
router.put('/bank/:id', bankController.updateBankDetail);
router.delete('/bank/:id', bankController.deleteBankDetail);
router.post('/bank/default', bankController.setDefaultBankDetail);

module.exports = router;
