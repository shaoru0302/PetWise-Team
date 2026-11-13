// PetWise home page. Simple landing page for the app shell.
import { currentUserId } from "@project/auth";
import { getFeaturedPet } from "@project/domain";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [userId, featuredPet] = await Promise.all([
    currentUserId(),
    getFeaturedPet(),
  ]);

  return (
    <main className="space-y-8">
      <header className="space-y-3">
        <p className="text-sm font-medium uppercase tracking-[0.12em] text-blue-600">
          PetWise
        </p>
        <h1 className="text-3xl font-bold text-neutral-900">Welcome home</h1>
        <p className="text-sm text-neutral-600">
          Signed in as{" "}
          <code className="rounded bg-neutral-100 px-1 text-neutral-800">{userId}</code>{" "}
          (dev identity stub — real auth arrives in Week 8)
        </p>
      </header>

    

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
        <p className="mb-4 text-neutral-700">
          Check our current adoptable pets
        </p>
        <a
          href="/pets"
          className="inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
        >
          Go to pets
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