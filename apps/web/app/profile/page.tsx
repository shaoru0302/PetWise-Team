import ProfileForm from "../../components/ProfileForm";

export const dynamic = "force-dynamic";

export default function ProfilePage() {
  return (
    <main className="space-y-8">
      <header className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-blue-600">
          PetWise
        </p>
        <h1 className="text-3xl font-bold text-neutral-900">Profile</h1>
        <p className="text-sm text-neutral-600">
          Update your lifestyle information to personalize your pet care plan.
        </p>
      </header>

      <section className="rounded-lg border border-neutral-200 bg-white p-6 shadow-sm">
        <ProfileForm />
      </section>

      <div>
        <a href="/" className="text-sm text-blue-600 underline underline-offset-2 hover:text-blue-800">
          ← Back to home
        </a>
      </div>
    </main>
  );
}
