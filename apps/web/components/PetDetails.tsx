import PetImage from "./PetImage";

type PetDetailsData = {
  name: string | null;
  species: string | null;
  breed: string | null;
  sex: string | null;
  description: string | null;
  thumbnailUrl: string | null;
  photos?: string[] | null;
};

export default function PetDetails({ pet }: { pet: PetDetailsData }) {
  const name = pet.name?.trim() || "Unnamed pet";
  const species = pet.species?.trim() || "Pet";

  return (
    <article className="overflow-hidden rounded-2xl border border-[#C6DEFA] bg-white shadow-[0_12px_30px_rgba(98,144,178,0.12)]">
      <PetImage
        photoUrl={pet.photos?.[0] ?? pet.thumbnailUrl}
        species={species}
        petName={name}
      />{" "}
      <div className="space-y-3 p-5">
        <div>
          <h1 className="text-2xl font-semibold text-neutral-900">{name}</h1>
          <p className="mt-1 text-sm text-neutral-600">
            {[species, pet.breed?.trim()].filter(Boolean).join(" · ")}
          </p>
        </div>
        {pet.sex && (
          <p className="text-sm text-neutral-700">
            <span className="font-medium">Sex:</span> {pet.sex}
          </p>
        )}
        {pet.description && (
          <p className="whitespace-pre-line text-sm leading-6 text-neutral-700">
            {pet.description}
          </p>
        )}
      </div>
    </article>
  );
}
