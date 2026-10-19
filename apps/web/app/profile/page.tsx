import ProfileForm from "../../components/ProfileForm";

export const dynamic = "force-dynamic";

export default function ProfilePage() {
  return (
    <main className="min-h-screen bg-[#FCF9ED]">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <header className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFE7B6] text-lg">
              🐾
            </span>

            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#3F6F91]">
              PetWise
            </p>
          </div>

          <h1 className="text-4xl font-bold tracking-tight text-neutral-900">
            Your Lifestyle Profile
          </h1>

          <p className="mt-3 max-w-2xl text-base leading-7 text-neutral-600">
            Tell us about your lifestyle so PetWise can recommend pets that fit you.
          </p>
        </header>

        <section className="rounded-3xl border border-[#C6DEFA] bg-white p-6 shadow-[0_12px_30px_rgba(98,144,178,0.12)] sm:p-8">
          <ProfileForm />
        </section>

        <div className="mt-6">
          <a
            href="/"
            className="inline-flex rounded-md text-sm font-medium text-[#3F6F91] hover:text-[#315A77] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3F6F91]">
            ← Back to home
          </a>
        </div>
      </div>
    </main>
  );
}
