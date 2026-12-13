import { describe, expect, it, vi } from "vitest";
import { computeCompatibility } from "@project/domain/src/queries/pet-compatibility";

// note: petMonthlyCost is hardcoded as 200 and petDailyHours is hardcoded as 3
describe("computeCompatibility", () => {
    const user = {
        schedule: "Flexible",
        budget: 150,
        livingSpace: "Apartment",
        activityLevel: "Moderate",
    };

    it("computes the correct compatibility score for pets with all fields", () => {
        const pet = {
            size: "Small" as const,
            activityLevel: "HighlyActive" as const,
        };

        const score = computeCompatibility(user, pet);
        expect(score).toBeCloseTo(0.675);
    });

    it("computes the correct compatibility score for pets without activity level", () => {
        const pet = {
            size: "Large" as const,
            activityLevel: null,
        };

        const score = computeCompatibility(user, pet);
        expect(score).toBeCloseTo(1.1 / 3);
    });

    it("computes the correct compatibility score for pets without size", () => {
        const pet = {
            size: null,
            activityLevel: "HighlyActive" as const,
        };

        const score = computeCompatibility(user, pet);
        expect(score).toBeCloseTo(1.7 / 3);
    });

    it("computes the correct compatibility score for pets without size or activity level", () => {
        const pet = {
            size: null,
            activityLevel: null,
        };

        const score = computeCompatibility(user, pet);
        expect(score).toBeCloseTo(0.5);
    });

    it("returns null and warns when required user data is missing", () => {
        const user2 = {
            schedule: null,
            budget: 150,
            livingSpace: "Apartment",
            activityLevel: "Moderate",
        };

        const pet = {
            size: "Small" as const,
            activityLevel: null,
        }

        const warning = vi.spyOn(console, "warn").mockImplementation(() => {});

        try {
            expect(computeCompatibility(user2, pet)).toBeNull();
            expect(warning).toHaveBeenCalledWith(
                "Cannot calculate compatibility: required user data is missing"
            );
        } finally {
            warning.mockRestore();
        }
    });
});