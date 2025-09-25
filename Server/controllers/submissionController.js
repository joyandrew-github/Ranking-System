
const { AppError } = require('../utils/errorHandler');
const { prisma } = require('../config/db.js');

const submitSectionB = async (req, res) => {
  try {
    const userId = req.user.id;

    // Resolve instituteId from userId
    const institute = await prisma.institute.findUnique({
      where: { userId },
      select: { id: true },
    });

    if (!institute) {
      return res.status(404).json({ error: 'Institute not found for this user' });
    }

    const instituteId = institute.id;
    const yearConfig = await prisma.yearConfiguration.findFirst({
      orderBy: { createdAt: 'desc' },
    });

    if (!yearConfig) {
      return res.status(400).json({ error: 'Year configuration not set' });
    }

    const { genderInfos, diversityInfos, examScores, financeInfos, sectionBDriveLink } = req.body;

    // Validate years against YearConfiguration
    const validYears = [yearConfig.p, yearConfig.pMinus1, yearConfig.pMinus2];
    const invalidYears = [];
    [genderInfos, diversityInfos, examScores, financeInfos].forEach(data => {
      if (data && Array.isArray(data)) {
        data.forEach(item => {
          if (item.year && !validYears.includes(item.year)) {
            invalidYears.push(item.year);
          }
        });
      }
    });
    if (invalidYears.length > 0) {
      return res.status(400).json({ error: `Invalid years: ${invalidYears.join(', ')}` });
    }

    // Create or update submission
    const submission = await prisma.submission.upsert({
      where: {
        instituteId_submissionYear: {
          instituteId,
          submissionYear: yearConfig.currentYear,
        },
      },
      update: {
        status: 'DRAFT',
        sectionBDriveLink,
      },
      create: {
        instituteId,
        submissionYear: yearConfig.currentYear,
        status: 'DRAFT',
        sectionBDriveLink,
      },
    });

    // Save Section B data
    if (genderInfos && Array.isArray(genderInfos)) {
      await prisma.genderInformation.createMany({
        data: genderInfos.map(g => ({
          ...g,
          instituteId,
          total: (g.male || 0) + (g.female || 0) + (g.transgender || 0),
        })),
      });
    }
    if (diversityInfos && Array.isArray(diversityInfos)) {
      await prisma.diversityInformation.createMany({
        data: diversityInfos.map(d => ({
          ...d,
          instituteId,
          total: (d.interstate || 0) + (d.intrastate || 0) + (d.overseas || 0),
        })),
      });
    }
    if (examScores && Array.isArray(examScores)) {
      await prisma.examScore.createMany({
        data: examScores.map(e => ({ ...e, instituteId })),
      });
    }
    if (financeInfos && Array.isArray(financeInfos)) {
      await prisma.financeInformation.createMany({
        data: financeInfos.map(f => ({ ...f, instituteId })),
      });
    }

    res.status(200).json({ message: 'Section B data submitted successfully', submissionId: submission.id });
  } catch (error) {
    console.error('Error submitting Section B:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { submitSectionB };
