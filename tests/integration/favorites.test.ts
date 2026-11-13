import { beforeAll, describe, expect, it } from "vitest";

type PrismaClient = import("@project/db").PrismaClient;
let prisma: PrismaClient;

let addFavoriteForUser: (req: Request, userId: string) => Promise<Response>;
let listFavoritesForUser: (userId: string) => Promise<Response>;
let removeFavoriteForUser: (id: string, userId: string) => Promise<Response>;

const pet = {
  externalPetId: "rg-1001",
  petName: "Buddy",
  species: "Dog",
  breed: "Golden Retriever Mix",
  photoUrl: null,
};

const post = (body: unknown) =>
  new Request("http://localhost/api/favorites", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: typeof body === "string" ? body : JSON.stringify(body),
  });

async function makeUser(id: string) {
  await prisma.user.create({ data: { id, email: `${id}@example.com` } });
}

beforeAll(async () => {
  process.env.PGLITE_DATA_DIR = "memory://";
  delete process.env.DATABASE_URL;

  prisma = (await import("@project/db")).prisma;

  const handlers = await import("../../apps/web/app/api/favorites/favorites-handlers");
  addFavoriteForUser = handlers.addFavoriteForUser;
  listFavoritesForUser = handlers.listFavoritesForUser;
  removeFavoriteForUser = handlers.removeFavoriteForUser;
}, 30000);

describe("POST /api/favorites", () => {
  it("saves a pet for the current user and returns 201", async () => {
    await makeUser("fav-add");

    const res = await addFavoriteForUser(post(pet), "fav-add");
    const body = await res.json();

    expect(res.status).toBe(201);
    expect(body.favorite).toMatchObject({ userId: "fav-add", petName: "Buddy" });
    expect(await prisma.petFavorite.count({ where: { userId: "fav-add" } })).toBe(1);
  });

  it("returns 409 and keeps one row when the same pet is saved twice", async () => {
    await makeUser("fav-dup");

    expect((await addFavoriteForUser(post(pet), "fav-dup")).status).toBe(201);
    const second = await addFavoriteForUser(post(pet), "fav-dup");

    expect(second.status).toBe(409);
    expect((await second.json()).error.code).toBe("CONFLICT");
    expect(await prisma.petFavorite.count({ where: { userId: "fav-dup" } })).toBe(1);
  });

  it("creates one row when two requests arrive at the same time", async () => {
    await makeUser("fav-race");

    const results = await Promise.all([
      addFavoriteForUser(post(pet), "fav-race"),
      addFavoriteForUser(post(pet), "fav-race"),
    ]);

    expect(results.map((r) => r.status).sort()).toEqual([201, 409]);
    expect(await prisma.petFavorite.count({ where: { userId: "fav-race" } })).toBe(1);
  });

  it("lets two users save the same pet", async () => {
    await makeUser("fav-share-a");
    await makeUser("fav-share-b");

    expect((await addFavoriteForUser(post(pet), "fav-share-a")).status).toBe(201);
    expect((await addFavoriteForUser(post(pet), "fav-share-b")).status).toBe(201);
  });

  it("returns 400 VALIDATION for an empty pet name", async () => {
    await makeUser("fav-invalid");

    const res = await addFavoriteForUser(post({ ...pet, petName: "  " }), "fav-invalid");

    expect(res.status).toBe(400);
    expect((await res.json()).error.code).toBe("VALIDATION");
    expect(await prisma.petFavorite.count({ where: { userId: "fav-invalid" } })).toBe(0);
  });

  it("returns 400 BAD_JSON for a malformed body", async () => {
    await makeUser("fav-badjson");

    const res = await addFavoriteForUser(post("{not json"), "fav-badjson");

    expect(res.status).toBe(400);
    expect((await res.json()).error.code).toBe("BAD_JSON");
  });

  it("returns 404 when the user does not exist", async () => {
    const res = await addFavoriteForUser(post(pet), "fav-no-such-user");

    expect(res.status).toBe(404);
    expect((await res.json()).error.code).toBe("NOT_FOUND");
  });
});

describe("GET /api/favorites", () => {
  it("returns only the current user's favorites, newest first", async () => {
    await makeUser("fav-list-a");
    await makeUser("fav-list-b");

    // Explicit timestamps: two inserts in the same millisecond would tie.
    const row = (userId: string, name: string, createdAt: string) => ({
      userId,
      externalPetId: name,
      petName: name,
      species: "Dog",
      createdAt: new Date(createdAt),
    });
    await prisma.petFavorite.createMany({
      data: [
        row("fav-list-a", "Old", "2026-01-01T00:00:00Z"),
        row("fav-list-a", "New", "2026-02-01T00:00:00Z"),
        row("fav-list-b", "Other", "2026-03-01T00:00:00Z"),
      ],
    });

    const body = await (await listFavoritesForUser("fav-list-a")).json();

    expect(body.favorites.map((f: { petName: string }) => f.petName)).toEqual(["New", "Old"]);
  });

  it("returns an empty list for a user with no favorites", async () => {
    await makeUser("fav-list-empty");

    const body = await (await listFavoritesForUser("fav-list-empty")).json();

    expect(body.favorites).toEqual([]);
  });
});

describe("DELETE /api/favorites/:id", () => {
  it("removes the user's own favorite", async () => {
    await makeUser("fav-del");
    const { favorite } = await (await addFavoriteForUser(post(pet), "fav-del")).json();

    const res = await removeFavoriteForUser(favorite.id, "fav-del");

    expect(res.status).toBe(200);
    expect(await prisma.petFavorite.count({ where: { userId: "fav-del" } })).toBe(0);
  });

  it("returns 404 and leaves the row when the favorite belongs to someone else", async () => {
    await makeUser("fav-owner");
    await makeUser("fav-intruder");
    const { favorite } = await (await addFavoriteForUser(post(pet), "fav-owner")).json();

    const res = await removeFavoriteForUser(favorite.id, "fav-intruder");

    expect(res.status).toBe(404);
    expect(await prisma.petFavorite.count({ where: { id: favorite.id } })).toBe(1);
  });

  it("returns 200 then 404 when the same favorite is removed twice", async () => {
    await makeUser("fav-del-twice");
    const { favorite } = await (await addFavoriteForUser(post(pet), "fav-del-twice")).json();

    expect((await removeFavoriteForUser(favorite.id, "fav-del-twice")).status).toBe(200);
    expect((await removeFavoriteForUser(favorite.id, "fav-del-twice")).status).toBe(404);
  });

  it("returns 404 for an unknown id", async () => {
    await makeUser("fav-del-unknown");

    expect((await removeFavoriteForUser("does-not-exist", "fav-del-unknown")).status).toBe(404);
  });
});
