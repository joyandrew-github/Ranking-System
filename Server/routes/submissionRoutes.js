const express = require('express');
const router = express.Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const {submitSectionB} = require('../controllers/submissionController');

router.post('/section-b', authMiddleware, submitSectionB);

module.exports = router;