import { beforeAll, describe, expect, it } from "vitest";

type PrismaClient = import("@project/db").PrismaClient;

let prisma: PrismaClient;
let estimateMonthlyCosts: typeof import("@project/domain").estimateMonthlyCosts;
let getPetCostTotals: typeof import("@project/domain").getPetCostTotals;
let getLatestWeeklyCareEstimate: typeof import("@project/domain").getLatestWeeklyCareEstimate;

beforeAll(async () => {
  process.env.PGLITE_DATA_DIR = "memory://";
  delete process.env.DATABASE_URL;

  prisma = (await import("@project/db")).prisma;
  ({
    estimateMonthlyCosts,
    getPetCostTotals,
    getLatestWeeklyCareEstimate,
  } = await import("@project/domain"));
}, 30000);

describe("estimateMonthlyCosts", () => {
  it("uses the species baseline for medium adult cats", () => {
    expect(estimateMonthlyCosts(" Cat ", "Medium", "4 years")).toEqual({
      food: { min: 20, max: 30 },
      basicCare: { min: 12, max: 22 },
      routineVet: { min: 18, max: 30 },
    });
  });

  it("applies size and age factors to dog ranges and rounds each endpoint", () => {
    expect(estimateMonthlyCosts("Dog", "Small (20 lbs)", "1 year")).toEqual({
      food: { min: 32, max: 46 },
      basicCare: { min: 17, max: 26 },
      routineVet: { min: 23, max: 37 },
    });
  });

  it("applies the large and senior factors", () => {
    expect(estimateMonthlyCosts("Dog", "Large (65 lbs)", "8 years")).toEqual({
      food: { min: 64, max: 91 },
      basicCare: { min: 33, max: 51 },
      routineVet: { min: 46, max: 73 },
    });
  });

  it("uses a neutral factor when size or age is missing", () => {
    expect(estimateMonthlyCosts("Dog", null, null)).toEqual({
      food: { min: 35, max: 50 },
      basicCare: { min: 18, max: 28 },
      routineVet: { min: 25, max: 40 },
    });
  });

  it("returns null for missing or unsupported species", () => {
    expect(estimateMonthlyCosts(null, "Medium", "4 years")).toBeNull();
    expect(estimateMonthlyCosts("Rabbit", "Small", "2 years")).toBeNull();
  });
});

describe("getPetCostTotals", () => {
  it("sums all category ranges and annualizes the monthly total", () => {
    const costs = estimateMonthlyCosts("Cat", "Medium", "4 years");

    expect(getPetCostTotals(costs)).toEqual({
      monthly: { min: 50, max: 82 },
      yearly: { min: 600, max: 984 },
    });
  });

  it("returns null totals when costs or any required category is missing", () => {
    expect(getPetCostTotals(null)).toEqual({ monthly: null, yearly: null });
    expect(
      getPetCostTotals({
        food: { min: 20, max: 30 },
        basicCare: { min: 12, max: 22 },
        routineVet: null,
      })
    ).toEqual({ monthly: null, yearly: null });
  });
});

describe("getLatestWeeklyCareEstimate", () => {
  it("returns the newest matching estimate scoped to its user, species, and breed", async () => {
    const userId = "cost-estimate-test-owner";
    await prisma.user.createMany({
      data: [
        { id: userId },
        { id: "cost-estimate-test-other-user" },
      ],
    });
    await prisma.costEstimate.createMany({
      data: [
        {
          userId,
          species: "Dog",
          breed: "Collie",
          estimated10YearCost: 15000,
          estimatedWeeklyHours: 4,
          updatedAt: new Date("2026-01-01T00:00:00.000Z"),
        },
        {
          userId,
          species: "Dog",
          breed: "Collie",
          estimated10YearCost: 17000,
          estimatedWeeklyHours: 6.5,
          updatedAt: new Date("2026-02-01T00:00:00.000Z"),
        },
        {
          userId: "cost-estimate-test-other-user",
          species: "Dog",
          breed: "Collie",
          estimated10YearCost: 50000,
          estimatedWeeklyHours: 40,
          updatedAt: new Date("2026-03-01T00:00:00.000Z"),
        },
      ],
    });

    await expect(
      getLatestWeeklyCareEstimate(userId, "Dog", "Collie")
    ).resolves.toEqual({ estimatedWeeklyHours: 6.5 });
    await expect(
      getLatestWeeklyCareEstimate(userId, "Dog", "Poodle")
    ).resolves.toBeNull();
    await expect(
      getLatestWeeklyCareEstimate(userId, "Cat", "Collie")
    ).resolves.toBeNull();
  });
});
