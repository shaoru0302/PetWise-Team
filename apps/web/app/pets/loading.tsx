import Link from "next/link";

export default function PetsLoading() {
  return (
    <>
      <header className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
          <Link href="/" className="inline-flex text-xl font-bold">
            🐾 PetWise
          </Link>
        </div>
      </header>
      <main className="min-h-screen bg-[#FCF9ED]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
              Browse Pets
            </h1>
            <p className="mt-2 text-neutral-600">
              Meet the pets looking for a place to call home.
            </p>
          </div>

          <div role="status" aria-label="Loading pets">
            <ul
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
              aria-hidden="true"
            >
              {[0, 1, 2, 3, 4, 5].map((pet) => (
                <li
                  key={pet}
                  className="animate-pulse overflow-hidden rounded-2xl border border-[#C6DEFA] bg-white shadow-[0_12px_30px_rgba(98,144,178,0.12)]"
                >
                  <div className="h-44 bg-[#C6DEFA]/40" />
                  <div className="space-y-4 p-4">
                    <div className="space-y-2">
                      <div className="h-5 w-1/2 rounded bg-neutral-200" />
                      <div className="h-4 w-3/4 rounded bg-neutral-100" />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div className="h-10 rounded bg-neutral-100" />
                      <div className="h-10 rounded bg-neutral-100" />
                    </div>
                    <div className="h-9 rounded-xl bg-neutral-100" />
                  </div>
                </li>
              ))}
            </ul>
            <span className="sr-only">Loading pets…</span>
          </div>
        </div>
      </main>
    </>
  );
}
