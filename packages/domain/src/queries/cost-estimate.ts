import { prisma } from "@project/db";

export type MonthlyCostRange = {
  min: number;
  max: number;
};

export type PetMonthlyCosts = {
  food?: MonthlyCostRange | null;
  basicCare?: MonthlyCostRange | null;
  routineVet?: MonthlyCostRange | null;
};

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

export function estimateMonthlyCosts(
  species: string | null,
  size: string | null,
  age: string | null
): PetMonthlyCosts | null {
  const normalizedSpecies = species?.trim().toLowerCase();
  if (normalizedSpecies !== "cat" && normalizedSpecies !== "dog") {
    return null;
  }

  const adjustmentFactor =
    Math.round(
      getSizeFactor(size ?? "") * getAgeFactor(age ?? "") * 100
    ) / 100;
  const baseCosts: Record<
    "food" | "basicCare" | "routineVet",
    readonly [number, number]
  > = normalizedSpecies === "cat"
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

function hasCostRange(
  range: MonthlyCostRange | null | undefined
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

export function getLatestWeeklyCareEstimate(
  userId: string,
  species: string,
  breed: string | null
) {
  return prisma.costEstimate.findFirst({
    where: { userId, species, breed },
    orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }, { id: "asc" }],
    select: { estimatedWeeklyHours: true },
  });
}
