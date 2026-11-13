import { prisma } from "@project/db";

export function listPets() {
  return prisma.pet.findMany({
    orderBy: [{ name: "asc" }, { externalPetId: "asc" }],
    select: {
      externalPetId: true,
      name: true,
      species: true,
      breed: true,
      thumbnailUrl: true,
    },
  });
}

export function getPetByExternalId(externalPetId: string) {
  return prisma.pet.findUnique({
    where: { externalPetId },
    select: {
      externalPetId: true,
      name: true,
      species: true,
      breed: true,
      description: true,
      sex: true,
      thumbnailUrl: true,
    },
  });
}

export function getFavoriteIdForPet(userId: string, externalPetId: string) {
  return prisma.petFavorite.findUnique({
    where: {
      userId_externalPetId: { userId, externalPetId },
    },
    select: { id: true },
  });
}
