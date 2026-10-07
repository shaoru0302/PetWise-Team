import { beforeAll, describe, expect, it } from "vitest";

type PrismaClient = import("@project/db").PrismaClient;
let prisma: PrismaClient;

let patchProfileForUser: (
  req: Request,
  userId: string
) => Promise<Response>;

beforeAll(async () => {
  process.env.PGLITE_DATA_DIR = "memory://";
  delete process.env.DATABASE_URL;

  const db = await import("@project/db");
  prisma = db.prisma;

  const profilePatch = await import(
    "../../apps/web/app/api/profile/patch-profile"
  );

  patchProfileForUser = profilePatch.patchProfileForUser;
}, 30000);

describe("PATCH /api/profile", () => {
  it("updates an existing user and returns 200", async () => {
    const userId = "profile-update-user";

    await prisma.user.create({
      data: {
        id: userId,
        email: "profile-update@example.com",
      },
    });

    const request = new Request("http://localhost/api/profile", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        schedule: "Flexible",
        budget: 150.25,
        livingSpace: "Apartment",
        activityLevel: "Moderate",
      }),
    });

    const response = await patchProfileForUser(request, userId);
    const body = await response.json();

    expect(response.status).toBe(200);

    expect(body.profile).toMatchObject({
      id: userId,
      email: "profile-update@example.com",
      schedule: "Flexible",
      budget: 150.25,
      livingSpace: "Apartment",
      activityLevel: "Moderate",
    });
  });

  it("returns 404 NOT_FOUND when the current user does not exist", async () => {
    const request = new Request("http://localhost/api/profile", {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        schedule: "Flexible",
        budget: 150.25,
        livingSpace: "Apartment",
        activityLevel: "Moderate",
      }),
    });

    const response = await patchProfileForUser(
      request,
      "missing-profile-user"
    );

    const body = await response.json();

    expect(response.status).toBe(404);

    expect(body).toEqual({
      error: {
        code: "NOT_FOUND",
        message: "Profile not found",
      },
    });
  });
});