const express = require('express');
const router = express.Router();
const affiliateUserController = require('../controller/affiliateUserController');
const { authenticate, authorize } = require('../middleware/auth');

// Admin route: Get all affiliate users
router.get(
  '/users',
  affiliateUserController.getAllAffiliateUsers
);

// Admin route: Get specific affiliate user by ID
router.get(
  '/:id',
  affiliateUserController.getAffiliateUserDetails
);
router.get(
  '/my-referrals',

  affiliateUserController.getLoggedInAffiliateUsers
);
router.get('/:id',affiliateUserController.getAffiliateUserDetails);

module.exports = router;
// const express = require('express');
// const router = express.Router();
// const controller = require('../controller/affiliateUserController');
// const { authenticate } = require('../middleware/auth');

// // Specific routes first
// router.get('/referrals/my-referrals',affiliateUserController.getLoggedInAffiliateUsers);

// // User details route (numeric IDs only)
// router.get('/users/:id(\\d+)', affiliateUserController.getAffiliateUserDetails); 

// module.exports = router;
