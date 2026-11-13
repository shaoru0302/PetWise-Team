import { currentUserId } from "@project/auth";
import { listFavorites } from "@project/domain";
import { listPets } from "@project/domain/src/queries/pet";
import Navbar from "../../components/common/Navbar";
import PetCard from "../../components/PetCard";

export const dynamic = "force-dynamic";

export default async function PetsPage() {
  const userId = await currentUserId();
  const pets = await listPets();
  const favorites = userId ? await listFavorites(userId) : [];
  const favoriteIds = new Map(
    favorites.map((favorite) => [favorite.externalPetId, favorite.id])
  );

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-6 py-10">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900">
            Available Pets
          </h1>
          <p className="mt-2 text-neutral-600">
            Browse the pets currently available for adoption.
          </p>
        </header>

        {pets.length > 0 ? (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {pets.map((pet) => (
              <PetCard
                key={pet.externalPetId}
                pet={pet}
                favoriteId={favoriteIds.get(pet.externalPetId) ?? null}
              />
            ))}
          </ul>
        ) : (
          <p className="rounded-2xl border border-[#C6DEFA] bg-white p-6 text-neutral-600">
            No pets are available right now. Please check back soon.
          </p>
        )}
      </main>
    </>
  );
}
