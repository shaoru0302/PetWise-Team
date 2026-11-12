import { currentUserId } from "@project/auth";
import { getFavoriteIdForPet } from "@project/domain";
import FavoriteHeart from "@/components/FavoriteHeart";
import Navbar from "@/components/common/Navbar";
import PetPhotoCarousel from "@/components/PetPhotoCarousel";
import PriceCalculator from "@/components/PriceCalculator";
import { getPetDetailsByExternalId } from "@/lib/pet-details";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function PetDetailsPage({
  params,
}: {
  params: Promise<{ petId: string }>;
}) {
  const { petId } = await params;
  const pet = await getPetDetailsByExternalId(petId);

  if (!pet) {
    notFound();
  }

  const petName = pet.name?.trim() || "Unnamed pet";
  const species = pet.species?.trim() || "Pet";
  const userId = await currentUserId();
  const favorite = userId
    ? await getFavoriteIdForPet(userId, pet.externalPetId)
    : null;
  const photos = pet.thumbnailUrl
    ? [{ src: pet.thumbnailUrl, alt: `${petName}, ${species}` }]
    : [];

  return (
    <>
      <Navbar />
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5 xl:col-span-4">
            <PetPhotoCarousel photos={photos} petName={petName} />
          </div>

          <section
            aria-labelledby="pet-name"
            className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7 xl:col-span-5"
          >
            <div className="flex items-center gap-3">
              <h1
                id="pet-name"
                className="text-3xl font-bold tracking-tight text-slate-900"
              >
                {petName}
              </h1>
              <FavoriteHeart
                pet={{
                  externalPetId: pet.externalPetId,
                  petName,
                  species,
                  breed: pet.breed,
                  photoUrl: pet.thumbnailUrl,
                }}
                favoriteId={favorite?.id ?? null}
              />
            </div>
            <p className="mt-1 text-sm text-slate-600">
              {species}
              {pet.breed ? ` · ${pet.breed}` : ""}
              {pet.sex ? ` · ${pet.sex}` : ""}
            </p>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-slate-50 p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Age
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">
                  {pet.age || "Not Provided"}
                </dd>
              </div>
              <div className="rounded-xl bg-slate-50 p-3">
                <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">
                  Size
                </dt>
                <dd className="mt-1 text-sm font-semibold text-slate-800">
                  {pet.size || "Not Provided"}
                </dd>
              </div>
            </dl>


            <div className="my-5 border-t border-slate-200" />

            <h2 className="text-base font-semibold text-slate-900">
              About {petName}
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
              {pet.description || "More information about this pet is not available yet."}
            </p>
          </section>

          <aside className="min-w-0 lg:col-span-12 xl:col-span-3">
            <PriceCalculator costs={pet.monthlyCosts} />
          </aside>
        </div>
      </main>
    </>
  );
}
