ALTER TABLE "User"
    ADD COLUMN "schedule" TEXT,
    ADD COLUMN "budget" DOUBLE PRECISION,
    ADD COLUMN "livingSpace" TEXT,
    ADD COLUMN "activityLevel" TEXT,
    ADD COLUMN "readinessScore" DOUBLE PRECISION;

UPDATE "User" AS u
SET
    "schedule" = profile."schedule",
    "budget" = profile."budget",
    "livingSpace" = profile."livingSpace",
    "activityLevel" = profile."activityLevel",
    "readinessScore" = profile."readinessScore"
FROM "UserProfile" AS profile
WHERE profile."userId" = u."id";

DROP TABLE "UserProfile";

CREATE TABLE "Pet" (
    "id" TEXT NOT NULL,
    "externalPetId" TEXT NOT NULL,
    "petName" TEXT NOT NULL,
    "species" TEXT NOT NULL,
    "breed" TEXT,
    "photoUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Pet_pkey" PRIMARY KEY ("id")
);

