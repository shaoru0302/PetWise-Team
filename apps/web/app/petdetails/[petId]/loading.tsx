import Link from "next/link";

export default function PetDetailsLoading() {
  return (
    <>
      <header className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto flex h-16 max-w-7xl items-center px-6">
          <Link href="/" className="inline-flex text-xl font-bold">
            🐾 PetWise
          </Link>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <div role="status" aria-label="Loading pet details">
          <div
            className="grid animate-pulse gap-8 lg:grid-cols-12 lg:items-start"
            aria-hidden="true"
          >
            <div className="min-w-0 lg:col-span-5 xl:col-span-4">
              <div className="h-72 rounded-2xl bg-[#C6DEFA]/50 sm:h-96" />
              <div className="mt-3 flex gap-2">
                <div className="h-16 w-16 rounded-lg bg-neutral-100" />
              </div>
            </div>

            <section className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7 xl:col-span-5">
              <div className="h-9 w-2/3 rounded bg-neutral-200" />
              <div className="h-4 w-1/2 rounded bg-neutral-100" />
              <div className="grid grid-cols-2 gap-3">
                <div className="h-16 rounded-xl bg-slate-50" />
                <div className="h-16 rounded-xl bg-slate-50" />
              </div>
              <div className="border-t border-slate-200" />
              <div className="h-5 w-1/3 rounded bg-neutral-200" />
              <div className="space-y-2">
                <div className="h-4 rounded bg-neutral-100" />
                <div className="h-4 w-5/6 rounded bg-neutral-100" />
                <div className="h-4 w-2/3 rounded bg-neutral-100" />
              </div>
            </section>

            <aside className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-12 xl:col-span-3">
              <div className="h-6 w-2/3 rounded bg-neutral-200" />
              <div className="h-16 rounded-xl bg-neutral-100" />
              <div className="h-16 rounded-xl bg-neutral-100" />
              <div className="h-16 rounded-xl bg-neutral-100" />
            </aside>
          </div>
          <span className="sr-only">Loading pet details…</span>
        </div>
      </main>
    </>
  );
}
