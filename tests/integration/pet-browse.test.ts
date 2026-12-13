import { beforeAll, describe, expect, it } from "vitest";

type PrismaClient = import("@project/db").PrismaClient;
let prisma: PrismaClient;
let listPets: typeof import("@project/domain").listPets;
let getBrowsePets: typeof import("../../apps/web/lib/browse-pets").getBrowsePets;
let getSimilarPets: typeof import("../../apps/web/lib/browse-pets").getSimilarPets;

beforeAll(async () => {
  process.env.PGLITE_DATA_DIR = "memory://";
  delete process.env.DATABASE_URL;

  prisma = (await import("@project/db")).prisma;
  ({ listPets } = await import("@project/domain"));
  ({ getBrowsePets, getSimilarPets } = await import(
    "../../apps/web/lib/browse-pets"
  ));

  await prisma.pet.deleteMany();
  await prisma.pet.createMany({
    data: [
      {
        externalPetId: "browse-z",
        name: "Zoe",
        species: "Cat",
        breed: "Tabby",
        thumbnailUrl: "https://example.com/zoe.jpg",
        age: "2 years",
        size: "Medium",
      },
      {
        externalPetId: "browse-a",
        name: "Alfie",
        species: "Dog",
        breed: "Terrier",
        thumbnailUrl: null,
        age: "6 years",
        size: "Small",
      },
      {
        externalPetId: "second-browse-z",
        name: "Zoe",
        species: "Cat",
        breed: "Tabby",
        thumbnailUrl: "https://example.com/zoe.jpg",
        age: "2 years",
        size: "Medium",
      },
    ],
  });
}, 30000);

describe("listPets", () => {
  it("returns pets sorted by name and id with the fields needed by pet cards", async () => {
    const pets = await listPets(null);

    expect(pets.map((pet) => pet.externalPetId)).toEqual([
      "browse-a",
      "browse-z",
      "second-browse-z",
    ]);

    expect(pets[1]).toEqual({
      externalPetId: "browse-z",
      name: "Zoe",
      species: "Cat",
      breed: "Tabby",
      thumbnailUrl: "https://example.com/zoe.jpg",
      age: "2 years",
      size: "Medium",
    });
  });

  it("returns unscored pets for users with incomplete profiles", async () => {
    const userId = "browse-incomplete-user";

    await prisma.user.create({
      data: {
        id: userId,
        schedule: "Away 8+ Hours",
      },
    });

    const pets = await listPets(userId);

    expect(pets.map((pet) => pet.externalPetId)).toEqual([
      "browse-a",
      "browse-z",
      "second-browse-z",
    ]);
    expect(pets.every((pet) => !("score" in pet))).toBe(true);
  });

  it("returns pets sorted by compatibility for signed in users", async () => {
    const userId = "browse-user";

    await prisma.user.create({
      data: {
        id: userId,
        schedule: "Away 8+ Hours",
        budget: 300,
        livingSpace: "Apartment",
        activityLevel: "Moderate",
      },
    });

    const pets = await listPets(userId);

    const getScore = (pet: (typeof pets)[number]) => {
      if (!("score" in pet) || typeof pet.score !== "number" || pet.score < 0 || pet.score > 1) {
        throw new Error("Invalid compatibility score");
      }
      return pet.score;
    };

    expect(getScore(pets[0])).toBeGreaterThanOrEqual(getScore(pets[1]));
    expect(getScore(pets[1])).toBeGreaterThanOrEqual(getScore(pets[2]));
  });

  it("lists pets without a size unscored after scored pets instead of failing", async () => {
    await prisma.pet.create({
      data: { externalPetId: "browse-no-size", name: "Aaron", species: "Dog" },
    });

    try {
      const pets = await listPets("browse-user");

      expect(pets).toHaveLength(4);
      expect(pets[3]).toMatchObject({ externalPetId: "browse-no-size", score: null });
    } finally {
      await prisma.pet.delete({ where: { externalPetId: "browse-no-size" } });
    }
  });
});

describe("getBrowsePets", () => {
  it("uses the mock pet data when listPets() database has no pets", async () => {
    await prisma.pet.deleteMany();

    const pets = await getBrowsePets("");

    expect(pets).toHaveLength(6);
    expect(pets[0]).toEqual({
      externalPetId: "sandbox-bella",
      name: "Bella",
      species: "Dog",
      breed: "Beagle Mix",
      thumbnailUrl: null,
      age: "2 years",
      size: "Medium (25 lbs)",
      score: 0.94,
    });
  });

  describe("getSimilarPets", () => {
    it("excludes the current pet and ranks same-species pets by size and age", async () => {
      await prisma.pet.deleteMany();
      await prisma.pet.createMany({
        data: [
          {
            externalPetId: "similar-current",
            name: "Current",
            species: "Cat",
            age: "2 years",
            size: "Medium",
          },
          {
            externalPetId: "similar-both",
            name: "Both",
            species: "Cat",
            age: "3 years",
            size: "Medium",
          },
          {
            externalPetId: "similar-size",
            name: "Size",
            species: "Cat",
            age: "10 years",
            size: "Medium",
          },
          {
            externalPetId: "similar-age",
            name: "Age",
            species: "Cat",
            age: "3 years",
            size: "Large",
          },
          {
            externalPetId: "similar-neither",
            name: "Neither",
            species: "Cat",
            age: "10 years",
            size: "Small",
          },
          {
            externalPetId: "similar-dog",
            name: "Dog",
            species: "Dog",
            age: "2 years",
            size: "Medium",
          },
        ],
      });

      await expect(
        getSimilarPets(null, {
          externalPetId: "similar-current",
          species: "Cat",
          age: "2 years",
          size: "Medium",
        })
      ).resolves.toMatchObject([
        { externalPetId: "similar-both" },
        { externalPetId: "similar-age" },
        { externalPetId: "similar-size" },
      ]);
    });
  });
});
