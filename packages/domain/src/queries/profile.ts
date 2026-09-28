import { prisma } from "@project/db";
import type { CreateUserInput, UpdateUserInput } from "../schemas/profile";

export function createUserProfile(id: string, input: CreateUserInput) {
  return prisma.user.create({ data: { id, ...input } });
}

export function getUserProfile(id: string) {
  return prisma.user.findFirst({ where: { id } });
}

export function updateUserProfile(id: string, input: UpdateUserInput) {
  return prisma.user.update({ where: { id }, data: input });
}