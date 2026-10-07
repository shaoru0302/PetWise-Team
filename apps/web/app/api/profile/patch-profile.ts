import {
  getUserProfile,
  UpdateUserProfile,
  updateUserProfile,
} from "@project/domain";

export async function patchProfileForUser(
  req: Request,
  userId: string
) {
  let body: unknown;

  try {
    body = await req.json();
  } catch {
    return Response.json(
      { error: { code: "BAD_JSON", message: "Body must be valid JSON" } },
      { status: 400 }
    );
  }

  const parsed = UpdateUserProfile.safeParse(body);

  if (!parsed.success) {
    return Response.json(
      {
        error: {
          code: "VALIDATION",
          message: parsed.error.issues[0]?.message ?? "Invalid input",
        },
      },
      { status: 400 }
    );
  }

  const existingProfile = await getUserProfile(userId);

  if (!existingProfile) {
    return Response.json(
      {
        error: {
          code: "NOT_FOUND",
          message: "Profile not found",
        },
      },
      { status: 404 }
    );
  }

  const profile = await updateUserProfile(userId, parsed.data);

  return Response.json({ profile }, { status: 200 });
}