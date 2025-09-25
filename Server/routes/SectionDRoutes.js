const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const { submitSectionD } = require('../controllers/sectionDController');

router.post('/section-d', authMiddleware, submitSectionD);

module.exports = router;
