import { beforeAll, describe, expect, it } from "vitest";

type PrismaClient = import("@project/db").PrismaClient;
let prisma: PrismaClient;
let listPets: typeof import("@project/domain").listPets;

beforeAll(async () => {
  process.env.PGLITE_DATA_DIR = "memory://";
  delete process.env.DATABASE_URL;

  prisma = (await import("@project/db")).prisma;
  ({ listPets } = await import("@project/domain"));
}, 30000);

describe("listPets", () => {
  it("returns every pet with the fields needed by browse cards", async () => {
    await prisma.pet.createMany({
      data: [
        {
          externalPetId: "browse-z",
          name: "Zoe",
          species: "Cat",
          breed: "Tabby",
          thumbnailUrl: "https://example.com/zoe.jpg",
        },
        {
          externalPetId: "browse-a",
          name: "Alfie",
          species: "Dog",
          breed: "Terrier",
          thumbnailUrl: null,
        },
      ],
    });

    const pets = await listPets();

    expect(pets.map((pet) => pet.externalPetId)).toEqual([
      "browse-a",
      "browse-z",
    ]);
    expect(pets[1]).toMatchObject({
      name: "Zoe",
      species: "Cat",
      breed: "Tabby",
      thumbnailUrl: "https://example.com/zoe.jpg",
    });
  });
});
