-- CreateTable
CREATE TABLE "User" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "UserProfile" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "schedule" TEXT,
    "budget" DECIMAL(10,2),
    "livingSpace" TEXT,
    "activityLevel" TEXT,
    "readinessScore" INTEGER,

    CONSTRAINT "UserProfile_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "PetFavorite" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "externalPetId" TEXT NOT NULL,
    "petName" TEXT,
    "species" TEXT,
    "breed" TEXT,
    "photoUrl" TEXT,

    CONSTRAINT "PetFavorite_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "CostEstimate" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "species" TEXT,
    "breed" TEXT,
    "estimated10YearCost" DECIMAL(12,2),
    "estimatedWeeklyHours" DECIMAL(5,2),

    CONSTRAINT "CostEstimate_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "UserProfile_userId_key" ON "UserProfile"("userId");

-- CreateIndex
CREATE INDEX "PetFavorite_userId_idx" ON "PetFavorite"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "PetFavorite_userId_externalPetId_key" ON "PetFavorite"("userId", "externalPetId");

-- CreateIndex
CREATE INDEX "CostEstimate_userId_idx" ON "CostEstimate"("userId");

-- AddForeignKey
ALTER TABLE "UserProfile" ADD CONSTRAINT "UserProfile_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "PetFavorite" ADD CONSTRAINT "PetFavorite_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "CostEstimate" ADD CONSTRAINT "CostEstimate_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
