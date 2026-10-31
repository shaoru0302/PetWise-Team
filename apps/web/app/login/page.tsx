import { signIn } from "@project/auth";

export default async function Login(){

    return (
        <form action={async () => { "use server"; await signIn("google"); }}>
            <button type="submit">Sign in with Google</button>
        </form>
    );
}