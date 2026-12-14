import { listPets } from "@project/domain";
import { MOCK_PETS } from "./mock-pets";

type BrowsePet = {
  externalPetId: string;
  name: string | null;
  species: string | null;
  breed: string | null;
  thumbnailUrl: string | null;
  age: string | null;
  size: string | null;
  score?: number | null;
};

const SIMILAR_PET_LIMIT = 3;

function getSizeCategory(size: string | null) {
  const normalizedSize = size?.trim().toLowerCase();

  if (normalizedSize?.startsWith("small")) {
    return "small";
  }
  if (normalizedSize?.startsWith("medium")) {
    return "medium";
  }
  if (normalizedSize?.startsWith("large")) {
    return "large";
  }

  return null;
}

function getAgeInYears(age: string | null) {
  const match = age?.match(/^\s*(\d+(?:\.\d+)?)/);
  if (!age || !match) {
    return null;
  }

  const value = Number(match[1]);
  return /\bmonths?\b/i.test(age) && !/\byears?\b/i.test(age)
    ? value / 12
    : value;
}

function getSimilarityScore(
  candidate: BrowsePet,
  pet: Pick<BrowsePet, "age" | "size">
) {
  const candidateSize = getSizeCategory(candidate.size);
  const petSize = getSizeCategory(pet.size);
  const candidateAge = getAgeInYears(candidate.age);
  const petAge = getAgeInYears(pet.age);

  return (
    Number(candidateSize !== null && candidateSize === petSize) +
    Number(
      candidateAge !== null &&
        petAge !== null &&
        Math.abs(candidateAge - petAge) <= 2
    )
  );
}

export async function getBrowsePets(userId: string | null): Promise<BrowsePet[]> {
  const databasePets = await listPets(userId);

  if (databasePets.length > 0) {
    return databasePets;
  }

  return MOCK_PETS.map((pet) => ({
    externalPetId: pet.externalPetId,
    name: pet.petName,
    species: pet.species,
    breed: pet.breed,
    thumbnailUrl: pet.photoUrl,
    age: pet.age,
    size: pet.size,
    score: pet.score,
  })).sort(
    (a, b) =>
      b.score - a.score ||
      (a.name ?? "").localeCompare(b.name ?? "") ||
      a.externalPetId.localeCompare(b.externalPetId)
  );
}

export async function getPetCompatibilityScore(
  userId: string | null,
  externalPetId: string,
) {
  const pets = await getBrowsePets(userId);
  return pets.find((pet) => pet.externalPetId === externalPetId)?.score ?? null;
}

export async function getSimilarPets(
  userId: string | null,
  pet: Pick<BrowsePet, "externalPetId" | "species" | "age" | "size">
): Promise<BrowsePet[]> {
  const species = pet.species?.trim().toLowerCase();
  if (!species) {
    return [];
  }

  const pets = await getBrowsePets(userId);

  return pets
    .filter(
      (candidate) =>
        candidate.externalPetId !== pet.externalPetId &&
        candidate.species?.trim().toLowerCase() === species
    )
    .map((candidate) => ({
      pet: candidate,
      similarity: getSimilarityScore(candidate, pet),
    }))
    .sort(
      (a, b) =>
        b.similarity - a.similarity ||
        (a.pet.name ?? "").localeCompare(b.pet.name ?? "") ||
        a.pet.externalPetId.localeCompare(b.pet.externalPetId)
    )
    .slice(0, SIMILAR_PET_LIMIT)
    .map(({ pet: candidate }) => candidate);
}
