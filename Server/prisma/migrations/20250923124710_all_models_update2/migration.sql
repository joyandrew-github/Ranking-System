/*
  Warnings:

  - Changed the type of `field` on the `Institute` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "public"."Institute" DROP COLUMN "field",
ADD COLUMN     "field" "public"."InstitutionType" NOT NULL;
