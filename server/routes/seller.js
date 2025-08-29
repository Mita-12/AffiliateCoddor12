// const express = require("express");
// const router = express.Router();
// const {applyCouponRequestController, getSellerProfile, getApprovedCoupons, getRejectedCoupons } = require("../controller/sellerController");
// const sellerController = require('../controller/sellerController');

// router.get("/profile/:id", getSellerProfile);
// router.post("/coupon-request", applyCouponRequestController);
// router.get('/approved-coupons/:sellerId', getApprovedCoupons)
// router.get('/rejected-coupons/:sellerId',getRejectedCoupons)



const express = require("express");
const router = express.Router();
const sellerController = require("../controller/sellerController");

// Seller Profile
router.get("/profile/:id", sellerController.getSellerProfile); 

//  Seller Portfolio
router.get("/:id/portfolio", sellerController.getSellerPortfolio); // /api/sellers/:id/portfolio

//  Followers and Following
router.get("/:id/followers", sellerController.getSellerFollowers); // /api/sellers/:id/followers
router.get("/:id/following", sellerController.getSellerFollowing); // /api/sellers/:id/following

//  Sidebar Info
router.get("/:id/sidebar-info", sellerController.getSellerSidebarInfo); // /api/sellers/:id/sidebar-info

//  Coupon-related
router.post("/coupon-request", sellerController.applyCouponRequestController); // /api/sellers/coupon-request
router.get("/approved-coupons/:sellerId", sellerController.getApprovedCoupons); // /api/sellers/approved-coupons/:sellerId
router.get("/rejected-coupons/:sellerId", sellerController.getRejectedCoupons); // /api/sellers/rejected-coupons/:sellerId

module.exports = router;





