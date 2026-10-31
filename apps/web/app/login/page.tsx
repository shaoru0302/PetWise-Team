import { signIn } from "@project/auth";

export default async function Login(){

    return (
        <>
            <form action={async () => { "use server"; await signIn("google", {redirectTo: "/"}); }}>
                <button type="submit">Sign in with Google</button>
            </form>
            {/* <form action={async (formData) => { "use server"; await signIn("resend", formData); }} >
                <input type="text" name="email" placeholder="Email" />
                <button type="submit">Signin with Resend</button>
            </form> */}
        </>
    );
}