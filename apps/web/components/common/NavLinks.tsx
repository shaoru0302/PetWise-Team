"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

// Navigation links
const links = [
    { href: "/", label: "Home" },
    { href: "/pets", label: "Pets" },
    { href: "/favorites", label: "Favorites"}
];

const activeStyle = "text-sm font-bold text-sky-600 hover:text-sky-500 relative after:absolute after:bg-sky-600 hover:after:bg-sky-500 after:top-full after:left-1/2 after:-translate-x-1/2 after:h-[2px] after:w-full";
const inactiveStyle = "text-sm font-bold text-gray-500 transition-colors hover:text-gray-600 relative after:absolute after:top-full after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:bg-sky-600 after:transition-all after:duration-300 hover:after:w-full";

export default function NavLinks(){
    const pathname = usePathname();
    return (
        <nav className="flex items-center gap-4">
            {links.map(({href, label}) => {
                const isActive = pathname === href || (href != "/" && pathname.startsWith(`{$href}/`));
                return (
                    <Link
                        key={href}
                        href={href}
                        className= {isActive ? activeStyle : inactiveStyle}
                    >
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}