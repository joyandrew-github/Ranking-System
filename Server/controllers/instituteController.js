const { prisma } = require('../config/db.js');

// Helper function to format dates if provided
const formatDate = (dateStr) => dateStr ? new Date(dateStr) : null;

const createInstitute = async (req, res) => {
  try {
    const userId = req.user.id; // Extracted from auth middleware

    // Destructure required fields from the request body
    const {
      name, yearEstablished, address, pinCode, state, website, headName,
      ownership, category, affiliatedUniversity, aicteApproval, nbaAccredited,
      naacScore, naacValidity, otherAccreditations, applicantName,
      applicantDesignation, applicantContact, applicantEmail
    } = req.body;

    // Validate required fields
    if (!name || !yearEstablished || !address || !pinCode || !state || !headName || !ownership || !category) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Check if the user already has an institute
    const existingInstitute = await prisma.institute.findUnique({ where: { userId } });
    if (existingInstitute) {
      return res.status(400).json({ error: 'Institute already registered for this user' });
    }

    // Validate and set the field from user's institutionType
    const field = req.user.institutionType;
    if (!field || !['ENGINEERING', 'ARTS_SCIENCE'].includes(field)) {
      return res.status(400).json({ error: 'Invalid or missing institution type in user profile' });
    }

    // Create the institute record
    const institute = await prisma.institute.create({
      data: {
        userId,
        name,
        yearEstablished: parseInt(yearEstablished),
        address,
        pinCode,
        state,
        website,
        headName,
        ownership,
        category,
        affiliatedUniversity,
        aicteApproval,
        nbaAccredited: formatDate(nbaAccredited),
        naacScore: naacScore ? parseFloat(naacScore) : null,
        naacValidity: formatDate(naacValidity),
        otherAccreditations,
        applicantName,
        applicantDesignation,
        applicantContact,
        applicantEmail,
        field, // Auto-filled from req.user.institutionType
      },
    });

    res.status(201).json({ message: 'Institute registered successfully', institute });
  } catch (error) {
    console.error('Error creating institute:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getInstitute = async (req, res) => {
  try {
    const userId = req.user.id;

    const institute = await prisma.institute.findUnique({
      where: { userId },
      include: { user: true },
    });

    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    res.status(200).json(institute);
  } catch (error) {
    console.error('Error retrieving institute:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateInstitute = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      name, yearEstablished, address, pinCode, state, website, headName,
      ownership, category, affiliatedUniversity, aicteApproval, nbaAccredited,
      naacScore, naacValidity, otherAccreditations, applicantName,
      applicantDesignation, applicantContact, applicantEmail, field
    } = req.body;

    const institute = await prisma.institute.findUnique({ where: { userId } });
    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    const updatedInstitute = await prisma.institute.update({
      where: { userId },
      data: {
        name,
        yearEstablished: yearEstablished ? parseInt(yearEstablished) : undefined,
        address,
        pinCode,
        state,
        website,
        headName,
        ownership,
        category,
        affiliatedUniversity,
        aicteApproval,
        nbaAccredited: formatDate(nbaAccredited),
        naacScore: naacScore ? parseFloat(naacScore) : undefined,
        naacValidity: formatDate(naacValidity),
        otherAccreditations,
        applicantName,
        applicantDesignation,
        applicantContact,
        applicantEmail,
        field,
      },
    });

    res.status(200).json({ message: 'Institute updated successfully', institute: updatedInstitute });
  } catch (error) {
    console.error('Error updating institute:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getInstituteById = async (req, res) => {
  try {
    const instituteId = req.params.id;
    if (!instituteId) {
      return res.status(400).json({ error: 'Institute ID is required' });
    }

    if (req.user.role !== 'ADMIN' && req.user.institute?.id !== instituteId) {
      return res.status(403).json({ error: 'Unauthorized access' });
    }

    const institute = await prisma.institute.findUnique({
      where: { id: instituteId },
      include: { user: true },
    });

    if (!institute) {
      return res.status(404).json({ error: 'Institute not found' });
    }

    res.status(200).json(institute);
  } catch (error) {
    console.error('Error retrieving institute by ID:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: { id: true, username: true, institutionType: true, isVerified: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { createInstitute, getInstitute, updateInstitute, getInstituteById,getCurrentUser };