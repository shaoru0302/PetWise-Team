import { prisma } from "@project/db";

export function getLatestWeeklyCareEstimate(
  userId: string,
  species: string,
  breed: string | null
) {
  return prisma.costEstimate.findFirst({
    where: { userId, species, breed },
    orderBy: [{ updatedAt: "desc" }, { createdAt: "desc" }, { id: "asc" }],
    select: { estimatedWeeklyHours: true },
  });
}
