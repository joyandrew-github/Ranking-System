const { prisma } = require('../config/db.js');
const { AppError } = require('../utils/errorHandler.js');

exports.setYearConfiguration = async (req, res, next) => {
  try {
    // Check if the user is an admin
    if (req.user.role !== 'ADMIN') {
      throw new AppError('Admin access required', 403);
    }

    const { currentYear } = req.body;
    if (!currentYear || typeof currentYear !== 'number') {
      throw new AppError('Current year is required and must be a number', 400);
    }

    // Validate that the year is reasonable (e.g., not in the distant past/future)
    const currentDate = new Date();
    const currentYearNum = currentDate.getFullYear();
    if (currentYear < currentYearNum - 10 || currentYear > currentYearNum + 10) {
      throw new AppError('Invalid year range', 400);
    }

    // Compute academic years
    const p = `${currentYear}-${(currentYear + 1) % 100}`.padStart(5, '0'); // e.g., "2025-26"
    const pMinus1 = `${currentYear - 1}-${currentYear % 100}`.padStart(5, '0'); // e.g., "2024-25"
    const pMinus2 = `${currentYear - 2}-${(currentYear - 1) % 100}`.padStart(5, '0'); // e.g., "2023-24"

    // Upsert the year configuration
    const yearConfig = await prisma.yearConfiguration.upsert({
      where: { currentYear },
      create: {
        id: require('uuid').v4(),
        currentYear,
        p,
        pMinus1,
        pMinus2,
        createdBy: req.user.id,
        createdAt: new Date(),
      },
      update: {
        p,
        pMinus1,
        pMinus2,
        updatedAt: new Date(),
      },
    });

    res.status(200).json({ message: 'Year configuration set successfully', yearConfig });
  } catch (error) {
    next(error);
  }
};

exports.getYearConfiguration = async (req, res, next) => {
  try {
    const yearConfig = await prisma.yearConfiguration.findFirst({
      orderBy: { createdAt: 'desc' },
    });
    if (!yearConfig) {
      throw new AppError('Year configuration not set', 404);
    }
    res.status(200).json({
      currentYear: yearConfig.currentYear,
      p: yearConfig.p,
      pMinus1: yearConfig.pMinus1,
      pMinus2: yearConfig.pMinus2,
    });
  } catch (error) {
    next(error);
  }
};