-- CreateEnum
CREATE TYPE "Sex" AS ENUM ('Male', 'Female');

-- AlterTable
ALTER TABLE "Pet" DROP COLUMN "petName",
DROP COLUMN "photoUrl",
ADD COLUMN     "description" TEXT,
ADD COLUMN     "name" TEXT,
ADD COLUMN     "sex" "Sex",
ADD COLUMN     "thumbnailUrl" TEXT,
ALTER COLUMN "species" DROP NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Pet_externalPetId_key" ON "Pet"("externalPetId");

