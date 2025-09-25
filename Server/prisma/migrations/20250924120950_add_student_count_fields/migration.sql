/*
  Warnings:

  - Added the required column `x` to the `StudentCount` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "public"."StudentCount" ADD COLUMN     "percentage" DOUBLE PRECISION,
ADD COLUMN     "x" INTEGER NOT NULL;
