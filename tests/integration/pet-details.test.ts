import { beforeAll, describe, expect, it } from "vitest";
import { getDescriptionPreview } from "../../apps/web/lib/pet-description";

type PrismaClient = import("@project/db").PrismaClient;
let prisma: PrismaClient;
let getPetByExternalId: typeof import("@project/domain").getPetByExternalId;
let getFavoriteIdForPet: typeof import("@project/domain").getFavoriteIdForPet;
let getLatestWeeklyCareEstimate: typeof import("@project/domain").getLatestWeeklyCareEstimate;
let getPetDetailsByExternalId: typeof import("../../apps/web/lib/pet-details").getPetDetailsByExternalId;
let getPetCostTotals: typeof import("../../apps/web/lib/pet-details").getPetCostTotals;
let estimateWeeklyCareHours: typeof import("../../apps/web/lib/pet-details").estimateWeeklyCareHours;
let getPetDetails: typeof import("../../apps/web/app/api/petdetails/[petId]/route").GET;

beforeAll(async () => {
  process.env.PGLITE_DATA_DIR = "memory://";
  delete process.env.DATABASE_URL;

  prisma = (await import("@project/db")).prisma;
  const domain = await import("@project/domain");
  getPetByExternalId = domain.getPetByExternalId;
  getFavoriteIdForPet = domain.getFavoriteIdForPet;
  getLatestWeeklyCareEstimate = domain.getLatestWeeklyCareEstimate;
  getPetDetailsByExternalId = (
    await import("../../apps/web/lib/pet-details")
  ).getPetDetailsByExternalId;
  getPetCostTotals = (
    await import("../../apps/web/lib/pet-details")
  ).getPetCostTotals;
  estimateWeeklyCareHours = (
    await import("../../apps/web/lib/pet-details")
  ).estimateWeeklyCareHours;
  getPetDetails = (
    await import("../../apps/web/app/api/petdetails/[petId]/route")
  ).GET;
}, 30000);

