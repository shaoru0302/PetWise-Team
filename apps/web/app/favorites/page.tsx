// Read on the server: the list depends only on the session and the database,
// so the data arrives with the HTML and loading.tsx covers the wait.
import { currentUserId } from "@project/auth";
import { listFavorites } from "@project/domain";
import PetImage from "../../components/PetImage";
import RemoveFavoriteButton from "../../components/RemoveFavoriteButton";
import FavoritesShell from "./FavoritesShell";
export const dynamic = "force-dynamic";
import Navbar from "@/components/common/Navbar";

export default async function FavoritesPage() {
  const userId = await currentUserId();
  const favorites = userId ? await listFavorites(userId) : [];

  if (favorites.length === 0) {
    return (
      <>
        <Navbar />

        <FavoritesShell>
          <section className="rounded-3xl border border-[#C6DEFA] bg-white p-10 text-center">
            <p aria-hidden="true" className="text-5xl">
              🤍
            </p>
            <h2 className="mt-4 text-xl font-semibold text-neutral-900">
              No saved pets yet
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Tap the heart on a pet to save it here.
            </p>
            <a
              href="/pets"
              className="mt-6 inline-flex rounded-xl bg-[#3F6F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
            >
              Browse pets
            </a>
          </section>
        </FavoritesShell>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <FavoritesShell>
        <ul className="grid gap-6 sm:grid-cols-2">
          {favorites.map((favorite) => (
            <li
              key={favorite.id}
              className="overflow-hidden rounded-2xl border border-[#C6DEFA] bg-white shadow-[0_12px_30px_rgba(98,144,178,0.12)]"
            >
              <div className="relative">
                <PetImage
                  photoUrl={favorite.photoUrl}
                  species={favorite.species}
                  petName={favorite.petName}
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-red-500 shadow"
                >
                  ♥
                </span>
              </div>

              <div className="space-y-3 p-4">
                <div>
                  <h2 className="text-lg font-semibold text-neutral-900">
                    {favorite.petName}
                  </h2>
                  <p className="text-sm text-neutral-600">
                    {favorite.species}
                    {favorite.breed ? ` · ${favorite.breed}` : ""}
                  </p>
                </div>

                <div className="flex items-start gap-2">
                  <a
                    href={`/petdetails/${favorite.externalPetId}`}
                    className="flex-1 rounded-xl border border-[#3F6F91] px-4 py-2 text-center text-sm font-semibold text-[#3F6F91] transition hover:bg-[#C6DEFA]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
                  >
                    View Details
                  </a>
                  <RemoveFavoriteButton
                    favoriteId={favorite.id}
                    petName={favorite.petName}
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </FavoritesShell>
    </>
  );
}
