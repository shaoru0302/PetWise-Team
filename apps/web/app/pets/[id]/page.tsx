import { getPetById } from "@project/domain";
import PetDetailsCard from "../../../components/PetDetailsCard";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function PetDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pet = await getPetById(id);

  if (!pet) notFound();

  return (
    <div className="relative left-1/2 -my-10 min-h-screen w-screen -translate-x-1/2 bg-[#f4f7fb] text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav
          aria-label="Main navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8"
        >
          <Link href="/" className="flex items-center gap-2 font-bold">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-lg"
            >
              🐾
            </span>
            <span className="text-lg tracking-tight">PetWise</span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-medium sm:gap-5 sm:text-sm">
            <Link href="/" className="text-slate-600 hover:text-blue-700">
              Home
            </Link>
            <a
              href="#pet-details"
              aria-current="page"
              className="border-b-2 border-blue-600 py-1 text-blue-700"
            >
              Pets
            </a>
            <span
              aria-disabled="true"
              title="Favorites is not available yet"
              className="cursor-not-allowed text-slate-400"
            >
              Favorites
            </span>
          </div>

          <Link
            href="/profile"
            className="rounded-full border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            User <span aria-hidden="true">⌄</span>
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        <div className="mb-5">
          <Link
            href="/pets"
            className="text-sm font-medium text-blue-700 hover:text-blue-900"
          >
            ← Back to pets
          </Link>
        </div>

        <section
          id="pet-details"
          aria-label={`${pet.petName} details`}
        >
          <PetDetailsCard
            pet={{
              name: pet.petName,
              species: pet.species,
              breed: pet.breed,
              photos: pet.photoUrl ? [pet.photoUrl] : [],
            }}
          />
        </section>
      </main>
    </div>
  );
}
