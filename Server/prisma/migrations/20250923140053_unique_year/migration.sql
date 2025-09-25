/*
  Warnings:

  - A unique constraint covering the columns `[currentYear]` on the table `YearConfiguration` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "YearConfiguration_currentYear_key" ON "public"."YearConfiguration"("currentYear");
