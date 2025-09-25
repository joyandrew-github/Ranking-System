const express = require('express');
const router = express.Router();
const { authMiddleware, adminMiddleware } = require('../middleware/authMiddleware');
const {createInstitute,getInstitute,updateInstitute,getInstituteById,getCurrentUser} = require('../controllers/instituteController');

router.post('/institutes', authMiddleware, createInstitute);
router.get('/institutes', authMiddleware, getInstitute);
router.put('/institutes', authMiddleware, updateInstitute);
router.get('/institutes/:id', authMiddleware,adminMiddleware, getInstituteById);
router.get('/current-user', authMiddleware, getCurrentUser);


module.exports = router;