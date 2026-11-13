import { prisma } from "@project/db";

export function getPets() {
  return prisma.pet.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export function getFeaturedPet() {
  return prisma.pet.findFirst({
    orderBy: { createdAt: "desc" },
  });
}

export function getPetById(id: string) {
  return prisma.pet.findUnique({
    where: { id },
  });
}
