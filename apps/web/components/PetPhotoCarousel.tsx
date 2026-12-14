"use client";

import { useState } from "react";

export type PetPhoto = {
  src: string;
  alt: string;
};

export default function PetPhotoCarousel({
  photos,
  petName,
}: {
  photos: PetPhoto[];
  petName: string;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (photos.length === 0) {
    return (
      <div
        role="img"
        aria-label={`No photos available for ${petName}`}
        className="flex aspect-[4/3] max-h-80 items-center justify-center rounded-xl bg-[#EAF2FB] text-7xl"
      >
        🐶
      </div>
    );
  }

  const activePhoto = photos[activeIndex]!;
  const showPhoto = (index: number) => {
    setActiveIndex((index + photos.length) % photos.length);
  };

  return (
    <section
      aria-label={`${petName} photo gallery`}
      aria-roledescription="carousel"
      className="w-full"
    >
      <div className="relative overflow-hidden rounded-xl bg-[#EAF2FB] shadow-sm">
        <img
          src={activePhoto.src.replace("width=100", "width=500")}
          alt={activePhoto.alt}
          className="aspect-[4/3] max-h-80 w-full object-cover"
        />
        <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/65 px-2.5 py-1 text-xs font-medium text-white">
          {activeIndex + 1} / {photos.length}
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          onClick={() => showPhoto(activeIndex - 1)}
          aria-label="Previous photo"
          className="flex h-9 w-8 shrink-0 items-center justify-center rounded-md text-xl text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5]"
        >
          <span aria-hidden="true">‹</span>
        </button>

        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto pb-1">
          {photos.map((photo, index) => (
            <button
              key={`${photo.src}-${index}`}
              type="button"
              onClick={() => showPhoto(index)}
              aria-label={`Show photo ${index + 1} of ${photos.length}`}
              aria-current={index === activeIndex ? "true" : undefined}
              className={`shrink-0 overflow-hidden rounded-lg border-2 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5] ${
                index === activeIndex
                  ? "border-[#3478E5]"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={photo.src}
                alt=""
                className="h-14 w-16 object-cover sm:h-16 sm:w-20"
              />
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => showPhoto(activeIndex + 1)}
          aria-label="Next photo"
          className="flex h-9 w-8 shrink-0 items-center justify-center rounded-md text-xl text-slate-700 transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5]"
        >
          <span aria-hidden="true">›</span>
        </button>
      </div>
    </section>
  );
}
