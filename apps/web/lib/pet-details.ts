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

type WeeklyCareAttributes = {
  species?: string | null;
  size?: string | null;
  ageGroup?: string | null;
  activityLevel?: string | null;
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

export function estimateWeeklyCareHours({
  species,
  size,
  ageGroup,
  activityLevel,
}: WeeklyCareAttributes): number | null {
  const speciesKey = species?.trim().toLowerCase();
  const sizeKey = size
    ?.trim()
    .match(/^(small|medium|large)\b/i)?.[1]
    .toLowerCase();
  const ageGroupKey = ageGroup?.trim().toLowerCase();
  const activityLevelKey = activityLevel
    ?.trim()
    .replace(/[\s_-]/g, "")
    .toLowerCase();

  const speciesBaseHours: Record<string, number> = { cat: 4, dog: 10 };
  const sizeAdditions: Record<string, number> = {
    small: 0,
    medium: 1,
    large: 2,
  };
  const ageGroupAdditions: Record<string, number> = {
    young: 2,
    adult: 0,
    senior: 1,
  };
  const activityAdditions: Record<string, number> = {
    slightlyactive: 0,
    moderatelyactive: 2,
    highlyactive: 4,
  };

  const baseHours = speciesKey ? speciesBaseHours[speciesKey] : undefined;
  // Missing details fall back to the middle value; unrecognized ones give no estimate.
  const sizeAddition = size?.trim()
    ? sizeKey
      ? sizeAdditions[sizeKey]
      : undefined
    : sizeAdditions.medium;
  const ageGroupAddition = ageGroupKey
    ? ageGroupAdditions[ageGroupKey]
    : ageGroupAdditions.adult;
  const activityAddition = activityLevelKey
    ? activityAdditions[activityLevelKey]
    : activityAdditions.moderatelyactive;

  if (
    baseHours === undefined ||
    sizeAddition === undefined ||
    ageGroupAddition === undefined ||
    activityAddition === undefined
  ) {
    return null;
  }

  return baseHours + sizeAddition + ageGroupAddition + activityAddition;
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
