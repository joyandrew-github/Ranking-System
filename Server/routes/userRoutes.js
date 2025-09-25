const express = require('express');
const { register, verifyOtp, login,forgotPassword,updatePassword } = require('../controllers/userController.js');

const router = express.Router();

// Public routes (no protection)
router.post('/register', register);
router.post('/verify-otp', verifyOtp);

// Protected route (requires authentication, though login is typically public; adjust based on needs)
router.post('/login', login); // Note: Login is usually public; protect if post-login actions are needed
router.post('/forgot-password', forgotPassword);
router.post('/update-password', updatePassword);

module.exports = router;