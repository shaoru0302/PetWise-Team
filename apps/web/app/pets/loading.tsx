export default function PetsLoading() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <header className="mb-8">
        <div className="h-9 w-56 animate-pulse rounded bg-neutral-200" />
        <div className="mt-3 h-5 w-80 max-w-full animate-pulse rounded bg-neutral-100" />
      </header>

      <div role="status" aria-label="Loading available pets">
        <ul
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          aria-hidden="true"
        >
          {[0, 1, 2, 3, 4, 5].map((pet) => (
            <li
              key={pet}
              className="animate-pulse overflow-hidden rounded-2xl border border-[#C6DEFA] bg-white"
            >
              <div className="h-44 bg-[#C6DEFA]/40" />
              <div className="space-y-3 p-4">
                <div className="h-5 w-1/2 rounded bg-neutral-200" />
                <div className="h-4 w-3/4 rounded bg-neutral-100" />
                <div className="h-4 w-full rounded bg-neutral-100" />
                <div className="h-4 w-2/3 rounded bg-neutral-100" />
              </div>
            </li>
          ))}
        </ul>
        <span className="sr-only">Loading available pets…</span>
      </div>
    </main>
  );
}
