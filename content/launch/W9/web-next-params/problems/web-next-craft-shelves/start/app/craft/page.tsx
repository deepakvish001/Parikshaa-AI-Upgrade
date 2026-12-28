import Link from "next/link";
import { firstRow } from "@/lib/shelves";

export default function CraftPage() {
  return (
    <main>
      <h1>All shelves</h1>
      <ul className="list shelves">
        {firstRow.map((shelf) => (
          <li key={shelf.slug}>
            <Link href={`/craft/${shelf.slug}`}>{shelf.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
