const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');
const campaignController = require('../controller/campaignController.js');

// Setup multer storage for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) =>
    cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

// CATEGORY ROUTES
router.get('/categories', campaignController.getAllCategories);

// CAMPAIGN ROUTES
router.post('/campaign', campaignController.createCampaign);
// router.get('/campaigns/:sellerId', campaignController.getCampaignById);
router.get('/campaigns/:sellerId', campaignController.getCampaignsBySellerId);
router.put('/campaign/:id', campaignController.updateCampaign);
router.get('/campaign/product/:userId', campaignController.getProductByCatagory);

router.post(
  '/upload-image',
  upload.single('image'),
  campaignController.uploadCampaignImage
);

module.exports = router;
