import type { ReactNode } from "react";
import { currentPerson } from "@/lib/person";

export default async function DraftsLayout({ children }: { children: ReactNode }) {
  const person = await currentPerson();
  return (
    <main>
      <p className="who">{person ? `Signed in as ${person.name}` : "Not signed in"}</p>
      {person ? children : <p>Sign in to see your drafts.</p>}
    </main>
  );
}
