const express = require("express");
const db = require("../db");
const router = express.Router();
const {
  getAdminProfile,
  getAdminActivity,
  getAllMembers,
  createMember,generateReferalCode,
  approveCouponRequest,
  getApprovedCoupons,getRejectedCoupons
} = require("../controller/adminController");
const auth = require("../middleware/auth")
//const referalController = require('../controller/referalController');


// Routes for admin profile
router.get("/info/:adminId",auth, getAdminProfile);
router.get("/activity",auth, getAdminActivity);
router.post("/create-member",createMember);
router.get("/members", getAllMembers);
router.get('/pending-coupons', async (req, res) => {
  const [rows] = await db.query("SELECT * FROM coupon_requests WHERE status = 'pending'");
  res.json(rows);
});
router.post("/coupon-action",approveCouponRequest)
router.get('/approved-coupons', getApprovedCoupons)
router.get('/rejected-coupons',getRejectedCoupons)
// Generate a referal code
// router.post('/referal/generate', referalController.generateReferalCode);
// router.get('/referal', (req, res) => {
//   res.json({

//   });
// });
// // Track a referal click
// router.get('/referal/click/:referalCode', referalController.trackReferalClick);

// // Get referal history
// router.get('/referal/history/:userId', referalController.getReferalHistory);

// // Track referal signup
// router.post('/referal/signup', referalController.trackReferalSignup);

// // Get referal stats
// router.get('/referal/stats/:userId', referalController.getReferalStats);

module.exports = router;

