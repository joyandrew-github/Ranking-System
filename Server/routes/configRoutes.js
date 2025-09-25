const express = require('express');
const router = express.Router();
const { authMiddleware,adminMiddleware } = require('../middleware/authMiddleware');
const {setYearConfiguration, getYearConfiguration} = require('../controllers/configController');

router.post('/years', authMiddleware, adminMiddleware,setYearConfiguration);
router.get('/years', authMiddleware, getYearConfiguration);

module.exports = router;
