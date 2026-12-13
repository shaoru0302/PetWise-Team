import { decode } from "he";
import { getPetByExternalId } from "@project/domain";
import { MOCK_PETS } from "./mock-pets";

export type MonthlyCostRange = {
  min: number;
  max: number;
};

export type PetMonthlyCosts = {
  food?: MonthlyCostRange | null;
  basicCare?: MonthlyCostRange | null;
  routineVet?: MonthlyCostRange | null;
};

function decodeDescription(description: string | null): string | null {
  if (description === null) {
    return null;
  }

  return decode(description).replace(/\u00a0/g, " ");
}

function hasCostRange(
  range: MonthlyCostRange | null | undefined,
): range is MonthlyCostRange {
  return typeof range?.min === "number" && typeof range.max === "number";
}

export function getPetCostTotals(costs: PetMonthlyCosts | null | undefined) {
  if (
    !costs ||
    !hasCostRange(costs.food) ||
    !hasCostRange(costs.basicCare) ||
    !hasCostRange(costs.routineVet)
  ) {
    return { monthly: null, yearly: null };
  }

  const monthly = {
    min: costs.food.min + costs.basicCare.min + costs.routineVet.min,
    max: costs.food.max + costs.basicCare.max + costs.routineVet.max,
  };

  return {
    monthly,
    yearly: { min: monthly.min * 12, max: monthly.max * 12 },
  };
}

function getSizeFactor(size: string) {
  const normalizedSize = size.toLowerCase();

  if (normalizedSize.startsWith("small")) {
    return 0.8;
  }
  if (normalizedSize.startsWith("large")) {
    return 1.4;
  }

  return 1;
}

function getAgeFactor(age: string) {
  const yearsOld = Number.parseInt(age, 10);

  if (yearsOld < 2) {
    return 1.15;
  }
  if (yearsOld >= 8) {
    return 1.3;
  }

  return 1;
}

function estimateMonthlyCosts(
  species: string | null,
  size: string | null,
  age: string | null,
): PetMonthlyCosts | null {
  const normalizedSpecies = species?.trim().toLowerCase();
  if (normalizedSpecies !== "cat" && normalizedSpecies !== "dog") {
    return null;
  }

  const adjustmentFactor =
    Math.round(getSizeFactor(size ?? "") * getAgeFactor(age ?? "") * 100) / 100;
  const baseCosts: Record<
    "food" | "basicCare" | "routineVet",
    readonly [number, number]
  > =
    normalizedSpecies === "cat"
      ? { food: [20, 30], basicCare: [12, 22], routineVet: [18, 30] }
      : { food: [35, 50], basicCare: [18, 28], routineVet: [25, 40] };
  const estimateRange = ([min, max]: readonly [number, number]) => ({
    min: Math.round(min * adjustmentFactor),
    max: Math.round(max * adjustmentFactor),
  });

  return {
    food: estimateRange(baseCosts.food),
    basicCare: estimateRange(baseCosts.basicCare),
    routineVet: estimateRange(baseCosts.routineVet),
  };
}

export async function getPetDetailsByExternalId(externalPetId: string) {
  const pet = await getPetByExternalId(externalPetId);

  if (pet) {
    return {
      ...pet,
      description: decodeDescription(pet.description),
      monthlyCosts: estimateMonthlyCosts(pet.species, pet.size, pet.age),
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
    monthlyCosts: estimateMonthlyCosts(
      mockPet.species,
      mockPet.size,
      mockPet.age,
    ),
  };
}
