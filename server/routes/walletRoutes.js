const express = require('express');
const router = express.Router();
const walletController = require('../controller/walletController');

// GET wallet balance
router.get('/balance', walletController.getWalletBalance);

// Other wallet routes
router.post('/withdraw', walletController.requestWithdrawal);
router.get('/transactions', walletController.getTransactions);

// Payment methods
router.get('/methods', walletController.getPaymentMethods);
router.post('/methods', walletController.addPaymentMethod);
router.put('/methods/primary', walletController.setPrimaryMethod);
router.delete('/methods/:id', walletController.deletePaymentMethod);

module.exports = router;