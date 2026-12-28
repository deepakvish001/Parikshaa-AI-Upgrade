import { redirect } from "next/navigation";
import { SignInForm } from "@/components/sign-in-form";
import { currentPerson } from "@/lib/person";

export const metadata = { title: "Sign in | Nadipur Today" };

export default async function SignInPage() {
  if (await currentPerson()) redirect("/desk");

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
