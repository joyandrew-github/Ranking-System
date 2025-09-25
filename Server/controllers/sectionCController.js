const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
const { AppError } = require('../utils/errorHandler');

const submitSectionC = async (req, res, next) => {
  try {
    console.log('Received Section C submission:', req.body); // Debug log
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
    const submissionYear = new Date().getFullYear(); // Current year: 2025
    let submission = await prisma.submission.findUnique({
      where: { instituteId_submissionYear: { instituteId, submissionYear } },
    });

    if (!submission) {
      submission = await prisma.submission.create({
        data: {
          instituteId,
          submissionYear,
          status: 'DRAFT',
          sectionCDriveLink: req.body.sectionCDriveLink || null,
        },
      });
    } else if (submission.status !== 'DRAFT') {
      return next(new AppError('Submission is not in DRAFT status', 400));
    }

    // Update sectionCDriveLink if provided
    if (req.body.sectionCDriveLink) {
      await prisma.submission.update({
        where: { id: submission.id },
        data: { sectionCDriveLink: req.body.sectionCDriveLink },
      });
    }

    const {
      admissions,
      facultyDetails,
      phdInfos,
      academicDetails,
      placements,
      studentCounts,
      placementSalaries,
      studentContacts,
      activeMoUs,
      moUForeignUniversities,
    } = req.body;

    // Handle Admissions
    await prisma.admission.deleteMany({ where: { instituteId } });
    if (admissions && admissions.length > 0) {
      await prisma.admission.createMany({
        data: admissions.map((admission) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          departmentName: admission.departmentName,
          year: admission.year,
          intake: admission.intake,
          filled: admission.filled,
          percentage: admission.intake ? (admission.filled / admission.intake) * 100 : 0,
        })),
      });
    }

    // Handle Faculty Details
    await prisma.facultyDetail.deleteMany({ where: { instituteId } });
    if (facultyDetails && facultyDetails.length > 0) {
      await prisma.facultyDetail.createMany({
        data: facultyDetails.map((faculty) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          departmentName: faculty.departmentName,
          intakeDetails: faculty.intakeDetails || null,
          year: faculty.year,
          professors: faculty.professors || 0,
          associateProfessors: faculty.associateProfessors || 0,
          assistantProfessors: faculty.assistantProfessors || 0,
        })),
      });
    }

    // Handle PhD Information
    await prisma.phDInformation.deleteMany({ where: { instituteId } });
    if (phdInfos && phdInfos.length > 0) {
      await prisma.phDInformation.createMany({
        data: phdInfos.map((phd) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          year: phd.year,
          totalFaculties: phd.totalFaculties || 0,
          phdHolders: phd.phdHolders || 0,
          percentage: phd.totalFaculties ? (phd.phdHolders / phd.totalFaculties) * 100 : 0,
        })),
      });
    }

    // Update Academic Details in Institute
    await prisma.institute.update({
      where: { id: instituteId },
      data: {
        averageTeachingExperience: academicDetails?.averageTeachingExperience
          ? parseFloat(academicDetails.averageTeachingExperience)
          : null,
        noOfCreditsEarned: academicDetails?.noOfCreditsEarned
          ? parseInt(academicDetails.noOfCreditsEarned)
          : null,
        noOfContactHours: academicDetails?.noOfContactHours
          ? parseInt(academicDetails.noOfContactHours)
          : null,
        noOfFacultyBelowThreshold: academicDetails?.noOfFacultyBelowThreshold
          ? parseInt(academicDetails.noOfFacultyBelowThreshold)
          : null,
        implementingNEP: academicDetails?.implementingNEP || false,
        implementingMEME: academicDetails?.implementingMEME || false,
        interCollegeCompetitions: academicDetails?.interCollegeCompetitions
          ? parseInt(academicDetails.interCollegeCompetitions)
          : null,
        intraCollegeCompetitions: academicDetails?.intraCollegeCompetitions
          ? parseInt(academicDetails.intraCollegeCompetitions)
          : null,
        noOfClubs: academicDetails?.noOfClubs ? parseInt(academicDetails.noOfClubs) : null,
        mentorMenteeSystem: academicDetails?.mentorMenteeSystem || null,
        studentCounsellor: academicDetails?.studentCounsellor || false,
        noOfProgramsConducted: academicDetails?.noOfProgramsConducted
          ? parseInt(academicDetails.noOfProgramsConducted)
          : null,
        foreignLanguageTraining: academicDetails?.foreignLanguageTraining || false,
        foreignLanguageLink: academicDetails?.foreignLanguageLink || null,
      },
    });

    // Handle Placements
    await prisma.placement.deleteMany({ where: { instituteId } });
    if (placements && placements.length > 0) {
      await prisma.placement.createMany({
        data: placements.map((placement) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          departmentName: placement.departmentName,
          year: placement.year,
          placements: placement.placements || 0,
          higherEducation: placement.higherEducation || 0,
          entrepreneurship: placement.entrepreneurship || 0,
          total: (placement.placements || 0) + (placement.higherEducation || 0) + (placement.entrepreneurship || 0),
        })),
      });
    }

    // Handle Student Counts
    await prisma.studentCount.deleteMany({ where: { instituteId } });
    if (studentCounts && studentCounts.length > 0) {
      await prisma.studentCount.createMany({
        data: studentCounts.map((count) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          departmentName: count.departmentName,
          year: count.year,
          totalStudents: count.totalStudents || 0,
        })),
      });
    }

    // Handle Placement Salaries
    await prisma.placementSalary.deleteMany({ where: { instituteId } });
    if (placementSalaries && placementSalaries.length > 0) {
      await prisma.placementSalary.createMany({
        data: placementSalaries.map((salary) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          year: salary.year,
          highest: parseFloat(salary.highest) || 0,
          lowest: parseFloat(salary.lowest) || 0,
          median: parseFloat(salary.median) || 0,
          mean: parseFloat(salary.mean) || 0,
        })),
      });
    }

    // Handle Student Contacts
    await prisma.studentContact.deleteMany({ where: { instituteId } });
    if (studentContacts && studentContacts.length > 0) {
      await prisma.studentContact.createMany({
        data: studentContacts.map((contact) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          nameAndDept: contact.nameAndDept,
          email: contact.email,
        })),
      });
    }

    // Handle Active MoUs
    await prisma.activeMoU.deleteMany({ where: { instituteId } });
    if (activeMoUs && activeMoUs.length > 0) {
      await prisma.activeMoU.createMany({
        data: activeMoUs.map((mou) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          year: mou.year,
          count: mou.count || 0,
        })),
      });
    }

    // Handle MoU Foreign Universities
    await prisma.moUForeignUniversity.deleteMany({ where: { instituteId } });
    if (moUForeignUniversities && moUForeignUniversities.length > 0) {
      await prisma.moUForeignUniversity.createMany({
        data: moUForeignUniversities.map((mou) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          universityName: mou.universityName,
          country: mou.country,
          validUpto: mou.validUpto ? new Date(mou.validUpto) : null,
        })),
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Section C data submitted successfully',
      submissionId: submission.id,
    });
  } catch (error) {
    console.error('Error in submitSectionC:', error);
    next(new AppError(`Error submitting Section C: ${error.message}`, 500));
  } finally {
    await prisma.$disconnect();
  }
};

module.exports = { submitSectionC };