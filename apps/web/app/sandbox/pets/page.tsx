// SANDBOX: stands in for /pets (Pet Matching / Browse) so the favorite heart
// can be exercised before that feature lands. Delete when /pets exists.
import { currentUserId } from "@project/auth";
import { listFavorites } from "@project/domain";
import FavoriteHeart from "../../../components/FavoriteHeart";
import PetImage from "../../../components/PetImage";
import { MOCK_PETS } from "./mock-pets";

export const dynamic = "force-dynamic";

export default async function SandboxPetsPage() {
  const userId = await currentUserId();
  const favorites = userId ? await listFavorites(userId) : [];
  const favoriteIdByPet = new Map(favorites.map((f) => [f.externalPetId, f.id]));

  return (
    <main className="min-h-screen bg-[#FCF9ED]">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="mb-4 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-800">
          Sandbox — stand-in for the pets browse page, with mock pets.
        </p>

        <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
          Available Pets
        </h1>

        <ul className="mt-8 grid gap-6 sm:grid-cols-2">
          {MOCK_PETS.map((pet) => (
            <li
              key={pet.externalPetId}
              className="overflow-hidden rounded-2xl border border-[#C6DEFA] bg-white shadow-[0_12px_30px_rgba(98,144,178,0.12)]"
            >
              <div className="relative">
                <PetImage {...pet} />
                <div className="absolute right-3 top-3">
                  <FavoriteHeart
                    pet={pet}
                    favoriteId={favoriteIdByPet.get(pet.externalPetId) ?? null}
                  />
                </div>
              </div>
              <div className="space-y-3 p-4">
                <h2 className="text-lg font-semibold text-neutral-900">{pet.petName}</h2>
                <p className="text-sm text-neutral-600">
                  {pet.species} · {pet.breed}
                </p>
                <a
                  href={`/petdetails/${pet.externalPetId}`}
                  className="inline-flex rounded-lg border border-[#3F6F91] px-4 py-2 text-sm font-semibold text-[#3F6F91] transition hover:bg-[#C6DEFA]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
                >
                  View Details
                </a>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-8">
          <a
            href="/favorites"
            className="inline-flex rounded-xl bg-[#3F6F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
          >
            View favorites →
          </a>
        </div>
      </div>
    </main>
  );
}
