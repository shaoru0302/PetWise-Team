import { prisma } from "@project/db";
import type { CreateFavoriteInput } from "../schemas/favorite";

export function listFavorites(userId: string) {
  return prisma.petFavorite.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export function addFavorite(userId: string, input: CreateFavoriteInput) {
  return prisma.petFavorite.create({ data: { ...input, userId } });
}

// Returns the number of rows removed: 0 means unknown id or someone else's.
export async function removeFavorite(userId: string, id: string) {
  const { count } = await prisma.petFavorite.deleteMany({ where: { id, userId } });
  return count;
}
