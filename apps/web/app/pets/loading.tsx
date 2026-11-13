export default function LoadingPets() {
  return (
    <main aria-busy="true" className="space-y-6">
      <p role="status" className="text-sm text-neutral-600">
        Loading pets...
      </p>
      <div
        aria-hidden="true"
        className="grid gap-4 sm:grid-cols-2"
      >
        {[0, 1, 2, 3].map((item) => (
          <div
            key={item}
            className="animate-pulse overflow-hidden rounded-xl border border-[#C6DEFA] bg-white motion-reduce:animate-none"
          >
            <div className="aspect-[4/3] bg-[#FCF9ED]" />
            <div className="space-y-3 p-4">
              <div className="h-5 w-2/3 rounded bg-[#C6DEFA]" />
              <div className="h-4 w-1/2 rounded bg-[#C6DEFA]" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
