const express = require('express');
const router = express.Router();
const { createOrder, getUserOrders, getAllOrders } = require('../controller/orderController.js');
const  auth  = require('../middleware/auth'); 
// Create a new order (requires login)
router.post('/create', createOrder);
  
// Get all orders for the logged-in user
router.get('/my-orders/:userId', getUserOrders);
router.get('/all-orders', getAllOrders);

module.exports = router;
