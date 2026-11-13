export default function LoadingPetDetails() {
  const skeletonBar =
    "animate-pulse rounded bg-[#C6DEFA] motion-reduce:animate-none";

  return (
    <div className="relative left-1/2 -my-10 min-h-screen w-screen -translate-x-1/2 bg-[#f4f7fb] text-slate-900">
      <header aria-hidden="true" className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <div className="flex items-center gap-2">
            <div className={`h-9 w-9 rounded-full ${skeletonBar}`} />
            <div className={`h-5 w-24 ${skeletonBar}`} />
          </div>
          <div className="hidden items-center gap-5 sm:flex">
            <div className={`h-4 w-10 ${skeletonBar}`} />
            <div className={`h-4 w-10 ${skeletonBar}`} />
            <div className={`h-4 w-16 ${skeletonBar}`} />
          </div>
          <div className={`h-9 w-20 rounded-full ${skeletonBar}`} />
        </nav>
      </header>

      <main
        aria-busy="true"
        className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-10"
      >
        <p role="status" className="mb-4 text-sm text-neutral-600">
          Loading pet details...
        </p>

        <div
          aria-hidden="true"
          className="grid gap-5 rounded-xl border border-[#C6DEFA] bg-white p-4 sm:p-6 lg:grid-cols-[minmax(240px,0.8fr)_minmax(0,1.8fr)] lg:gap-6"
        >
          <div
            className={`aspect-[4/3] rounded-xl bg-[#FCF9ED] ${skeletonBar}`}
          />

          <div className="space-y-5">
            <div className="space-y-2">
              <div className={`h-7 w-40 ${skeletonBar}`} />
              <div className={`h-4 w-32 ${skeletonBar}`} />
            </div>

            <div className="grid grid-cols-3 gap-3 border-b border-[#C6DEFA] pb-5">
              <div className={`h-10 ${skeletonBar}`} />
              <div className={`h-10 ${skeletonBar}`} />
              <div className={`h-10 ${skeletonBar}`} />
            </div>

            <div className="space-y-2 border-b border-[#C6DEFA] pb-5">
              <div className={`h-4 w-28 ${skeletonBar}`} />
              <div className={`h-16 w-full ${skeletonBar}`} />
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div className={`h-16 ${skeletonBar}`} />
              <div className={`h-16 ${skeletonBar}`} />
              <div className={`h-16 ${skeletonBar}`} />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
