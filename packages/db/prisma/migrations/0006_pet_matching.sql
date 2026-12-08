-- CreateEnum
CREATE TYPE "AgeGroup" AS ENUM ('Young', 'Adult', 'Senior');

-- CreateEnum
CREATE TYPE "Size" AS ENUM ('Small', 'Medium', 'Large');

-- CreateEnum
CREATE TYPE "ActivityLevel" AS ENUM ('SlightlyActive', 'ModeratelyActive', 'HighlyActive');

-- AlterTable
ALTER TABLE "User" DROP COLUMN "readinessScore";

-- AlterTable
ALTER TABLE "Pet" ADD COLUMN     "activityLevel" "ActivityLevel",
ADD COLUMN     "age" TEXT,
ADD COLUMN     "ageGroup" "AgeGroup",
ADD COLUMN     "photos" TEXT[],
ADD COLUMN     "size" "Size";

