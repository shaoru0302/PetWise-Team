import Link from "next/link";

export default function Navbar(){
    return (
        <header>
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-8 px-6">
          <Link href="/" className="inline-block text-xl font-bold"> PetWise </Link>

          <nav className="items-center gap-4">
            <Link href="/" className="text-sm font-medium">Pets</Link>
            <Link href="/" className="text-sm font-medium">Favorites</Link>
          </nav>

        </div>
        </header>
    );
}
