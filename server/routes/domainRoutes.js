// const express = require('express');
// const router = express.Router();
// const domainController = require('../controller/domainController');

// router.get('/', domainController.getAllDomains);
// router.get('/:id', domainController.getSingleDomain);
// router.post('/:id/bid', domainController.placeBid);

// module.exports = router;

const express = require('express');
const router = express.Router();
const domainController = require('../controller/domainController'); // ✅ folder should be 'controllers'

router.get('/getdomains', domainController.getAllDomains);
router.get('/:id', domainController.getSingleDomain);  // ✅ Fixed path
router.post('/createDomain', domainController.createDomainAuction);
router.post('/placeBid/:id/bid', domainController.placeBid);
router.get("/getBiddingHistory", domainController.getBiddingHistory);
router.get("/biddingHistory/:sellerId", domainController.getSellerBiddingHistory);
router.get("/admin/all", domainController.getAllDomainWithBids);
router.post('/confirmBid/:bidId', domainController.confirmBid);
router.delete("/:id", domainController.deleteDomain);
router.patch("/:id/status", domainController.toggleDomainStatus);

module.exports = router;

// const express = require('express');
// const router = express.Router();
// const domainController = require('../controller/domainController');

// router.get('/getdomains', domainController.getAllDomains);
// router.get('/api/domains/:id', domainController.getSingleDomain);
// router.post('/createDomain', domainController.createDomainAuction);
// router.post('/placeBid/:id/bid', domainController.placeBid);
// router.get("/getBiddingHistory", domainController.getBiddingHistory);
// // router.get("/biddingHistory/seller", domainController.getSellerBiddingHistory);
// router.get("/biddingHistory/:sellerId", domainController.getSellerBiddingHistory);
// router.get("/admin/all", domainController.getAllDomainWithBids);
// router.post('/confirmBid/:bidId', domainController.confirmBid);
// router.delete("/:id", domainController.deleteDomain);
// router.patch("/:id/status", domainController.toggleDomainStatus);


// module.exports = router;
