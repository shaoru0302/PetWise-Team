import Navbar from "@/components/common/Navbar";
import { signIn } from "@project/auth";

export default async function Signin(){

    // Calls signIn function depending on which sign in provider the user chooses.
    const signInWithGoogle = async () => {
        "use server";
        await signIn("google", {redirectTo: "/"}); 
    };
   
    // Unused email sign in function
    // const signInWithEmail = async (formData: FormData) => {
    //     "use server";
    //     const email = formData.get("email");
    //     if (typeof email === "string" && email) await signIn("resend", {email, redirectTo: "/" });
    // };

    return (
        <main className="">
            <Navbar></Navbar>
            <section className="max-w-md space-y-6 mx-auto mt-15 py-10 rounded-md border border-gray-200 bg-white shadow-lg">
                <div className="mx-auto flex flex-col items-center w-xs gap-5">
                    <p className="text-lg font-medium">Sign in to continue</p>
                    <form action={signInWithGoogle} className="w-full">
                        <button type="submit" className="rounded-md font-medium text-md w-full px-4 py-2 inline-flex items-center justify-center gap-2 border border-gray-300 cursor-pointer hover:bg-gray-50">
                            <svg version="1.1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" xmlnsXlink="http://www.w3.org/1999/xlink" className="block size-5">
                                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"></path>
                                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"></path>
                                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"></path>
                                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"></path>
                                <path fill="none" d="M0 0h48v48H0z"></path>
                            </svg>
                            Continue with Google
                        </button>
                    </form>

                    {/* unused email login ui */}
                {/* <span className="flex w-full items-center">
                        <span className="h-px flex-1 bg-gray-300"></span>
                        <span className="shrink-0 px-2 font-medium text-xs px-4 text-gray-500">OR</span>
                        <span className="h-px flex-1 bg-gray-300"></span>
                    </span>
                    <form action={signInWithEmail} className="w-full flex flex-col gap-3">
                        <label htmlFor="email" className="relative w-full">
                            <input type="email" name="email" placeholder=" " required className="peer rounded-md w-full border border-gray-300 px-3 py-2"/>
                            <span className="pointer-events-none absolute left-3 top-0 -translate-y-1/2 bg-white px-1 text-sm font-normal text-gray-600 transition-all peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2  peer-focus:top-0 peer-focus:-translate-y-1/2 peer-focus:text-xs">Email</span>
                        </label>
                        <button type="submit" name="provider" value="resend" className="rounded-md w-full font-medium bg-blue-500 px-4 py-2 text-white cursor-pointer hover:bg-blue-600">Sign in with email</button>
                    </form> */}
                </div>
            </section>
        </main>
    );
}