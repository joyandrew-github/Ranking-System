-- CreateEnum
CREATE TYPE "public"."InstituteOwnership" AS ENUM ('GOVERNMENT', 'PRIVATE_AIDED', 'PRIVATE_UNAIDED', 'OTHERS');

-- CreateEnum
CREATE TYPE "public"."InstituteCategory" AS ENUM ('CENTRAL_UNIVERSITY', 'STATE_UNIVERSITY', 'DEEMED_TO_BE_UNIVERSITY');

-- CreateEnum
CREATE TYPE "public"."SubmissionStatus" AS ENUM ('DRAFT', 'SUBMITTED', 'PAID', 'REVIEWED', 'RANKED');

-- CreateTable
CREATE TABLE "public"."YearConfiguration" (
    "id" UUID NOT NULL,
    "currentYear" INTEGER NOT NULL,
    "p" TEXT NOT NULL,
    "pMinus1" TEXT NOT NULL,
    "pMinus2" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "createdBy" UUID NOT NULL,

    CONSTRAINT "YearConfiguration_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Institute" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "name" TEXT NOT NULL,
    "yearEstablished" INTEGER NOT NULL,
    "address" TEXT NOT NULL,
    "pinCode" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "website" TEXT NOT NULL,
    "headName" TEXT NOT NULL,
    "ownership" "public"."InstituteOwnership" NOT NULL,
    "category" "public"."InstituteCategory" NOT NULL,
    "affiliatedUniversity" TEXT,
    "aicteApproval" TEXT,
    "nbaAccredited" TIMESTAMP(3),
    "naacScore" DOUBLE PRECISION,
    "naacValidity" TIMESTAMP(3),
    "otherAccreditations" TEXT,
    "applicantName" TEXT NOT NULL,
    "applicantDesignation" TEXT NOT NULL,
    "applicantContact" TEXT NOT NULL,
    "applicantEmail" TEXT NOT NULL,
    "field" "public"."InstitutionType" NOT NULL,
    "averageTeachingExperience" DOUBLE PRECISION,
    "noOfCreditsEarned" INTEGER,
    "noOfContactHours" INTEGER,
    "noOfFacultyBelowThreshold" INTEGER,
    "implementingNEP" BOOLEAN NOT NULL DEFAULT false,
    "implementingMEME" BOOLEAN NOT NULL DEFAULT false,
    "interCollegeCompetitions" INTEGER,
    "intraCollegeCompetitions" INTEGER,
    "noOfClubs" INTEGER,
    "mentorMenteeSystem" TEXT,
    "studentCounsellor" BOOLEAN NOT NULL DEFAULT false,
    "noOfProgramsConducted" INTEGER,
    "foreignLanguageTraining" BOOLEAN NOT NULL DEFAULT false,
    "campusArea" DOUBLE PRECISION,
    "totalBuiltUpArea" DOUBLE PRECISION,
    "noClassrooms" INTEGER,
    "noLaboratories" INTEGER,
    "noFacultyCabins" INTEGER,
    "noConferenceHalls" INTEGER,
    "noAuditoriums" INTEGER,
    "studentComputerRatio" DOUBLE PRECISION,
    "stpPlant" TEXT,
    "moUWasteDisposal" BOOLEAN NOT NULL DEFAULT false,
    "hasNSS" BOOLEAN NOT NULL DEFAULT false,
    "hasNCC" BOOLEAN NOT NULL DEFAULT false,
    "cellsCommittees" TEXT,
    "hasATM" BOOLEAN NOT NULL DEFAULT false,
    "hasWifi" TEXT,
    "hasIQAC" TIMESTAMP(3),
    "centralLibraryArea" DOUBLE PRECISION,
    "noVolumes" INTEGER,
    "noBooksAddedLast3" INTEGER,
    "noPrintedJournals" INTEGER,
    "noOnlineJournals" INTEGER,
    "avgFacultyVisitsPerMonth" INTEGER,
    "avgStudentVisitsPerMonth" INTEGER,
    "digitalLibrary" BOOLEAN NOT NULL DEFAULT false,
    "solarPower" BOOLEAN NOT NULL DEFAULT false,
    "sustainableDevelopment" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Institute_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Submission" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "submissionYear" INTEGER NOT NULL,
    "status" "public"."SubmissionStatus" NOT NULL DEFAULT 'DRAFT',
    "sectionBDriveLink" TEXT,
    "sectionCDriveLink" TEXT,
    "sectionDDriveLink" TEXT,
    "sectionEDriveLink" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "submittedAt" TIMESTAMP(3),
    "paidAt" TIMESTAMP(3),

    CONSTRAINT "Submission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Payment" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "razorpayOrderId" TEXT,
    "razorpayPaymentId" TEXT,
    "amount" DOUBLE PRECISION NOT NULL,
    "status" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."GenderInformation" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "male" INTEGER NOT NULL,
    "female" INTEGER NOT NULL,
    "transgender" INTEGER,
    "total" INTEGER NOT NULL,

    CONSTRAINT "GenderInformation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."DiversityInformation" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "interstate" INTEGER NOT NULL,
    "intrastate" INTEGER NOT NULL,
    "overseas" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,

    CONSTRAINT "DiversityInformation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ExamScore" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "departmentName" TEXT NOT NULL,
    "examName" TEXT NOT NULL,
    "highestRank" INTEGER NOT NULL,
    "lowestRank" INTEGER NOT NULL,
    "year" TEXT,

    CONSTRAINT "ExamScore_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FinanceInformation" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "avgTuitionFees" DOUBLE PRECISION NOT NULL,
    "otherFees" DOUBLE PRECISION NOT NULL,
    "hostelFees" DOUBLE PRECISION NOT NULL,
    "totalExpensesSalary" DOUBLE PRECISION NOT NULL,
    "totalExpensesLabs" DOUBLE PRECISION NOT NULL,
    "perStudentExpenditure" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "FinanceInformation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Admission" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "departmentName" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "intake" INTEGER NOT NULL,
    "filled" INTEGER NOT NULL,
    "percentage" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Admission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FacultyDetail" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "departmentName" TEXT NOT NULL,
    "intakeDetails" TEXT,
    "year" TEXT NOT NULL,
    "professors" INTEGER NOT NULL,
    "associateProfessors" INTEGER NOT NULL,
    "assistantProfessors" INTEGER NOT NULL,

    CONSTRAINT "FacultyDetail_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PhDInformation" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "totalFaculties" INTEGER NOT NULL,
    "phdHolders" INTEGER NOT NULL,
    "percentage" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "PhDInformation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Placement" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "departmentName" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "placements" INTEGER NOT NULL,
    "higherEducation" INTEGER NOT NULL,
    "entrepreneurship" INTEGER NOT NULL,
    "total" INTEGER NOT NULL,

    CONSTRAINT "Placement_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."StudentCount" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "departmentName" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "totalStudents" INTEGER NOT NULL,

    CONSTRAINT "StudentCount_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."PlacementSalary" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "highest" DOUBLE PRECISION NOT NULL,
    "lowest" DOUBLE PRECISION NOT NULL,
    "median" DOUBLE PRECISION NOT NULL,
    "mean" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "PlacementSalary_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."StudentContact" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "nameAndDept" TEXT NOT NULL,
    "email" TEXT NOT NULL,

    CONSTRAINT "StudentContact_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ActiveMoU" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "count" INTEGER NOT NULL,

    CONSTRAINT "ActiveMoU_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."MoUForeignUniversity" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "universityName" TEXT NOT NULL,
    "country" TEXT NOT NULL,
    "validUpto" TIMESTAMP(3),

    CONSTRAINT "MoUForeignUniversity_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."DepartmentLibrary" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "departmentName" TEXT NOT NULL,
    "noVolumes" INTEGER NOT NULL,

    CONSTRAINT "DepartmentLibrary_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Hostel" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "type" TEXT NOT NULL,
    "noRooms" INTEGER NOT NULL,
    "capacity" INTEGER NOT NULL,
    "occupied" INTEGER NOT NULL,

    CONSTRAINT "Hostel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."FacultyQuarters" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "noQuarters" INTEGER NOT NULL,
    "occupied" INTEGER NOT NULL,

    CONSTRAINT "FacultyQuarters_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."GuestRooms" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "guestRooms" INTEGER NOT NULL,
    "commonBoys" INTEGER NOT NULL,
    "commonGirls" INTEGER NOT NULL,

    CONSTRAINT "GuestRooms_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."MedicalFacilities" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "registeredPractitioner" BOOLEAN NOT NULL,
    "nursingAssistant" BOOLEAN NOT NULL,
    "emergencyMedicines" BOOLEAN NOT NULL,

    CONSTRAINT "MedicalFacilities_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SportsFacility" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "particular" TEXT NOT NULL,
    "area" DOUBLE PRECISION,

    CONSTRAINT "SportsFacility_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."JournalPublication" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "sci" INTEGER NOT NULL,
    "scieWos" INTEGER NOT NULL,
    "scopus" INTEGER NOT NULL,

    CONSTRAINT "JournalPublication_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ConferenceBook" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "scopus" INTEGER NOT NULL,

    CONSTRAINT "ConferenceBook_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Patent" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "published" INTEGER NOT NULL,
    "granted" INTEGER NOT NULL,
    "percentage" DOUBLE PRECISION NOT NULL,
    "commercialized" INTEGER NOT NULL,

    CONSTRAINT "Patent_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ResearchProject" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "particular" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "ResearchProject_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."ResearchGrant" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "particular" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "ResearchGrant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Consultancy" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "particular" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "Consultancy_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SeedMoney" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "particular" TEXT NOT NULL,
    "year" TEXT NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "SeedMoney_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."IncubationCentre" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "count" INTEGER NOT NULL,

    CONSTRAINT "IncubationCentre_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Ranking" (
    "id" UUID NOT NULL,
    "instituteId" UUID NOT NULL,
    "year" INTEGER NOT NULL,
    "rank" INTEGER NOT NULL,

    CONSTRAINT "Ranking_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Config" (
    "id" UUID NOT NULL,
    "key" TEXT NOT NULL,
    "value" TEXT NOT NULL,

    CONSTRAINT "Config_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Institute_userId_key" ON "public"."Institute"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Payment_submissionId_key" ON "public"."Payment"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "FacultyQuarters_instituteId_key" ON "public"."FacultyQuarters"("instituteId");

-- CreateIndex
CREATE UNIQUE INDEX "GuestRooms_instituteId_key" ON "public"."GuestRooms"("instituteId");

-- CreateIndex
CREATE UNIQUE INDEX "MedicalFacilities_instituteId_key" ON "public"."MedicalFacilities"("instituteId");

-- CreateIndex
CREATE UNIQUE INDEX "Config_key_key" ON "public"."Config"("key");

-- AddForeignKey
ALTER TABLE "public"."YearConfiguration" ADD CONSTRAINT "YearConfiguration_createdBy_fkey" FOREIGN KEY ("createdBy") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Institute" ADD CONSTRAINT "Institute_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Submission" ADD CONSTRAINT "Submission_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Payment" ADD CONSTRAINT "Payment_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "public"."Submission"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GenderInformation" ADD CONSTRAINT "GenderInformation_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DiversityInformation" ADD CONSTRAINT "DiversityInformation_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ExamScore" ADD CONSTRAINT "ExamScore_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."FinanceInformation" ADD CONSTRAINT "FinanceInformation_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Admission" ADD CONSTRAINT "Admission_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."FacultyDetail" ADD CONSTRAINT "FacultyDetail_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PhDInformation" ADD CONSTRAINT "PhDInformation_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Placement" ADD CONSTRAINT "Placement_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."StudentCount" ADD CONSTRAINT "StudentCount_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."PlacementSalary" ADD CONSTRAINT "PlacementSalary_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."StudentContact" ADD CONSTRAINT "StudentContact_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ActiveMoU" ADD CONSTRAINT "ActiveMoU_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MoUForeignUniversity" ADD CONSTRAINT "MoUForeignUniversity_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."DepartmentLibrary" ADD CONSTRAINT "DepartmentLibrary_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Hostel" ADD CONSTRAINT "Hostel_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."FacultyQuarters" ADD CONSTRAINT "FacultyQuarters_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."GuestRooms" ADD CONSTRAINT "GuestRooms_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."MedicalFacilities" ADD CONSTRAINT "MedicalFacilities_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SportsFacility" ADD CONSTRAINT "SportsFacility_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."JournalPublication" ADD CONSTRAINT "JournalPublication_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ConferenceBook" ADD CONSTRAINT "ConferenceBook_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Patent" ADD CONSTRAINT "Patent_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ResearchProject" ADD CONSTRAINT "ResearchProject_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."ResearchGrant" ADD CONSTRAINT "ResearchGrant_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Consultancy" ADD CONSTRAINT "Consultancy_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SeedMoney" ADD CONSTRAINT "SeedMoney_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."IncubationCentre" ADD CONSTRAINT "IncubationCentre_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Ranking" ADD CONSTRAINT "Ranking_instituteId_fkey" FOREIGN KEY ("instituteId") REFERENCES "public"."Institute"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
