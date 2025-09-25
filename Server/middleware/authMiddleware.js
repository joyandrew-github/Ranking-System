const jwt = require('jsonwebtoken');
const { prisma } = require('../config/db.js');
const { AppError } = require('../utils/errorHandler');

const authMiddleware = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
      throw new AppError('No token provided', 401);
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: { id: true, role: true, isVerified: true,institutionType: true },
    });

    if (!user || !user.isVerified) {
      throw new AppError('User not found or not verified', 401);
    }

    req.user = user;
    next();
  } catch (error) {
    next(error);
  }
};

const adminMiddleware = async (req, res, next) => {
  try {
    if (!req.user || req.user.role !== 'ADMIN') {
      throw new AppError('Admin access required', 403);
    }
    next();
  } catch (error) {
    next(error);
  }
};

module.exports = { authMiddleware,adminMiddleware };