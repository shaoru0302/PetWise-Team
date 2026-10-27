// Remove one of the current user's favorites.

import { currentUserId } from "@project/auth";
import { removeFavoriteForUser } from "../favorites-handlers";

export const dynamic = "force-dynamic";

export async function DELETE(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const userId = await currentUserId();
  if (!userId) {
    return Response.json(
      { error: { code: "UNAUTHENTICATED", message: "Sign in first" } },
      { status: 401 }
    );
  }

  const { id } = await params;
  return removeFavoriteForUser(id, userId);
}
