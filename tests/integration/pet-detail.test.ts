import { beforeAll, describe, expect, it, vi } from "vitest";

vi.mock("../../packages/auth/src/current-user", () => ({
  currentUserId: async () => "pet-detail-user",
}));

type PrismaClient = import("@project/db").PrismaClient;
let prisma: PrismaClient;
let getPet: (
  request: Request,
  context: { params: Promise<{ id: string }> }
) => Promise<Response>;
let getFeaturedPet: typeof import("@project/domain").getFeaturedPet;
let getPets: typeof import("@project/domain").getPets;

beforeAll(async () => {
  process.env.PGLITE_DATA_DIR = "memory://";
  delete process.env.DATABASE_URL;

  const db = await import("@project/db");
  prisma = db.prisma;
  const domain = await import("@project/domain");
  getFeaturedPet = domain.getFeaturedPet;
  getPets = domain.getPets;
  const petRoute = await import("../../apps/web/app/api/pets/[id]/route");
  getPet = petRoute.GET;
}, 30000);

describe("GET /api/pets/[id]", () => {
  it("returns the matching pet", async () => {
    const pet = await prisma.pet.create({
      data: {
        id: "pet-detail-test",
        externalPetId: "external-pet-detail-test",
        petName: "Milo",
        species: "cat",
        breed: "Tabby",
      },
    });

    const response = await getPet(
      new Request("http://localhost/api/pets/pet-detail-test"),
      { params: Promise.resolve({ id: pet.id }) }
    );

    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      pet: {
        id: pet.id,
        externalPetId: pet.externalPetId,
        petName: pet.petName,
        species: pet.species,
        breed: pet.breed,
      },
    });
  });

  it("returns 404 NOT_FOUND for an unknown pet", async () => {
    const response = await getPet(
      new Request("http://localhost/api/pets/missing-pet"),
      { params: Promise.resolve({ id: "missing-pet" }) }
    );

    expect(response.status).toBe(404);
    expect(await response.json()).toEqual({
      error: { code: "NOT_FOUND", message: "Pet not found" },
    });
  });

  it("selects the newest catalog pet for the home page feature", async () => {
    await prisma.pet.createMany({
      data: [
        {
          id: "featured-pet-older",
          externalPetId: "featured-pet-older",
          petName: "Older",
          species: "cat",
          createdAt: new Date("2099-01-01T00:00:00.000Z"),
        },
        {
          id: "featured-pet-newer",
          externalPetId: "featured-pet-newer",
          petName: "Newer",
          species: "dog",
          createdAt: new Date("2099-02-01T00:00:00.000Z"),
        },
      ],
    });

    const pet = await getFeaturedPet();

    expect(pet?.id).toBe("featured-pet-newer");
  });

  it("lists all catalog pets with the newest first", async () => {
    await prisma.pet.createMany({
      data: [
        {
          id: "catalog-list-older",
          externalPetId: "catalog-list-older",
          petName: "Older",
          species: "cat",
          createdAt: new Date("2100-01-01T00:00:00.000Z"),
        },
        {
          id: "catalog-list-newer",
          externalPetId: "catalog-list-newer",
          petName: "Newer",
          species: "dog",
          createdAt: new Date("2100-02-01T00:00:00.000Z"),
        },
      ],
    });

    const pets = await getPets();
    const petIds = pets.map(({ id }) => id);

    expect(petIds).toEqual(
      expect.arrayContaining(["catalog-list-older", "catalog-list-newer"])
    );
    expect(petIds.indexOf("catalog-list-newer")).toBeLessThan(
      petIds.indexOf("catalog-list-older")
    );
  });
});
