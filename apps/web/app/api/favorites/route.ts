// Favorites API: list the current user's saved pets, or save one.

import { currentUserId } from "@project/auth";
import { addFavoriteForUser, listFavoritesForUser } from "./favorites-handlers";

export const dynamic = "force-dynamic";

const unauthenticated = () =>
  Response.json(
    { error: { code: "UNAUTHENTICATED", message: "Sign in first" } },
    { status: 401 }
  );

export async function GET() {
  const userId = await currentUserId();
  if (!userId) return unauthenticated();

  return listFavoritesForUser(userId);
}

export async function POST(req: Request) {
  const userId = await currentUserId();
  if (!userId) return unauthenticated();

  return addFavoriteForUser(req, userId);
}
