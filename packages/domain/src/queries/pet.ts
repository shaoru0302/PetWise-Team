import { prisma } from "@project/db";

export function listPets() {
  return prisma.pet.findMany({
    orderBy: { name: "asc" },
  });
}
