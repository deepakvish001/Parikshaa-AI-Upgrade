import { SignInForm } from "@/components/sign-in-form";

export const metadata = { title: "Sign in | Nadipur Today" };

export default function SignInPage() {
  return (
    <main className="narrow">
      <h1>Sign in to the press desk</h1>
      <p className="intro">For the reporters and editors of Nadipur Today.</p>
      <div className="card">
        <SignInForm />
      </div>
    </main>
  );
}
