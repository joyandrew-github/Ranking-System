
const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const { submitSectionE } = require('../controllers/sectionEController');

router.post('/section-e', authMiddleware, submitSectionE);

module.exports = router;