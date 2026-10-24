-- A user can save a given pet once; this is what makes a double-submitted
-- "add favorite" harmless.
-- CreateIndex
CREATE UNIQUE INDEX "PetFavorite_userId_externalPetId_key" ON "PetFavorite"("userId", "externalPetId");
