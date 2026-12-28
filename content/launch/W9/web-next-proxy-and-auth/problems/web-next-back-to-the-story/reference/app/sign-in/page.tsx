import { redirect } from "next/navigation";
import { SignInForm } from "@/components/sign-in-form";
import { placeToGo } from "@/lib/come-back";
import { currentPerson } from "@/lib/person";

export const metadata = { title: "Sign in | Nadipur Today" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string | string[] }> }) {
  const next = placeToGo((await searchParams).next);
  if (await currentPerson()) redirect(next);
  return (
    <main className="narrow">
      <h1>Sign in</h1>
      <p className="intro">For readers who want to look into the old papers.</p>
      <div className="card">
        <SignInForm next={next} />
      </div>
    </main>
  );
}
