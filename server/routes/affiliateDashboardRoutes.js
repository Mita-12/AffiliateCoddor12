// const express = require('express');
// const router = express.Router(); // Make sure you're using express.Router()
// const affiliateDashboardController = require('../controller/affiliateDashboardController');
// const { authenticate, isAffiliate } = require('../middleware/auth');

// // Protect all routes with authentication and affiliate role check
// router.use(authenticate);
// router.use(isAffiliate);

// // Get dashboard stats
// router.get('/stats', affiliateDashboardController.getAffiliateDashboardStats);

// // Get referral history with pagination
// router.get('/history', affiliateDashboardController.getAffiliateReferralHistory);

// module.exports = router;
const express = require('express');
const router = express.Router();
const affiliateController = require('../controller/affiliateDashboardController');
 

router.get('/stats', affiliateController.getAffiliateDashboardStats);
router.get('/history', affiliateController.getAffiliateReferralHistory);
router.post('/create', affiliateController.createAffiliate);
router.get('/ref/:referralCode', (req, res) => {
  const { referralCode } = req.params;
  
  // Validate the referral code format if needed
  if (!referralCode || referralCode.length < 6) {
    return res.status(400).send('Invalid referral code');
  }
  
  // Redirect to the frontend signup page with the referral code
  res.redirect(`http://localhost:5173/affiliate/signup?ref=${referralCode}`);
});

module.exports = router;