import Link from "next/link";
import { currentUserId } from "@project/auth";
import NavUserMenu from "./NavUserMenu";
import NavLinks from "./NavLinks";
import { signOut } from "@project/auth";
import { getUserProfile } from "@project/domain";

export default async function Navbar() {
  const userId = await currentUserId();
  const user = userId ? await getUserProfile(userId) : null;

  return (
    <header className="border-b bg-neutral-50 border-neutral-200">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-6">
        {/* Company name */}
        <Link href="/" className="inline-flex text-xl font-bold">
          {" "}
          🐾 PetWise{" "}
        </Link>

        {/* Navigation links */}
        {userId && <NavLinks />}

        {userId ? ( // If user is logged in display the user menu
          <NavUserMenu
            userName={user?.name ?? null}
            userImage={user?.image ?? null}
            signOutAction={async () => {
              "use server";
              await signOut({ redirectTo: "/" });
            }}
          />
        ) : (
          // If user is not logged in display sign-in/sign-up CTA
          <div className="flex flex-1 items-center justify-end gap-1">
            <Link
              href="/signin"
              className="text-sm font-medium px-4 py-2 rounded-lg border border-gray-300 shadow-xs hover:bg-gray-50"
            >
              Sign In
            </Link>
            {/* <Link href="/signin" className="text-sm font-bold text-white px-3 py-2 bg-blue-500 rounded-md border border-gray-200 transition-colors hover:bg-blue-600">Sign Up</Link> */}
          </div>
        )}
      </div>
    </header>
  );
}
