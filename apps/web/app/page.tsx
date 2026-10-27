// PetWise home page. Simple landing page for the app shell.
import { currentUserId } from "@project/auth";
import Navbar from "../components/common/Navbar";

export const dynamic = "force-dynamic";

export default async function Home() {
  const userId = await currentUserId();

  return (
    <main className="space-y-8">
      <Navbar></Navbar>

      <section className="rounded-lg border border-neutral-200 bg-neutral-50 p-6">
        <p className="mb-4 text-neutral-700">
          Start by completing your profile so PetWise can recommend the right care plan for your pets.
        </p>
        <a
          href="/profile"
          className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Go to profile
        </a>
      </section>

      <section className="rounded-lg border border-neutral-200 bg-neutral-50 p-6">
        <a
          href="/api/health"
          className="rounded text-blue-600 underline underline-offset-2 hover:text-blue-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Check health &rarr;
        </a>
      </section>
    </main>
  );
}

