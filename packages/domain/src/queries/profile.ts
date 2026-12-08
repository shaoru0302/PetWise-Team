import { prisma } from "@project/db";
import type { CreateUserInput, UpdateUserInput } from "../schemas/profile";

export function createUserProfile(userId: string, input: CreateUserInput) {
  return prisma.user.upsert({
    where: { id: userId },
    update: { ...input },
    create: { id: userId, ...input },
  });
}

export function getUserProfile(userId: string) {
  return prisma.user.findUnique({
    where: { id: userId },
  });
}

export function updateUserProfile(userId: string, input: UpdateUserInput) {
  return prisma.user.update({
    where: { id: userId },
    data: input,
  });
}