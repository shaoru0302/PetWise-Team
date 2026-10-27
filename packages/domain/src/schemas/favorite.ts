import { z } from "zod";

export const CreateFavorite = z.object({
  externalPetId: z.string().trim().min(1, "Pet id is required"),
  petName: z.string().trim().min(1, "Pet name is required"),
  species: z.string().trim().min(1, "Species is required"),
  breed: z.string().trim().nullish(),
  photoUrl: z.string().trim().url("Photo must be a valid URL").nullish(),
});

export type CreateFavoriteInput = z.infer<typeof CreateFavorite>;
