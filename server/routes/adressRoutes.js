const express = require('express');
const router = express.Router();
const addressController = require('../controller/adressController');
const auth = require('../middleware/auth'); 

// Create a new address
router.post('/create', auth, addressController.createAddress);
// Get all addresses for a user
router.get('/get',auth,  addressController.getUserAddresses);
// Update an address
router.put('/update/:id', auth, addressController.updateAddress);
// Delete an address
router.delete('/delete/:id', auth, addressController.deleteAddress); 
module.exports = router;