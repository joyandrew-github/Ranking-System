const { PrismaClient } = require('../generated/prisma');
const prisma = new PrismaClient();
const { AppError } = require('../utils/errorHandler');

const submitSectionD = async (req, res, next) => {
  try {
    console.log('Received Section D submission:', req.body); // Debug log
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
          sectionDDriveLink: req.body.sectionDDriveLink || null,
        },
      });
    } else if (submission.status !== 'DRAFT') {
      return next(new AppError('Submission is not in DRAFT status', 400));
    }

    // Update sectionDDriveLink if provided
    if (req.body.sectionDDriveLink) {
      await prisma.submission.update({
        where: { id: submission.id },
        data: { sectionDDriveLink: req.body.sectionDDriveLink },
      });
    }

    const {
      campusArea,
      totalBuiltUpArea,
      noClassrooms,
      noLaboratories,
      noFacultyCabins,
      noConferenceHalls,
      noAuditoriums,
      studentComputerRatio,
      stpPlant,
      moUWasteDisposal,
      hasNSS,
      hasNCC,
      cellsCommittees,
      hasATM,
      hasWifi,
      hasIQAC,
      centralLibraryArea,
      noVolumes,
      noBooksAddedLast3,
      noPrintedJournals,
      noOnlineJournals,
      avgFacultyVisitsPerMonth,
      avgStudentVisitsPerMonth,
      digitalLibrary,
      departmentLibraries,
      hostels,
      facultyQuarters,
      guestRooms,
      medicalFacilities,
      sportsFacilities,
      solarPower,
      sustainableDevelopment,
      sectionDDriveLink,
    } = req.body;

    // Update Institute with general infrastructure details
    await prisma.institute.update({
      where: { id: instituteId },
      data: {
        campusArea: campusArea ? parseFloat(campusArea) : null,
        totalBuiltUpArea: totalBuiltUpArea ? parseFloat(totalBuiltUpArea) : null,
        noClassrooms: noClassrooms ? parseInt(noClassrooms) : null,
        noLaboratories: noLaboratories ? parseInt(noLaboratories) : null,
        noFacultyCabins: noFacultyCabins ? parseInt(noFacultyCabins) : null,
        noConferenceHalls: noConferenceHalls ? parseInt(noConferenceHalls) : null,
        noAuditoriums: noAuditoriums ? parseInt(noAuditoriums) : null,
        studentComputerRatio: studentComputerRatio ? parseFloat(studentComputerRatio.split(':')[1]) : null,
        stpPlant: stpPlant || null,
        moUWasteDisposal: moUWasteDisposal || false,
        hasNSS: hasNSS || false,
        hasNCC: hasNCC || false,
        cellsCommittees: cellsCommittees || null,
        hasATM: hasATM || false,
        hasWifi: hasWifi || null,
        hasIQAC: hasIQAC ? new Date(hasIQAC) : null,
        centralLibraryArea: centralLibraryArea ? parseFloat(centralLibraryArea) : null,
        noVolumes: noVolumes ? parseInt(noVolumes) : null,
        noBooksAddedLast3: noBooksAddedLast3 ? parseInt(noBooksAddedLast3) : null,
        noPrintedJournals: noPrintedJournals ? parseInt(noPrintedJournals) : null,
        noOnlineJournals: noOnlineJournals ? parseInt(noOnlineJournals) : null,
        avgFacultyVisitsPerMonth: avgFacultyVisitsPerMonth ? parseInt(avgFacultyVisitsPerMonth) : null,
        avgStudentVisitsPerMonth: avgStudentVisitsPerMonth ? parseInt(avgStudentVisitsPerMonth) : null,
        digitalLibrary: digitalLibrary || false,
        solarPower: solarPower || false,
        sustainableDevelopment: sustainableDevelopment || false,
      },
    });

    // Handle Department Libraries
    await prisma.departmentLibrary.deleteMany({ where: { instituteId } });
    if (departmentLibraries && departmentLibraries.length > 0) {
      await prisma.departmentLibrary.createMany({
        data: departmentLibraries.map((lib) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          departmentName: lib.departmentName,
          noVolumes: lib.noVolumes ? parseInt(lib.noVolumes) : 0,
        })),
      });
    }

    // Handle Hostels
    await prisma.hostel.deleteMany({ where: { instituteId } });
    if (hostels && hostels.length > 0) {
      await prisma.hostel.createMany({
        data: hostels.map((hostel) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          type: hostel.type,
          noRooms: hostel.noRooms ? parseInt(hostel.noRooms) : 0,
          capacity: hostel.capacity ? parseInt(hostel.capacity) : 0,
          occupied: hostel.occupied ? parseInt(hostel.occupied) : 0,
        })),
      });
    }

    // Handle Faculty Quarters
    await prisma.facultyQuarters.deleteMany({ where: { instituteId } });
    if (facultyQuarters) {
      await prisma.facultyQuarters.upsert({
        where: { instituteId },
        create: {
          id: require('crypto').randomUUID(),
          instituteId,
          noQuarters: facultyQuarters.noQuarters ? parseInt(facultyQuarters.noQuarters) : 0,
          occupied: facultyQuarters.occupied ? parseInt(facultyQuarters.occupied) : 0,
        },
        update: {
          noQuarters: facultyQuarters.noQuarters ? parseInt(facultyQuarters.noQuarters) : 0,
          occupied: facultyQuarters.occupied ? parseInt(facultyQuarters.occupied) : 0,
        },
      });
    }

    // Handle Guest Rooms
    await prisma.guestRooms.deleteMany({ where: { instituteId } });
    if (guestRooms) {
      await prisma.guestRooms.upsert({
        where: { instituteId },
        create: {
          id: require('crypto').randomUUID(),
          instituteId,
          guestRooms: guestRooms.guestRooms ? parseInt(guestRooms.guestRooms) : 0,
          commonBoys: guestRooms.commonBoys ? parseInt(guestRooms.commonBoys) : 0,
          commonGirls: guestRooms.commonGirls ? parseInt(guestRooms.commonGirls) : 0,
        },
        update: {
          guestRooms: guestRooms.guestRooms ? parseInt(guestRooms.guestRooms) : 0,
          commonBoys: guestRooms.commonBoys ? parseInt(guestRooms.commonBoys) : 0,
          commonGirls: guestRooms.commonGirls ? parseInt(guestRooms.commonGirls) : 0,
        },
      });
    }

    // Handle Medical Facilities
    await prisma.medicalFacilities.deleteMany({ where: { instituteId } });
    if (medicalFacilities) {
      await prisma.medicalFacilities.upsert({
        where: { instituteId },
        create: {
          id: require('crypto').randomUUID(),
          instituteId,
          registeredPractitioner: medicalFacilities.registeredPractitioner || false,
          nursingAssistant: medicalFacilities.nursingAssistant || false,
          emergencyMedicines: medicalFacilities.emergencyMedicines || false,
        },
        update: {
          registeredPractitioner: medicalFacilities.registeredPractitioner || false,
          nursingAssistant: medicalFacilities.nursingAssistant || false,
          emergencyMedicines: medicalFacilities.emergencyMedicines || false,
        },
      });
    }

    // Handle Sports Facilities
    await prisma.sportsFacility.deleteMany({ where: { instituteId } });
    if (sportsFacilities && sportsFacilities.length > 0) {
      await prisma.sportsFacility.createMany({
        data: sportsFacilities.map((sport) => ({
          id: require('crypto').randomUUID(),
          instituteId,
          particular: sport.particular,
          area: sport.area ? parseFloat(sport.area) : null,
        })),
      });
    }

    res.status(200).json({
      status: 'success',
      message: 'Section D data submitted successfully',
      submissionId: submission.id,
    });
  } catch (error) {
    console.error('Error in submitSectionD:', error);
    next(new AppError(`Error submitting Section D: ${error.message}`, 500));
  } finally {
    await prisma.$disconnect();
  }
};

module.exports = { submitSectionD };