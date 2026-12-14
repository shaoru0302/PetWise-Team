import { prisma } from "@project/db";
import { getUserProfile } from "./profile";
import { estimateMonthlyCosts, getLatestWeeklyCareEstimate } from "./cost-estimate";
import { computeCompatibility } from "./pet-compatibility";

export async function listPets(userId: string | null) {
  const user = userId ? await getUserProfile(userId) : null;

  const findUnscoredPets = () =>
    prisma.pet.findMany({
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

  // if user is logged out, omit compatibility scores
  if (user == null) {
    return findUnscoredPets();
  }

  const pets = await prisma.pet.findMany();
  const scoredPets = [];

  for (const pet of pets) {
    const costs = estimateMonthlyCosts(pet.species, pet.size, pet.age);
    
    const weeklyCare = pet.species ? await getLatestWeeklyCareEstimate(user.id, pet.species, pet.breed) : null;
    const dailyHours = weeklyCare ? weeklyCare.estimatedWeeklyHours / 7 : 1;

    const score = computeCompatibility(user, pet, costs, dailyHours);

    // if user profile is incomplete, omit compatibility scores
    if (score === null) {
      return findUnscoredPets();
    }

    scoredPets.push({ pet, score });
  }

  return scoredPets
    .sort(
      (a, b) =>
        // sort by compatibility first, then name, then pet id
        b.score - a.score ||
        (a.pet.name ?? "").localeCompare(b.pet.name ?? "") ||
        a.pet.externalPetId.localeCompare(b.pet.externalPetId)
    )
    .map(({ pet, score }) => ({
      externalPetId: pet.externalPetId,
      name: pet.name,
      species: pet.species,
      breed: pet.breed,
      thumbnailUrl: pet.thumbnailUrl,
      age: pet.age,
      size: pet.size,
      score,
    }));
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
