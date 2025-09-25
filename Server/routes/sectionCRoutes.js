const express = require('express');
const { submitSectionC } = require('../controllers/sectionCController');
const { authMiddleware } = require('../middleware/authMiddleware');

const router = express.Router();

router.post('/section-c', authMiddleware, submitSectionC);

module.exports = router;