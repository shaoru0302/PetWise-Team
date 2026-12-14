import { decode } from "he";
import { getPetByExternalId, estimateMonthlyCosts } from "@project/domain";
import { MOCK_PETS } from "./mock-pets";

function decodeDescription(description: string | null): string | null {
  if (description === null) {
    return null;
  }

  return decode(description).replace(/\u00a0/g, " ");
}

export async function getPetDetailsByExternalId(externalPetId: string) {
  const pet = await getPetByExternalId(externalPetId);

  if (pet) {
    return {
      ...pet,
      description: decodeDescription(pet.description),
      monthlyCosts: estimateMonthlyCosts(pet.species, pet.size, pet.age),
      estimatedWeeklyCareHours: estimateWeeklyCareHours(pet),
    };
  }

  const mockPet = MOCK_PETS.find(
    (candidate) => candidate.externalPetId === externalPetId,
  );

  if (!mockPet) {
    return null;
  }

  return {
    externalPetId: mockPet.externalPetId,
    name: mockPet.petName,
    species: mockPet.species,
    breed: mockPet.breed,
    description: decodeDescription(mockPet.description),
    sex: null,
    thumbnailUrl: mockPet.photoUrl,
    photos: mockPet.photoUrl ? [mockPet.photoUrl] : [],
    age: mockPet.age,
    size: mockPet.size,
    ageGroup: mockPet.ageGroup,
    activityLevel: mockPet.activityLevel,
    monthlyCosts: estimateMonthlyCosts(
      mockPet.species,
      mockPet.size,
      mockPet.age,
    ),
    estimatedWeeklyCareHours: estimateWeeklyCareHours(mockPet),
  };
}
