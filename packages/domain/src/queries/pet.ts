import { prisma } from "@project/db";
import { getUserProfile } from "./profile";
import { calculateCompatibilityScore } from "./petUserCompatibility";

export async function listPets(userId: string | null) {
  const user = userId ? await getUserProfile(userId) : null;

  // if user is not logged in, omit compatibility score
  if (!user) {
    return prisma.pet.findMany({
    orderBy: [{ name: "asc" }, { externalPetId: "asc" }],
    select: {
      externalPetId: true,
      name: true,
      species: true,
      breed: true,
      thumbnailUrl: true,
      age: true,
      size: true,
    },
  });
  }

  const pets = await prisma.pet.findMany()

  const scoredPets = pets.map((pet) => ({
    pet: {
      externalPetId: pet.externalPetId,
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      thumbnailUrl: pet.thumbnailUrl,
      age: pet.age,
      size: pet.size,
    },
    score: calculateCompatibilityScore(user, pet),
  }));

  return scoredPets
    .sort(
      (a, b) =>
        // sort by compatibility first, then name, then 
        b.score - a.score ||
        (a.pet.name ?? "").localeCompare(b.pet.name ?? "") ||
        a.pet.externalPetId.localeCompare(b.pet.externalPetId)
    )
    .map(({ pet, score }) => ({ ...pet, score }));
}

export function getPetByExternalId(externalPetId: string) {
  return prisma.pet.findUnique({
    where: { externalPetId },
  });
}

export function getFavoriteIdForPet(userId: string, externalPetId: string) {
  return prisma.petFavorite.findUnique({
    where: {
      userId_externalPetId: { userId, externalPetId },
    },
    select: { id: true },
  });
}
