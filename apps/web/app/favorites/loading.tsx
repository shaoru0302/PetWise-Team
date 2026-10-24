import FavoritesShell from "./FavoritesShell";

export default function FavoritesLoading() {
  return (
    <FavoritesShell>
      <div role="status" aria-label="Loading your favorite pets">
        <ul className="grid gap-6 sm:grid-cols-2" aria-hidden="true">
          {[0, 1].map((i) => (
            <li
              key={i}
              className="animate-pulse overflow-hidden rounded-2xl border border-[#C6DEFA] bg-white"
            >
              <div className="h-44 bg-[#C6DEFA]/40" />
              <div className="space-y-3 p-4">
                <div className="h-5 w-1/2 rounded bg-neutral-200" />
                <div className="h-4 w-3/4 rounded bg-neutral-100" />
                <div className="h-9 rounded-xl bg-neutral-100" />
              </div>
            </li>
          ))}
        </ul>
        <span className="sr-only">Loading your favorite pets…</span>
      </div>
    </FavoritesShell>
  );
}
