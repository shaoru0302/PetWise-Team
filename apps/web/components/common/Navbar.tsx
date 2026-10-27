import Link from "next/link";
import NavUserMenu from "./NavUserMenu";

const textUnderlineTransition = "relative after:absolute after:bottom-0 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:bg-sky-600 after:transition-all after:duration-300 hover:after:w-full";

export default function Navbar(){
    return (
        <header className="border-b border-gray-200">
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-6">

            {/* Company name */}
            <Link href="/" className="inline-flex text-xl font-bold"> 🐾 PetWise </Link>

            {/* Navigation links */}
            <nav className="flex items-center gap-4">
              <Link href="/" className={["text-sm font-bold text-gray-500 transition-colors hover:text-gray-600", textUnderlineTransition].join(" ")}>Pets</Link>
              <Link href="/" className={["text-sm font-bold text-gray-500 transition-colors hover:text-gray-600", textUnderlineTransition].join(" ")}>Favorites</Link>
            </nav>

            {/* Authentication call to action (hidden when logged in) */}
            <div className="hidden flex flex-1 items-center justify-end gap-1">
              <Link href="/" className="text-sm font-bold px-3 py-1 rounded-md border border-gray-200 hover:bg-gray-50">Sign In</Link>
              <Link href="/" className="text-sm font-bold text-white px-3 py-2 bg-blue-500 rounded-md border border-gray-200 transition-colors hover:bg-blue-600">Sign Up</Link>
            </div>
            
            <div className="flex flex-1 items-center justify-end gap-2 relative">
              <NavUserMenu/>
            </div>
          </div>
        </header>
    );
}
