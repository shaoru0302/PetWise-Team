// Web-only domain logic: input validation schemas and database queries.
export { CreateUserProfile, UpdateUserProfile, type CreateUserInput, type UpdateUserInput } from "./schemas/profile";
export { createUserProfile, getUserProfile, updateUserProfile } from "./queries/profile";
export { getFeaturedPet, getPetById, getPets } from "./queries/pets";
export { CreateFavorite, type CreateFavoriteInput } from "./schemas/favorite";
export { listFavorites, addFavorite, removeFavorite } from "./queries/favorite";
