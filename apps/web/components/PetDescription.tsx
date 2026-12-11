import { getDescriptionPreview } from "@/lib/pet-description";

export default function PetDescription({
  description,
}: {
  description: string | null;
}) {
  const content =
    description?.trim() || "More information about this pet is not available yet.";

  const preview = getDescriptionPreview(content);

  if (!preview) {
    return (
      <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">
        {content}
      </p>
    );
  }

  return (
    <details className="group mt-2 text-sm leading-6 text-slate-600">
      <summary className="cursor-pointer rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3478E5]">
        <span className="whitespace-pre-line">
          {preview.preview}…
        </span>
        <span className="ml-1 font-semibold text-[#3478E5] group-open:hidden">
          Read more
        </span>
        <span className="ml-1 hidden font-semibold text-[#3478E5] group-open:inline">
          Show less
        </span>
      </summary>
      <p className="mt-2 whitespace-pre-line">
        {preview.remainder}
      </p>
    </details>
  );
}
