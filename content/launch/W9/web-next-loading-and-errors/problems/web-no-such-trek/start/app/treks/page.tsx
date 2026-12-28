import Link from "next/link";
import { allTreks } from "@/lib/treks";

export default async function Page() {
  const treks = await allTreks();
  return (
    <main>
      <h1>All treks</h1>
      <ul>
        {treks.map((trek) => (
          <li key={trek.slug}>
            <Link href={`/treks/${trek.slug}`}>{trek.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
