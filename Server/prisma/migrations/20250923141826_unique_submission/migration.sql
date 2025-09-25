/*
  Warnings:

  - A unique constraint covering the columns `[instituteId,submissionYear]` on the table `Submission` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Submission_instituteId_submissionYear_key" ON "public"."Submission"("instituteId", "submissionYear");
