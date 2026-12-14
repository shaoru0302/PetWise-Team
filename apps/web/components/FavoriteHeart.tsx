"use client";

import { useFavoriteAction } from "./use-favorite-action";

type PetSnapshot = {
  externalPetId: string;
  petName: string;
  species: string;
  breed: string | null;
  photoUrl: string | null;
};

// Save / unsave toggle for a pet card. `favoriteId` is set when already saved.
export default function FavoriteHeart({
  pet,
  favoriteId,
}: {
  pet: PetSnapshot;
  favoriteId: string | null;
}) {
  const { run, pending, error } = useFavoriteAction();
  const saved = favoriteId !== null;

  function toggle() {
    if (saved) {
      run(`/api/favorites/${favoriteId}`, { method: "DELETE" }, [404]);
    } else {
      // 409 means it is already saved, which is what the user wanted.
      run(
        "/api/favorites",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(pet),
        },
        [409]
      );
    }
  }

  return (
    <div className="cursor-pointer relative inline-flex">
      <button
        type="button"
        onClick={toggle}
        disabled={pending}
        aria-pressed={saved}
        aria-label={
          saved
            ? `Remove ${pet.petName} from favorites`
            : `Save ${pet.petName} to favorites`
        }
        className={`flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl shadow transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91] disabled:cursor-not-allowed disabled:opacity-60 ${
          saved ? "text-red-500" : "text-neutral-400 hover:text-red-400"
        }`}
      >
        <span aria-hidden="true">{pending ? "…" : saved ? "♥" : "♡"}</span>
      </button>

      {error && (
        <p
          role="alert"
          className="absolute left-0 top-full z-20 mt-2 w-52 rounded-lg border border-red-200 bg-white px-3 py-2 text-xs leading-5 text-red-700 shadow-lg"
        >
          {error}
        </p>
      )}
    </div>
  );
}
