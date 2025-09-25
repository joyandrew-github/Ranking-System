/*
  Warnings:

  - You are about to drop the column `percentage` on the `StudentCount` table. All the data in the column will be lost.
  - You are about to drop the column `x` on the `StudentCount` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[currentYear,createdBy]` on the table `YearConfiguration` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "public"."Institute" ADD COLUMN     "foreignLanguageLink" TEXT;

-- AlterTable
ALTER TABLE "public"."StudentCount" DROP COLUMN "percentage",
DROP COLUMN "x";

-- CreateIndex
CREATE UNIQUE INDEX "YearConfiguration_currentYear_createdBy_key" ON "public"."YearConfiguration"("currentYear", "createdBy");
