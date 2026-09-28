import { z } from "zod";

export const CreateUserProfile = z.object({
  name: z.string().trim().min(1, "Please enter your name"),
  email: z.string().trim().email("Invalid email address"),
  schedule: z.string(),
  budget: z.number().positive("Budget must be greater than 0").multipleOf(0.01),
  livingSpace: z.string(),
  activityLevel: z.string(),
});

export const UpdateUserProfile = CreateUserProfile.partial();

export type CreateUserInput = z.infer<typeof CreateUserProfile>;
export type UpdateUserInput = z.infer<typeof UpdateUserProfile>;