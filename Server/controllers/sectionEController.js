const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
const { AppError } = require('../utils/errorHandler');

const submitSectionE = async (req, res, next) => {
  try {
    console.log('Received Section E submission:', req.body); // Debug log
    const userId = req.user.id; // Align with authMiddleware

    // Resolve instituteId from userId
    const institute = await prisma.institute.findUnique({
      where: { userId },
      select: { id: true },
    });

    if (!institute) {
      return next(new AppError('Institute not found for this user', 404));
    }

    const instituteId = institute.id;

    // Validate submission year and status
    const submissionYear = new Date().getFullYear(); // 2025
    let submission = await prisma.submission.findUnique({
      where: { instituteId_submissionYear: { instituteId, submissionYear } },
    });

    if (!submission) {
      submission = await prisma.submission.create({
        data: {
          instituteId,
          submissionYear,
          status: 'DRAFT',
          sectionEDriveLink: req.body.sectionEDriveLink || null,
        },
      });
    } else if (submission.status !== 'DRAFT') {
      return next(new AppError('Submission is not in DRAFT status', 400));
    }

    // Update sectionEDriveLink if provided
    if (req.body.sectionEDriveLink) {
      await prisma.submission.update({
        where: { id: submission.id },
        data: { sectionEDriveLink: req.body.sectionEDriveLink },
      });
    }

    // Handle Journal Publications
    const years = ['24-25', '23-24', '22-23'];
    const journals = req.body.journals || [];
    await prisma.journalPublication.deleteMany({ where: { instituteId } });
    if (journals.length > 0) {
      await prisma.journalPublication.createMany({
        data: journals.map(({ sci, scieWos, scopus, year }) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          year,
          sci: sci ? parseInt(sci) : 0,
          scieWos: scieWos ? parseInt(scieWos) : 0,
          scopus: scopus ? parseInt(scopus) : 0,
        })),
      });
    }

    // Handle Conference/Book Chapters
    const conferences = req.body.conferences || [];
    await prisma.conferenceBook.deleteMany({ where: { instituteId } });
    if (conferences.length > 0) {
      await prisma.conferenceBook.createMany({
        data: conferences.map(({ scopus, year }) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          year,
          scopus: scopus ? parseInt(scopus) : 0,
        })),
      });
    }

    // Handle Patents
    const patents = req.body.patents || [];
    await prisma.patent.deleteMany({ where: { instituteId } });
    if (patents.length > 0) {
      await prisma.patent.createMany({
        data: patents.map(({ published, granted, commercialized, year }) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          year,
          published: published ? parseInt(published) : 0,
          granted: granted ? parseInt(granted) : 0,
          commercialized: commercialized ? parseInt(commercialized) : 0,
          percentage: granted && published ? (parseInt(granted) / parseInt(published) * 100) : 0,
        })),
      });
    }

    // Handle Research Projects
    const researchProjects = req.body.researchProjects || [];
    await prisma.researchProject.deleteMany({ where: { instituteId } });
    if (researchProjects.length > 0) {
      await prisma.researchProject.createMany({
        data: researchProjects.map(({ particular, amount, year }) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          particular: particular || 'N/A',
          year,
          amount: amount ? parseFloat(amount) : 0,
        })),
      });
    }

    // Handle Research Grants
    const researchGrants = req.body.researchGrants || [];
    await prisma.researchGrant.deleteMany({ where: { instituteId } });
    if (researchGrants.length > 0) {
      await prisma.researchGrant.createMany({
        data: researchGrants.map(({ particular, amount, year }) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          particular: particular || 'N/A',
          year,
          amount: amount ? parseFloat(amount) : 0,
        })),
      });
    }

    // Handle Consultancies
    const consultancies = req.body.consultancies || [];
    await prisma.consultancy.deleteMany({ where: { instituteId } });
    if (consultancies.length > 0) {
      await prisma.consultancy.createMany({
        data: consultancies.map(({ particular, amount, year }) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          particular: particular || 'N/A',
          year,
          amount: amount ? parseFloat(amount) : 0,
        })),
      });
    }

    // Handle Seed Money
    const seedMoneys = req.body.seedMoneys || [];
    await prisma.seedMoney.deleteMany({ where: { instituteId } });
    if (seedMoneys.length > 0) {
      await prisma.seedMoney.createMany({
        data: seedMoneys.map(({ particular, amount, year }) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          particular: particular || 'N/A',
          year,
          amount: amount ? parseFloat(amount) : 0,
        })),
      });
    }

    // Handle Incubation Centres
    const incubationCentres = req.body.incubationCentres || [];
    await prisma.incubationCentre.deleteMany({ where: { instituteId } });
    if (incubationCentres.length > 0) {
      await prisma.incubationCentre.createMany({
        data: incubationCentres.map(({ count, year }) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          year,
          count: count ? parseInt(count) : 0,
        })),
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Section E data submitted successfully',
      submissionId: submission.id,
    });
  } catch (error) {
    console.error('Error in submitSectionE:', error);
    next(new AppError(`Error submitting Section E: ${error.message}`, 500));
  } finally {
    await prisma.$disconnect();
  }
};

module.exports = { submitSectionE };