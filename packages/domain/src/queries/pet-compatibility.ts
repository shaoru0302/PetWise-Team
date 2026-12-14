import type { Pet, User } from "../../../db/src/generated/prisma";
import { getPetCostTotals, type PetMonthlyCosts } from "./cost-estimate";

type FilteredUser = Pick<User, "id" | "schedule" | "budget" | "livingSpace" | "activityLevel">;
type FilteredPet = Pick<Pet, "species" | "breed" | "size" | "activityLevel">;

function computeScheduleScore(userSchedule: string, petDailyHours: number) {
    const scheduleConvert: Record<string, number> = {
        "Flexible": 4,
        "Mostly Home": 3,
        "Away 4-8 Hours": 2,
        "Away 8+ Hours": 1,
    };

    const userHours = scheduleConvert[userSchedule];

    if (petDailyHours <= userHours) {
        return 1;
    }
    
    let difference = petDailyHours - userHours;

    if (difference <= 1) {
        return 0.9;
    }
    
    if (difference <= 2) {
        return 0.8;
    }
    
    if (difference <= 3) {
        return 0.6;
    }
    
    if (difference <= 4) {
        return 0.3;
    }
    
    return 0;
}

function computeBudgetScore(userBudget: number, petMonthlyCost: number) {
    if (petMonthlyCost <= userBudget) {
        return 1;
    }
    
    let difference = petMonthlyCost - userBudget;

    if (difference <= 5) {
        return 0.9;
    }

    if (difference <= 10) {
        return 0.7;
    }

    if (difference <= 15) {
        return 0.5;
    }

    if (difference <= 20) {
        return 0.3;
    }

    return 0;
}

function computeSizeScore(userLivingSpace: string, petSize: string) {
    const livingSpaceConvert: Record<string, number> = {
        "Apartment": 1,
        "Condo": 2,
        "Small House": 2,
        "Large House": 3,
    };

    const petSizeConvert: Record<string, number> = {
        "Small": 1,
        "Medium": 2,
        "Large": 3,
    };

    const userLivingSize = livingSpaceConvert[userLivingSpace];
    const petSizeNumber = petSizeConvert[petSize];

    if (petSizeNumber <= userLivingSize) {
        return 1;
    }

    if (petSizeNumber == userLivingSize + 1) {
        return 0.5;
    }

    return 0.1;
}

function computeActivityScore(userActivity: string, petActivity: string) {
    const userActivityConvert: Record<string, number> = {
        "Low": 1,
        "Moderate": 2,
        "High": 3,
    };

    const petActivityConvert: Record<string, number> = {
        "SlightlyActive": 1,
        "ModeratelyActive": 2,
        "HighlyActive": 3,
    };

    const userActivityLevel = userActivityConvert[userActivity];
    const petActivityLevel = petActivityConvert[petActivity];

    if (petActivityLevel <= userActivityLevel) {
        return 1;
    }

    if (petActivityLevel == userActivityLevel + 1) {
        return 0.7;
    }

    return 0.3;
}

// calculates user compatibility with pet (0.0-1.0)
export function computeCompatibility(user: FilteredUser, pet: FilteredPet, costs: PetMonthlyCosts | null, dailyHours: number) {
  if (user.schedule == null || user.budget == null || user.livingSpace == null || user.activityLevel == null) {
    console.warn("Cannot calculate compatibility: required user data is missing");
    return null;
  }

  const { monthly } = getPetCostTotals(costs);
  if (monthly == null) return null;

  const scheduleScore = computeScheduleScore(user.schedule, dailyHours);

  const petMonthlyCost = (monthly.min + monthly.max) / 2;
  const budgetScore = computeBudgetScore(user.budget, petMonthlyCost);

  // every cat and dog will have an estimated cost
  if (pet.size) {
        const sizeScore = computeSizeScore(user.livingSpace, pet.size);

        if (pet.activityLevel) {
            const activityScore = computeActivityScore(user.activityLevel, pet.activityLevel);
            return 0.25 * scheduleScore + 0.25 * budgetScore + 0.25 * sizeScore + 0.25 * activityScore;
        }

        return 1/3 * scheduleScore + 1/3 * budgetScore + 1/3 * sizeScore;
    }

    if (pet.activityLevel) {
        const activityScore = computeActivityScore(user.activityLevel, pet.activityLevel);
        return 1/3 * scheduleScore + 1/3 * budgetScore + 1/3 * activityScore;
    }

    return 0.5 * scheduleScore + 0.5 * budgetScore;
}