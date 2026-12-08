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
