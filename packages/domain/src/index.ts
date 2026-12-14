// Web-only domain logic: input validation schemas and database queries.
export { CreateUserProfile, UpdateUserProfile, type CreateUserInput, type UpdateUserInput } from "./schemas/profile";
export { createUserProfile, getUserProfile, updateUserProfile } from "./queries/profile";
export { CreateFavorite, type CreateFavoriteInput } from "./schemas/favorite";
export { listFavorites, addFavorite, removeFavorite } from "./queries/favorite";
export { listPets, getPetByExternalId, getFavoriteIdForPet } from "./queries/pet";
export { computeCompatibility } from "./queries/pet-compatibility";
export { type MonthlyCostRange, type PetMonthlyCosts, estimateMonthlyCosts, getPetCostTotals, getLatestWeeklyCareEstimate } from "./queries/cost-estimate";