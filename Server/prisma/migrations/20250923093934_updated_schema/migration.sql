/*
  Warnings:

  - You are about to drop the `Payment` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SectionA` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SectionB` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SectionC` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SectionD` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `SectionE` table. If the table is not empty, all the data it contains will be lost.
  - You are about to drop the `Submission` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."Payment" DROP CONSTRAINT "Payment_submissionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."SectionA" DROP CONSTRAINT "SectionA_submissionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."SectionB" DROP CONSTRAINT "SectionB_submissionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."SectionC" DROP CONSTRAINT "SectionC_submissionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."SectionD" DROP CONSTRAINT "SectionD_submissionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."SectionE" DROP CONSTRAINT "SectionE_submissionId_fkey";

-- DropForeignKey
ALTER TABLE "public"."Submission" DROP CONSTRAINT "Submission_userId_fkey";

-- DropTable
DROP TABLE "public"."Payment";

-- DropTable
DROP TABLE "public"."SectionA";

-- DropTable
DROP TABLE "public"."SectionB";

-- DropTable
DROP TABLE "public"."SectionC";

-- DropTable
DROP TABLE "public"."SectionD";

-- DropTable
DROP TABLE "public"."SectionE";

-- DropTable
DROP TABLE "public"."Submission";

-- DropEnum
DROP TYPE "public"."PaymentStatus";

-- DropEnum
DROP TYPE "public"."SubmissionStatus";