describe("pet detail queries", () => {
  it("loads a pet by its external ID", async () => {
    const externalPetId = "pet-detail-query";
    await prisma.pet.create({
      data: {
        externalPetId,
        name: "Buddy",
        species: "Dog",
        breed: "Golden Retriever Mix",
        description: "Friendly and energetic.",
        thumbnailUrl: "https://example.com/buddy.jpg",
      },
    });

    await expect(getPetByExternalId(externalPetId)).resolves.toMatchObject({
      externalPetId,
      name: "Buddy",
      species: "Dog",
      description: "Friendly and energetic.",
    });
  });

  describe("PetDescription", () => {
    it("uses a disclosure for long descriptions and plain text for short ones", () => {
      const longDescription = `${"A detailed sentence about this pet. ".repeat(15)}Tail marker.`;
      const preview = getDescriptionPreview(longDescription);

      expect(preview?.preview.length).toBeLessThan(longDescription.length);
      expect(preview?.remainder).toContain("Tail marker.");
      expect(
        getDescriptionPreview("A short description.")
      ).toBeNull();
    });
  });

  it("returns null for an unknown external pet ID", async () => {
    await expect(
      getPetDetailsByExternalId("pet-detail-does-not-exist")
    ).resolves.toBeNull();
  });

  it("decodes named and numeric HTML entities in descriptions", async () => {
    const externalPetId = "pet-detail-encoded-description";
    await prisma.pet.create({
      data: {
        externalPetId,
        name: "Milo",
        description: "Milo &amp; Luna&#39;s paws&nbsp;&#x1F43E;",
      },
    });

    await expect(
      getPetDetailsByExternalId(externalPetId)
    ).resolves.toMatchObject({
      description: "Milo & Luna's paws \u{1F43E}",
    });
  });

  it("loads a sandbox pet from the shared mock list", async () => {
    await expect(getPetDetailsByExternalId("sandbox-buddy")).resolves.toMatchObject({
      externalPetId: "sandbox-buddy",
      name: "Buddy",
      species: "Dog",
      breed: "Golden Retriever Mix",
      age: "2 years",
      size: "Medium (40 lbs)",
      description:
        "Buddy is a friendly, energetic dog who loves people and outdoor adventures.",
      monthlyCosts: {
        food: { min: 35, max: 50 },
        basicCare: { min: 18, max: 28 },
        routineVet: { min: 25, max: 40 },
      },
      estimatedWeeklyCareHours: 15,
    });

    expect(
      getPetCostTotals({
        food: { min: 35, max: 50 },
        basicCare: { min: 18, max: 28 },
        routineVet: { min: 25, max: 40 },
      })
    ).toEqual({
      monthly: { min: 78, max: 118 },
      yearly: { min: 936, max: 1416 },
    });
  });

  it("estimates more for larger and older pets than small young pets", async () => {
    const buddy = await getPetDetailsByExternalId("sandbox-buddy");
    const max = await getPetDetailsByExternalId("sandbox-max");

    expect(max?.monthlyCosts?.food?.min).toBeGreaterThan(
      buddy?.monthlyCosts?.food?.min ?? 0
    );
    expect(max?.monthlyCosts?.basicCare?.min).toBeGreaterThan(
      buddy?.monthlyCosts?.basicCare?.min ?? 0
    );
    expect(max?.monthlyCosts?.routineVet?.min).toBeGreaterThan(
      buddy?.monthlyCosts?.routineVet?.min ?? 0
    );

    await expect(
      getPetDetailsByExternalId("sandbox-luna")
    ).resolves.toMatchObject({
      monthlyCosts: {
        food: { min: 18, max: 28 },
        basicCare: { min: 11, max: 20 },
        routineVet: { min: 17, max: 28 },
      },
    });
  });

  it("shows database age and size and estimates costs from pet attributes", async () => {
    const externalPetId = "pet-detail-costs-from-attributes";
    await prisma.pet.create({
      data: {
        externalPetId,
        name: "Large Senior Dog",
        species: "Dog",
        age: "8 Years",
        size: "Large",
      },
    });

    await expect(
      getPetDetailsByExternalId(externalPetId)
    ).resolves.toMatchObject({
      age: "8 Years",
      size: "Large",
      monthlyCosts: {
        food: { min: 64, max: 91 },
        basicCare: { min: 33, max: 51 },
        routineVet: { min: 46, max: 73 },
      },
    });
  });

  it("does not estimate costs when a database pet has no recognized species", async () => {
    await prisma.pet.create({
      data: { externalPetId: "pet-detail-no-costs", name: "No Costs" },
    });

    await expect(
      getPetDetailsByExternalId("pet-detail-no-costs")
    ).resolves.toMatchObject({
      age: null,
      size: null,
      monthlyCosts: null,
      estimatedWeeklyCareHours: null,
    });
  });

  it("estimates rough weekly care time from all required pet schema fields", () => {
    expect(
      estimateWeeklyCareHours({
        species: "Dog",
        size: "Medium",
        ageGroup: "Adult",
        activityLevel: "ModeratelyActive",
      })
    ).toBe(13);

    expect(
      estimateWeeklyCareHours({
        species: "Cat",
        size: "Small (10 lbs)",
        ageGroup: "Young",
        activityLevel: "SlightlyActive",
      })
    ).toBe(6);
  });

  it("assumes medium, adult, and moderately active when those details are missing", () => {
    expect(
      estimateWeeklyCareHours({
        species: "Dog",
        size: "Small",
        ageGroup: "Young",
        activityLevel: null,
      })
    ).toBe(14);

    expect(
      estimateWeeklyCareHours({
        species: "Cat",
        size: null,
        ageGroup: null,
        activityLevel: null,
      })
    ).toBe(7);
  });

  it("does not estimate weekly care time for unsupported species or values", () => {
    expect(
      estimateWeeklyCareHours({
        species: "Rabbit",
        size: "Medium",
        ageGroup: "Adult",
        activityLevel: "ModeratelyActive",
      })
    ).toBeNull();

    expect(
      estimateWeeklyCareHours({
        species: "Dog",
        size: "Medium",
        ageGroup: "Adult",
        activityLevel: "Hyper",
      })
    ).toBeNull();
  });

  it("returns only the current user's favorite ID for the pet", async () => {
    const externalPetId = "pet-detail-favorite";
    await prisma.user.createMany({
      data: [
        { id: "pet-detail-owner", email: "pet-detail-owner@example.com" },
        { id: "pet-detail-other", email: "pet-detail-other@example.com" },
      ],
    });

    await prisma.petFavorite.create({
      data: {
        userId: "pet-detail-owner",
        externalPetId,
        petName: "Buddy",
        species: "Dog",
      },
    });

    const favorite = await getFavoriteIdForPet("pet-detail-owner", externalPetId);

    expect(favorite).not.toBeNull();
    expect(
      await getFavoriteIdForPet("pet-detail-other", externalPetId)
    ).toBeNull();
  });

  it("loads the latest weekly care estimate scoped to user, species, and breed", async () => {
    const userId = "pet-detail-care-estimate-owner";
    await prisma.user.createMany({
      data: [
        { id: userId, email: "pet-detail-care-estimate-owner@example.com" },
        {
          id: "pet-detail-care-estimate-other",
          email: "pet-detail-care-estimate-other@example.com",
        },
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
          userId: "pet-detail-care-estimate-other",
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
  });

  it("returns pet details from GET /api/petdetails/:petId", async () => {
    const externalPetId = "pet-detail-api";
    await prisma.pet.create({
      data: { externalPetId, name: "API Buddy", species: "Dog" },
    });

    const response = await getPetDetails(
      new Request(`http://localhost/api/petdetails/${externalPetId}`),
      { params: Promise.resolve({ petId: externalPetId }) }
    );

    expect(response.status).toBe(200);
    expect((await response.json()).pet).toMatchObject({
      externalPetId,
      name: "API Buddy",
    });
  });

  it("returns 404 for an unknown pet detail API ID", async () => {
    const response = await getPetDetails(
      new Request("http://localhost/api/petdetails/missing"),
      { params: Promise.resolve({ petId: "pet-detail-api-missing" }) }
    );

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      error: { code: "NOT_FOUND", message: "Pet not found" },
    });
  });

  it("returns sandbox pet data for a mock pet ID", async () => {
    const response = await getPetDetails(
      new Request("http://localhost/api/petdetails/sandbox-luna"),
      { params: Promise.resolve({ petId: "sandbox-luna" }) }
    );

    expect(response.status).toBe(200);
    expect((await response.json()).pet).toMatchObject({
      externalPetId: "sandbox-luna",
      name: "Luna",
      species: "Cat",
      monthlyCosts: {
        food: { min: 18, max: 28 },
        basicCare: { min: 11, max: 20 },
        routineVet: { min: 17, max: 28 },
      },
    });
  });
});
