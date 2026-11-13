"use client";

import { useState } from "react";
import Link from "next/link";

export type PetDetailsCardProps = {
  // Pet data accepted by the card; extended details are optional.
  pet: {
    name: string;
    species: string;
    breed?: string | null;
    photos?: string[];
    age?: string | null;
    size?: string | null;
    sex?: string | null;
    description?: string | null;
    vaccinations?: Array<{ name: string; date?: string }>;
    medicalNotes?: string[];
    behavior?: string[];
  };
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  contactHref?: string;
  backHref?: string;
};

// Renders a titled list and shows a fallback when no details were provided.
function InfoList({
  title,
  items,
}: {
  title: string;
  items: string[];
}) {
  return (
    <section>
      <h3 className="text-sm font-semibold text-neutral-800">{title}</h3>
      {items.length > 0 ? (
        <ul className="mt-2 space-y-2 text-sm text-neutral-600">
          {items.map((item, index) => (
            <li key={`${index}-${item}`} className="flex gap-2">
              <span aria-hidden="true" className="text-[#3F6F91]">
                ·
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-neutral-500">No information provided.</p>
      )}
    </section>
  );
}

export default function PetDetailsCard({
  pet,
  isFavorite = false,
  onToggleFavorite,
  contactHref,
  backHref,
}: PetDetailsCardProps) {
  // Remove empty and duplicate image URLs, then use an optional selection for the gallery.
  const photos = [...new Set(pet.photos?.filter(Boolean) ?? [])];
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(0);
  const selectedPhoto = photos[selectedPhotoIndex] ?? photos[0];

  // Use the provided description, or build a short one from the available pet details.
  const description =
    pet.description?.trim() ||
    (pet.breed
      ? `${pet.name} is a ${pet.breed} ${pet.species.toLowerCase()}.`
      : `${pet.name} is a ${pet.species.toLowerCase()}.`);

  return (
    <article className="grid gap-5 rounded-xl border border-[#C6DEFA] bg-white p-4 sm:p-6 lg:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.8fr)] lg:gap-6">
      {/* Main photo and selectable thumbnails when multiple photos are available. */}
      <section aria-label={`${pet.name} photos`} className="min-w-0">
        <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#FCF9ED]">
          {selectedPhoto ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={selectedPhoto}
              alt={pet.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="text-center text-neutral-500">
              <span aria-hidden="true" className="text-6xl">
                🐾
              </span>
              <p className="mt-3 text-sm">Photo not available</p>
            </div>
          )}
        </div>

        {photos.length > 1 && (
          <div
            aria-label="Choose a photo"
            className="mt-3 flex gap-2 overflow-x-auto pb-1"
          >
            {photos.map((photo, index) => (
              <button
                key={photo}
                type="button"
                aria-label={`Show photo ${index + 1}`}
                aria-pressed={selectedPhotoIndex === index}
                onClick={() => setSelectedPhotoIndex(index)}
                className={`h-14 w-14 shrink-0 overflow-hidden rounded-lg border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91] ${
                  selectedPhotoIndex === index
                    ? "border-[#3F6F91]"
                    : "border-[#C6DEFA]"
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo}
                  alt=""
                  aria-hidden="true"
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </section>

      <div className="min-w-0">
        {/* Pet identity and optional favorite control. */}
        <header className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-neutral-900">
              {pet.name}
            </h2>
            <p className="mt-1 text-sm text-neutral-500">
              {pet.species}
              {pet.breed ? ` · ${pet.breed}` : ""}
            </p>
          </div>

          {onToggleFavorite && (
            <button
              type="button"
              aria-pressed={isFavorite}
              onClick={onToggleFavorite}
              className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium text-[#3F6F91] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91] ${
                isFavorite
                  ? "border-[#C6DEFA] bg-[#C6DEFA]/40"
                  : "border-[#C6DEFA] bg-white hover:bg-[#FCF9ED]"
              }`}
            >
              <span aria-hidden="true">{isFavorite ? "♥" : "♡"}</span>
              {isFavorite ? "Favorited" : "Favorite"}
            </button>
          )}
        </header>

        {/* Basic attributes fall back to an explicit label when missing. */}
        <dl className="mt-5 grid grid-cols-3 gap-3 border-b border-[#C6DEFA] pb-5 text-sm">
          <div>
            <dt className="text-neutral-500">Age</dt>
            <dd className="mt-1 font-medium text-neutral-800">
              {pet.age || "Not provided"}
            </dd>
          </div>
          <div>
            <dt className="text-neutral-500">Size</dt>
            <dd className="mt-1 font-medium text-neutral-800">
              {pet.size || "Not provided"}
            </dd>
          </div>
          <div>
            <dt className="text-neutral-500">Sex</dt>
            <dd className="mt-1 font-medium text-neutral-800">
              {pet.sex || "Not provided"}
            </dd>
          </div>
        </dl>

        {/* Description plus health and temperament details. */}
        <section className="border-b border-[#C6DEFA] py-5">
          <h3 className="text-sm font-semibold text-neutral-800">
            About {pet.name}
          </h3>
          <p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p>
        </section>

        <div className="grid gap-5 py-5 sm:grid-cols-3">
          <InfoList
            title="Vaccination history"
            items={(pet.vaccinations ?? []).map(({ name, date }) =>
              date ? `${name} (${date})` : name
            )}
          />
          <InfoList title="Medical notes" items={pet.medicalNotes ?? []} />
          <InfoList
            title="Behavior / temperament"
            items={pet.behavior ?? []}
          />
        </div>

        {/* Action links appear only when their destinations are provided. */}
        {(contactHref || backHref) && (
          <footer className="flex flex-col gap-3 border-t border-[#C6DEFA] pt-5 sm:flex-row">
            {contactHref && (
              <a
                href={contactHref}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[#3F6F91] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#315A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
              >
                Contact shelter
              </a>
            )}
            {backHref && (
              <Link
                href={backHref}
                className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl border border-[#3F6F91] bg-white px-4 py-2 text-sm font-semibold text-[#3F6F91] transition hover:bg-[#FCF9ED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
              >
                Back to browse
              </Link>
            )}
          </footer>
        )}
      </div>
    </article>
  );
}
