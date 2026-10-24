// Favorites handlers, split from the route files so tests can call them
// without Next's request context. Each takes the already-derived userId.

import {
  addFavorite,
  CreateFavorite,
  listFavorites,
  removeFavorite,
} from "@project/domain";

const errorResponse = (code: string, message: string, status: number) =>
  Response.json({ error: { code, message } }, { status });

export async function listFavoritesForUser(userId: string) {
  const favorites = await listFavorites(userId);
  return Response.json({ favorites });
}

export async function addFavoriteForUser(req: Request, userId: string) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return errorResponse("BAD_JSON", "Body must be valid JSON", 400);
  }

  const parsed = CreateFavorite.safeParse(body);
  if (!parsed.success) {
    return errorResponse(
      "VALIDATION",
      parsed.error.issues[0]?.message ?? "Invalid input",
      400
    );
  }

  try {
    const favorite = await addFavorite(userId, parsed.data);
    return Response.json({ favorite }, { status: 201 });
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "P2002") {
      return errorResponse("CONFLICT", "Already in your favorites", 409);
    }
    if (code === "P2003") {
      return errorResponse("NOT_FOUND", "User not found", 404);
    }
    throw err;
  }
}

export async function removeFavoriteForUser(id: string, userId: string) {
  const removed = await removeFavorite(userId, id);
  if (removed === 0) {
    return errorResponse("NOT_FOUND", "Favorite not found", 404);
  }
  return Response.json({ ok: true });
}
