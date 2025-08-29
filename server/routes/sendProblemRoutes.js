const express = require("express");
const router = express.Router();
const sendProblemController = require("../controller/sendProblemController");
const authenticate = require("../middleware/auth");

// User routes
router.post("/", authenticate, sendProblemController.submitProblem);
router.get("/my-problems", authenticate, sendProblemController.getUserProblems); // User-specific problems
router.get("/:id", authenticate, sendProblemController.getProblemDetails);

// Admin routes - use a separate prefix
router.get("/admin/all", authenticate, sendProblemController.getAllProblems); // Changed endpoint
router.patch("/admin/:id/status", authenticate, sendProblemController.updateProblemStatus); // Changed endpoint

module.exports = router;