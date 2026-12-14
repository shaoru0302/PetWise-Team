import { describe, expect, it, vi } from "vitest";
import { computeCompatibility } from "@project/domain";

describe("computeCompatibility", () => {
    const user = {
        id: "test-user",
        schedule: "Flexible",
        budget: 150,
        livingSpace: "Apartment",
        activityLevel: "Moderate",
    };

    const pet = {
        species: "Cat",
        breed: "Tabby",
        size: "Small" as const,
        activityLevel: "HighlyActive" as const,
    };

    const costs = {
        food: { min: 30, max: 35 },
        basicCare: { min: 20, max: 25 },
        routineVet: { min: 30, max: 40 },
    };

    it("computes the correct compatibility score for pets with all fields", () => {
        const score = computeCompatibility(user, pet, costs, 3);
        expect(score).toBeCloseTo(0.925);
    });

    it("uses the midpoint of the monthly cost range for the budget score", () => {
        const user2 = {
            ...user,
            budget: 100,
        };

        const costs2 = {
            food: { min: 30, max: 45 },
            basicCare: { min: 30, max: 35 },
            routineVet: { min: 30, max: 40 },
        };

        expect(computeCompatibility(user2, pet, costs2, 3)).toBeCloseTo(0.9);
    });

    it("computes the correct compatibility score for pets without activity level", () => {
        const largePet = {
            ...pet,
            size: "Large" as const,
            activityLevel: null,
        };

        const score = computeCompatibility(user, largePet, costs, 3);
        expect(score).toBeCloseTo(0.7);
    });

    it("computes the correct compatibility score for pets without size", () => {
        const noSizePet = {
            ...pet,
            size: null,
        };

        const score = computeCompatibility(user, noSizePet, costs, 3);
        expect(score).toBeCloseTo(0.9);
    });

    it("computes the correct compatibility score for pets without size or activity level", () => {
        const noSizeActivityPet = {
            ...pet,
            size: null,
            activityLevel: null,
        };

        const score = computeCompatibility(user, noSizeActivityPet, costs, 3);
        expect(score).toBeCloseTo(1);
    });

    it("returns null and warns when required user data is missing", () => {
        const user3 = {
            id: "incomplete-user",
            schedule: null,
            budget: 150,
            livingSpace: "Apartment",
            activityLevel: "Moderate",
        };

        const warning = vi.spyOn(console, "warn").mockImplementation(() => {});

        try {
            expect(computeCompatibility(user3, pet, costs, 3)).toBeNull();
            expect(warning).toHaveBeenCalledWith("Cannot calculate compatibility: required user data is missing");
        } finally {
            warning.mockRestore();
        }
    });
});