"use client";

import { startTransition } from "react";
import { useRouter } from "next/navigation";
import FavoritesShell from "./FavoritesShell";

// Raw error details never reach the user; they are logged to the console only.
export default function FavoritesError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();
  console.error(error);

  // reset() alone re-renders with the failed server result; refresh first so
  // the retry actually refetches.
  function retry() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <FavoritesShell>
      <div
        role="alert"
        className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center"
      >
        <h2 className="text-xl font-semibold text-red-800">
          We couldn&apos;t load your favorites
        </h2>
        <p className="mt-2 text-sm text-red-700">
          Something went wrong on our side. Your saved pets are safe.
        </p>
        <button
          type="button"
          onClick={retry}
          className="mt-6 rounded-xl bg-[#3F6F91] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#315A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
        >
          Try again
        </button>
      </div>
    </FavoritesShell>
  );
}
