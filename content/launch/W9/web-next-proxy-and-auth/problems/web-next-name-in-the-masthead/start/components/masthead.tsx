import Link from "next/link";
import { currentPerson } from "@/lib/person";

export async function Masthead() {
  const person = await currentPerson();
  return (
    <header className="masthead">
      <div>
        <Link className="name" href="/">
          Nadipur Today
        </Link>
        <nav aria-label="Main">
          <Link href="/">Front page</Link>
          <Link href="/saved">Saved stories</Link>
        </nav>
        <p className="who">{person ? person.name : "Not signed in"}</p>
      </div>
    </header>
  );
}
