import Link from "next/link";
import FavoriteHeart from "./FavoriteHeart";
import PetImage from "./PetImage";

type PetCardData = {
  externalPetId: string;
  name: string | null;
  species: string | null;
  breed: string | null;
  thumbnailUrl: string | null;
  age: string | null;
  size: string | null;
  score?: number | null;
};

export default function PetCard({
  pet,
  favoriteId,
}: {
  pet: PetCardData;
  favoriteId: string | null;
}) {
  const name = pet.name?.trim() || "Unnamed pet";
  const species = pet.species?.trim() || "Pet";
  const breed = pet.breed?.trim() || "Breed not listed";
  const age = pet.age?.trim() || "Not listed";
  const size = pet.size?.trim() || "Not listed";

  return (
    <li className="overflow-hidden rounded-2xl border border-[#C6DEFA] bg-white shadow-[0_12px_30px_rgba(98,144,178,0.12)]">
      <div className="relative">
        <PetImage
          photoUrl={pet.thumbnailUrl}
          species={species}
          petName={name}
        />
        <div className="absolute right-3 top-3">
          <FavoriteHeart
            pet={{
              externalPetId: pet.externalPetId,
              petName: name,
              species,
              breed: pet.breed,
              photoUrl: pet.thumbnailUrl,
            }}
            favoriteId={favoriteId}
          />
        </div>
      </div>

      <div className="space-y-3 p-4">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-lg font-semibold text-neutral-900">{name}</h2>
            {pet.score != null && (
              <span
                className="shrink-0 text-sm font-semibold text-[#3F6F91]"
                aria-label={`Compatibility score: ${Math.round(pet.score * 100)}%`}
              >
                {Math.round(pet.score * 100)}% Match
              </span>
            )}
          </div>
          <p className="text-sm text-neutral-600">
            {species} · {breed}
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-3 text-sm">
          <div>
            <dt className="text-neutral-500">Age</dt>
            <dd className="font-medium text-neutral-800">{age}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Size</dt>
            <dd className="font-medium text-neutral-800">{size}</dd>
          </div>
        </dl>

        <Link
          href={`/petdetails/${encodeURIComponent(pet.externalPetId)}`}
          className="block rounded-xl border border-[#3F6F91] px-4 py-2 text-center text-sm font-semibold text-[#3F6F91] transition hover:bg-[#C6DEFA]/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
        >
          View Details
        </Link>
      </div>
    </li>
  );
}
