const express = require("express");
const { 
  signup, 
  login, 
  requestPasswordReset, 
  resetPassword 
} = require("../controllers/authController");

const router = express.Router();

// Authentication routes
router.post("/signup", signup);
router.post("/login", login);

// Password reset routes
router.post("/reset-request", requestPasswordReset);   // Step 1: Request reset
router.post("/reset-password", resetPassword);         // Step 2: Reset password

module.exports = router;
