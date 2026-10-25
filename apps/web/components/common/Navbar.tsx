import Link from "next/link";

export default function Navbar(){
    return (
        <header className="sticky border-b border-gray-200">
          <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-6">
            <Link href="/" className="inline-flex text-xl font-bold"> PetWise </Link>

            <nav className="flex items-center gap-4">
              <Link href="/" className="text-sm font-bold text-gray-500">Pets</Link>
              <Link href="/" className="text-sm font-bold text-gray-500">Favorites</Link>
            </nav>

            <div className="flex flex-1 items-center justify-end gap-1">
              <Link href="/" className="text-sm font-medium px-4 py-1.5 rounded-md border border-gray-200">Sign In</Link>
              <Link href="/" className="text-sm text-white font-medium px-4 py-2 bg-blue-500 rounded-md border border-gray-200">Sign Up</Link>
            </div>
          </div>
        </header>
    );
}
