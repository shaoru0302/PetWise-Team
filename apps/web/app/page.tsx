// PetWise home page. Simple landing page for the app shell.
import { currentUserId } from "@project/auth";
import { getUserProfile } from "@project/domain";
import Link from "next/link";
import Navbar from "../components/common/Navbar";

export const dynamic = "force-dynamic";

export default async function Home() {
  const userId = await currentUserId();
  const user = userId ? await getUserProfile(userId) : null;

  return (
    <main className="bg-[#FCF9ED] min-h-screen">
      <Navbar></Navbar>

      {userId ? ( // If user is logged in, show welcome back page
        <section className="max-w-3xl space-y-6 mx-auto mt-8">
          <h1 className="text-3xl font-bold text-gray-700">
            Welcome back, {user?.name?.trim()}!
          </h1>
          <img
            className="mx-6 object-cover"
            alt="Image of a cat and dog looking at each other."
            src="https://static.vecteezy.com/system/resources/thumbnails/067/613/341/small/adorable-golden-retriever-and-grey-cat-sitting-together-looking-upward-harmony-pet-companions-domestic-animals-happy-pets-canine-feline-friendship-cute-animals-transparent-background-png.png"
          ></img>
          <section className="rounded-lg border border-neutral-200 bg-neutral-50 p-6">
            <p className="mb-4 text-neutral-700">
              Start by completing your profile so PetWise can recommend the
              right care plan for your pets.
            </p>

            <a
              href="/profile"
              className="inline-block rounded-lg bg-[#3F6F91] transition hover:bg-[#39607c] px-4 py-2 text-sm font-medium text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
            >
              Go to profile
            </a>
          </section>
        </section>
      ) : (
        // If user is not logged in, show sign up CTA

        <section className="">
          <div className="max-w-3xl mx-auto py-4 grid grid-cols-2 items-center gap-8">
            <div className="text-left space-y-2">
              <h1 className="text-4xl font-bold text-balance text-gray-700">
                Find your perfect companion
              </h1>
              <p className="text-gray-500 text-balance">
                We match adoptable pets with your lifestyle, so you can find a
                pet that truly fits you.
              </p>
              <div className="flex gap-2 mt-3">
                <Link
                  href="/signin"
                  className="text-md font-bold text-white px-4 py-2 rounded-lg bg-[#3F6F91] border border-gray-200 transition-colors hover:bg-blue-600"
                >
                  Get Started
                </Link>
                <Link
                  href="/pets"
                  className="text-md font-bold text-gray-700 px-4 py-2 rounded-lg border border-gray-300 bg-white transition-colors hover:bg-gray-100"
                >
                  View Pets
                </Link>
                {/* <Link href="/signin" className="text-md font-bold px-4 py-2 rounded-lg border bg-neutral-50 border-gray-200 transition-colors hover:bg-gray-100">Sign In</Link> */}
              </div>
            </div>
            <img
              className="mx-6 object-cover"
              alt="Image of a cat and dog looking at each other."
              src="https://static.vecteezy.com/system/resources/thumbnails/067/613/341/small/adorable-golden-retriever-and-grey-cat-sitting-together-looking-upward-harmony-pet-companions-domestic-animals-happy-pets-canine-feline-friendship-cute-animals-transparent-background-png.png"
            ></img>
          </div>
        </section>
      )}
    </main>
  );
}
