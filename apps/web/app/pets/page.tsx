import { currentUserId } from "@project/auth";
import { listFavorites, listPets } from "@project/domain";
import Navbar from "../../components/common/Navbar";
import PetCard from "../../components/PetCard";
import { MOCK_PETS } from "../sandbox/pets/mock-pets";

export const dynamic = "force-dynamic";

export default async function PetsPage() {
  const [userId, databasePets] = await Promise.all([
    currentUserId(),
    listPets(),
  ]);
  const favorites = userId ? await listFavorites(userId) : [];
  const favoriteIdByPet = new Map(
    favorites.map((favorite) => [favorite.externalPetId, favorite.id])
  );
  const pets =
    databasePets.length > 0
      ? databasePets
      : MOCK_PETS.map((pet) => ({
          externalPetId: pet.externalPetId,
          name: pet.petName,
          species: pet.species,
          breed: pet.breed,
          thumbnailUrl: pet.photoUrl,
          age: pet.age,
          size: pet.size,
        }));

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[#FCF9ED]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
              Browse Pets
            </h1>
            <p className="mt-2 text-neutral-600">
              Meet the pets looking for a place to call home.
            </p>
          </div>

          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pets.map((pet) => (
              <PetCard
                key={pet.externalPetId}
                pet={pet}
                favoriteId={favoriteIdByPet.get(pet.externalPetId) ?? null}
              />
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}
