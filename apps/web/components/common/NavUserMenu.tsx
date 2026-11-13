"use client";

import { useState } from "react";
import Link from "next/link";

type NavUserMenuProps = {
    userName: string | null;
    userImage: string | null;
    signOutAction: (formData: FormData) => void | Promise<void>;
};

// Profile navigation options (hidden when logged out)
export default function NavUserMenu({
    userName, userImage, signOutAction
}: NavUserMenuProps){
    const [isOpen, setIsOpen] = useState(false);
    const displayName = userName?.trim() || "User";
    const initial = displayName[0].toUpperCase();

    return (
        <div className="flex flex-1 items-center justify-end gap-2 relative">
            <Link href="/profile" className="inline-flex overflow-hidden items-center justify-center rounded-full border border-gray-300 size-10 bg-purple-100 text-md font-bold">
                {userImage ? (
                    <img src={userImage} alt="" className="object-cover "/>
                ) : (
                <span className="text-md font-bold"> {initial} </span> 
                )}
            </Link> 
            <button type="button" onClick={()=> setIsOpen((open)=> !open)} className=" inline-flex items-center justify-center gap-1 text-sm font-semibold text-gray-500 px-2 py-1 rounded-md truncate hover:bg-gray-100">
                {displayName} 
                <svg xmlns="http://w3.org" fill="none" viewBox="0 -1 24 24" strokeWidth="3" stroke="currentColor" className="size-3 text-gray-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                </svg> 
            </button>
            {isOpen && (
                <div className="absolute right-0 top-full z-50 mt-1 py-2 w-40 divide-y divide-gray-50 overflow-hidden rounded-md border border-gray-200 bg-white shadow-lg">
                    <Link href="/profile" className="block rounded-md mx-2 px-2 py-1 text-sm hover:bg-gray-100">Profile</Link>
                    <Link href="/" className="block rounded-md mx-2 px-2 py-1 text-sm hover:bg-gray-100">Account</Link>
                    <form className="mx-2" action={signOutAction}> 
                        <button type="submit" className="block rounded-md w-full cursor-pointer px-2 py-1 text-left text-sm text-red-400 hover:text-white hover:bg-red-400">
                            Sign out
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}