// Page frame shared by the favorites page, its loading skeleton, and its
// error boundary, so all three states look like the same screen.
export default function FavoritesShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="min-h-screen bg-[#FCF9ED]">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <header className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFE7B6] text-lg"
            >
              🐾
            </span>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#3F6F91]">
              PetWise
            </p>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
            Your Favorite Pets
          </h1>
          <p className="mt-3 text-base leading-7 text-neutral-600">
            Here are the pets you&apos;ve saved.
          </p>
        </header>

        {children}

        <div className="mt-8">
          <a
            href="/"
            className="inline-flex rounded-md text-sm font-medium text-[#3F6F91] hover:text-[#315A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]"
          >
            ← Back to home
          </a>
        </div>
      </div>
    </main>
  );
}
