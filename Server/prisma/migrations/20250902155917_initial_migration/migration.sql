-- CreateEnum
CREATE TYPE "public"."Role" AS ENUM ('ADMIN', 'USER');

-- CreateEnum
CREATE TYPE "public"."InstitutionType" AS ENUM ('ENGINEERING', 'ARTS_SCIENCE');

-- CreateEnum
CREATE TYPE "public"."SubmissionStatus" AS ENUM ('DRAFT', 'PENDING_PAYMENT', 'PENDING_REVIEW', 'APPROVED', 'REJECTED');

-- CreateEnum
CREATE TYPE "public"."PaymentStatus" AS ENUM ('PENDING', 'SUCCESS', 'FAILED');

-- CreateTable
CREATE TABLE "public"."User" (
    "id" UUID NOT NULL,
    "username" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "role" "public"."Role" NOT NULL DEFAULT 'USER',
    "institutionType" "public"."InstitutionType",
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Submission" (
    "id" UUID NOT NULL,
    "userId" UUID NOT NULL,
    "year" TEXT NOT NULL,
    "submittedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "status" "public"."SubmissionStatus" NOT NULL DEFAULT 'DRAFT',

    CONSTRAINT "Submission_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Payment" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "paymentStatus" "public"."PaymentStatus" NOT NULL DEFAULT 'PENDING',
    "transactionId" TEXT,
    "paymentGateway" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Payment_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SectionA" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "nameOfInstitution" TEXT NOT NULL,
    "yearOfEstablishment" INTEGER NOT NULL,
    "address" TEXT NOT NULL,
    "pinCode" TEXT NOT NULL,
    "state" TEXT NOT NULL,
    "instituteWebsite" TEXT NOT NULL,
    "headOfInstitution" TEXT NOT NULL,
    "instituteType" TEXT NOT NULL,
    "instituteCategory" TEXT NOT NULL,
    "affiliatedUniversity" TEXT,
    "aicteApproval" TEXT,
    "nbaAccredited" TEXT,
    "naacAccredited" TEXT,
    "otherAccreditations" TEXT,
    "applicantName" TEXT NOT NULL,
    "applicantDesignation" TEXT NOT NULL,
    "applicantContact" TEXT NOT NULL,
    "applicantEmail" TEXT NOT NULL,
    "driveLink" TEXT,
    "additionalFields" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SectionA_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SectionB" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "genderInfo" JSONB NOT NULL,
    "diversityInfo" JSONB,
    "examScores" JSONB[],
    "avgTuitionFees" DOUBLE PRECISION NOT NULL,
    "otherFees" DOUBLE PRECISION NOT NULL,
    "hostelFees" DOUBLE PRECISION NOT NULL,
    "totalExpensesSalary" DOUBLE PRECISION NOT NULL,
    "totalExpensesLabs" DOUBLE PRECISION NOT NULL,
    "perStudentExpenditure" DOUBLE PRECISION NOT NULL,
    "driveLink" TEXT,
    "additionalFields" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SectionB_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SectionC" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "specializationDetails" JSONB[],
    "facultyDetails" JSONB[],
    "totalFacultyV" DOUBLE PRECISION,
    "phdDetails" JSONB NOT NULL,
    "avgTeachingExperience" DOUBLE PRECISION NOT NULL,
    "creditsEarned" INTEGER NOT NULL,
    "contactHours" INTEGER NOT NULL,
    "facultyBelowThreshold" INTEGER NOT NULL,
    "placementHigherEdEntrepreneur" JSONB[],
    "placementPercentages" JSONB[],
    "placementSalaryDetails" JSONB NOT NULL,
    "studentContacts" JSONB[],
    "activeMous" JSONB NOT NULL,
    "implementingNEP" BOOLEAN NOT NULL,
    "implementingMEME" BOOLEAN NOT NULL,
    "interCollegeCompetitions" INTEGER NOT NULL,
    "intraCollegeCompetitions" INTEGER NOT NULL,
    "clubsSocieties" INTEGER NOT NULL,
    "mentorMenteeRatio" TEXT,
    "studentCounsellor" BOOLEAN NOT NULL,
    "programsConducted" TEXT,
    "mouForeignUniversities" BOOLEAN NOT NULL,
    "foreignUniversities" JSONB[],
    "foreignLanguageTraining" BOOLEAN NOT NULL,
    "foreignLanguageLink" TEXT,
    "driveLink" TEXT,
    "additionalFields" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SectionC_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SectionD" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "campusArea" DOUBLE PRECISION NOT NULL,
    "builtUpArea" DOUBLE PRECISION NOT NULL,
    "numClassrooms" INTEGER NOT NULL,
    "numLaboratories" INTEGER NOT NULL,
    "numFacultyCabins" INTEGER NOT NULL,
    "numConferenceHalls" INTEGER NOT NULL,
    "numAuditoriums" INTEGER NOT NULL,
    "studentComputerRatio" TEXT NOT NULL,
    "stpPlant" TEXT,
    "mouWasteDisposal" BOOLEAN NOT NULL,
    "hasNSS" BOOLEAN NOT NULL,
    "hasNCC" BOOLEAN NOT NULL,
    "cellsCommittees" TEXT,
    "hasATM" BOOLEAN NOT NULL,
    "hasWifi" TEXT,
    "hasIQAC" TEXT,
    "centralLibraryArea" DOUBLE PRECISION NOT NULL,
    "numVolumes" INTEGER NOT NULL,
    "booksAddedLastThreeYears" INTEGER NOT NULL,
    "numJournalsPrinted" INTEGER NOT NULL,
    "numJournalsOnline" INTEGER NOT NULL,
    "avgFacultyVisitsPerMonth" INTEGER NOT NULL,
    "avgStudentVisitsPerMonth" INTEGER NOT NULL,
    "digitalLibrary" BOOLEAN NOT NULL,
    "deptLibraries" JSONB[],
    "hostels" JSONB NOT NULL,
    "facultyQuarters" JSONB[],
    "guestCommonRooms" JSONB NOT NULL,
    "medicalFacilities" JSONB NOT NULL,
    "solarPowerInitiatives" TEXT,
    "sustainableDevInitiatives" TEXT,
    "sportsFacilities" JSONB[],
    "driveLink" TEXT,
    "additionalFields" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SectionD_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."SectionE" (
    "id" UUID NOT NULL,
    "submissionId" UUID NOT NULL,
    "journalPublications" JSONB NOT NULL,
    "conferenceBookChapters" JSONB NOT NULL,
    "patents" JSONB NOT NULL,
    "researchProjectsGov" JSONB NOT NULL,
    "researchGrantsGov" JSONB NOT NULL,
    "consultancy" JSONB NOT NULL,
    "seedMoney" JSONB NOT NULL,
    "incubationCentres" JSONB NOT NULL,
    "driveLink" TEXT,
    "additionalFields" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SectionE_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "public"."User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Payment_submissionId_key" ON "public"."Payment"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "SectionA_submissionId_key" ON "public"."SectionA"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "SectionB_submissionId_key" ON "public"."SectionB"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "SectionC_submissionId_key" ON "public"."SectionC"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "SectionD_submissionId_key" ON "public"."SectionD"("submissionId");

-- CreateIndex
CREATE UNIQUE INDEX "SectionE_submissionId_key" ON "public"."SectionE"("submissionId");

-- AddForeignKey
ALTER TABLE "public"."Submission" ADD CONSTRAINT "Submission_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."Payment" ADD CONSTRAINT "Payment_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "public"."Submission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SectionA" ADD CONSTRAINT "SectionA_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "public"."Submission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SectionB" ADD CONSTRAINT "SectionB_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "public"."Submission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SectionC" ADD CONSTRAINT "SectionC_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "public"."Submission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SectionD" ADD CONSTRAINT "SectionD_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "public"."Submission"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."SectionE" ADD CONSTRAINT "SectionE_submissionId_fkey" FOREIGN KEY ("submissionId") REFERENCES "public"."Submission"("id") ON DELETE CASCADE ON UPDATE CASCADE;
