// Pet photo, or a species emoji when there is no photo.
export default function PetImage({
  photoUrl,
  species,
  petName,
}: {
  photoUrl: string | null;
  species: string;
  petName: string;
}) {
  if (photoUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={photoUrl.replace("width=100", "width=500")}
        alt={petName}
        className="h-44 w-full object-cover"
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${petName}, ${species}`}
      className="flex h-44 w-full items-center justify-center bg-[#C6DEFA]/40 text-6xl"
    >
      {species.toLowerCase() === "cat" ? "🐱" : "🐶"}
    </div>
  );
}
