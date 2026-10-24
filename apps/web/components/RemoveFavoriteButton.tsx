"use client";

import { useFavoriteAction } from "./use-favorite-action";

export default function RemoveFavoriteButton({
  favoriteId,
  petName,
}: {
  favoriteId: string;
  petName: string;
}) {
  const { run, pending, error } = useFavoriteAction();

  return (
    <div className="flex-1">
      <button
        type="button"
        disabled={pending}
        aria-label={`Remove ${petName} from favorites`}
        onClick={() =>
          // 404 means it is already gone, which is what the user wanted.
          run(`/api/favorites/${favoriteId}`, { method: "DELETE" }, [404])
        }
        className="w-full rounded-xl border border-red-300 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {pending ? "Removing…" : "Remove"}
      </button>

      {error && (
        <p role="alert" className="mt-2 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
