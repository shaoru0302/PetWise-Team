import { getPets } from "@project/domain";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function PetsPage() {
  const pets = await getPets();
  const listedPets = [
    {
      href: "/pets/sample",
      id: "sample",
      petName: "Milo",
      species: "Dog",
      breed: "Mixed breed",
      photoUrl: null,
      isSample: true,
    },
    ...pets.map((pet) => ({
      href: `/pets/${pet.id}`,
      id: pet.id,
      petName: pet.petName,
      species: pet.species,
      breed: pet.breed,
      photoUrl: pet.photoUrl,
      isSample: false,
    })),
  ];

  return (
    <main className="space-y-6">
      <Link
        href="/"
        className="inline-block text-sm font-medium text-[#3F6F91] hover:underline"
      >
        ← Back to home
      </Link>

      <header className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-wide text-[#3F6F91]">
          PetWise
        </p>
        <h1 className="text-3xl font-semibold text-neutral-900">All pets</h1>
        <p className="text-sm text-neutral-600">
          Select a pet to view their details.
        </p>
      </header>

      {pets.length === 0 && (
        <p className="rounded-xl border border-[#C6DEFA] bg-white p-5 text-sm text-neutral-600">
          No catalog pets are available yet. You can try the sample profile
          below.
        </p>
      )}

      <ul className="grid gap-4 sm:grid-cols-2">
        {listedPets.map((pet) => (
          <li key={pet.id}>
            <Link
              href={pet.href}
              className="group block overflow-hidden rounded-xl border border-[#C6DEFA] bg-white transition hover:border-[#6290B2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
            >
              {pet.photoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={pet.photoUrl}
                  alt=""
                  aria-hidden="true"
                  className="aspect-[4/3] w-full bg-[#FCF9ED] object-cover"
                />
              ) : (
                <div
                  aria-hidden="true"
                  className="flex aspect-[4/3] items-center justify-center bg-[#FCF9ED] text-5xl"
                >
                  🐾
                </div>
              )}
              <div className="space-y-2 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-semibold text-neutral-900">
                    {pet.petName}
                  </h2>
                  {pet.isSample && (
                    <span className="rounded-full bg-[#FCF9ED] px-2 py-1 text-xs font-medium text-[#3F6F91]">
                      Sample
                    </span>
                  )}
                </div>
                <p className="text-sm text-neutral-600">
                  {pet.species}
                  {pet.breed ? ` · ${pet.breed}` : ""}
                </p>
                <p className="text-sm font-medium text-[#3F6F91] group-hover:underline">
                  View details <span aria-hidden="true">→</span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
