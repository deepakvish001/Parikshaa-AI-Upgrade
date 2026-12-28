import { SignInForm } from "@/components/sign-in-form";

export const metadata = { title: "Sign in | Nadipur Today" };

export default async function SignInPage() {
  return (
    <main className="narrow">
      <h1>Sign in</h1>
      <p className="intro">For readers who want to look into the old papers.</p>
      <div className="card">
        <SignInForm />
      </div>
    </main>
  );
}
