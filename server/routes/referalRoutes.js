// const express = require("express");
// const router = express.Router();
// const referalController = require('../controller/referalController');
// const auth = require("../middleware/auth");

// // Generate a referral code
// router.post('/generate', auth, referalController.generateReferalCode);

// // Track referral click
// router.get('/click/:referalCode', referalController.trackReferalClick);

// // Get referral history for a user
// // Simple backend route example
// router.get('/history', referalController.getReferalHistory);
  

// // Get referral statistics
// router.get('/stats', referalController.getReferalStats);

// // Track referral signup
// router.post('/signup', referalController.trackReferalSignup);

// module.exports = router;



// const express = require("express");
// const router = express.Router();
// const referalController = require('../controller/referalController');
// const auth = require("../middleware/auth");

// // Admin routes
// router.get('/stats',referalController.getUserReferralStats);
// router.get('/history', referalController.getUserReferralHistory);

// // User routes
// router.post('/generate', referalController.generateReferralCode);
// router.get('/click/:referralCode', referalController.trackReferralClick);
// router.post('/signup', referalController.trackReferralSignup);
// router.get('/user-stats', referalController.getReferStats);
// router.get('/user-history', referalController.getUserReferralHistory);

// module.exports = router;

const express = require("express");
const router = express.Router();
const referralController = require('../controller/referalController'); // This imports as referralController
const auth = require("../middleware/auth");

// Admin endpoints
router.get('/stats', referralController.getReferStats);  // Changed path
router.get('/history', referralController.getReferHistory); 

// User endpoints
// router.get('/stats', referralController.getUserReferralStats);
// router.get('/history', referralController.getUserReferralHistory);
router.post('/generate', referralController.generateReferralCode);
router.get('/click/:referralCode', referralController.trackReferralClick);
router.post('/signup', referralController.trackReferralSignup);

module.exports = router;