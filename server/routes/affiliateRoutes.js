const express = require('express');
const router = express.Router();
const affiliateController = require('../controller/affiliateController');
const loginAffController = require('../controller/loginAffController');
// const { getAffiliateProfile } = require('../controller/affiliateController');

// Affiliate routes
router.post('/signup', affiliateController.signupAffiliate);
router.post('/login', loginAffController.loginAffiliate);  // Changed to use loginAffController
// routes/affiliateRoutes.js
//  router.get('/profile', affiliateController.getAffiliateProfile);
router.get('/user-profile/:id', affiliateController.getAffiliateProfile);
module.exports = router;

// const express = require('express');
// const router = express.Router();
// const multer = require('multer');
// const path = require('path');
// const affiliateController = require('../controller/affiliateController');

// // Configure multer storage
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, 'uploads/temp/');
//   },
//   filename: (req, file, cb) => {
//     const ext = path.extname(file.originalname);
//     cb(null, `affiliate-${Date.now()}${ext}`);
//   }
// });

// // Configure file upload middleware
// const upload = multer({
//   storage: storage,
//   limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
//   fileFilter: (req, file, cb) => {
//     const filetypes = /jpeg|jpg|png|gif/;
//     const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
//     const mimetype = filetypes.test(file.mimetype);
    
//     if (extname && mimetype) {
//       cb(null, true);
//     } else {
//       cb(new Error('Only image files are allowed (jpeg, jpg, png, gif)'));
//     }
//   }
// });

// // Affiliate routes
// router.post('/signup', upload.single('profileImage'), affiliateController.signupAffiliate);
// router.post('/login', affiliateController.loginAffiliate);
// router.get('/profile', affiliateController.getAffiliateProfile);

// module.exports = router;