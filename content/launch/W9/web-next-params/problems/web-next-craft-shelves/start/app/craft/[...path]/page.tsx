import Link from "next/link";
import { firstRow } from "@/lib/shelves";

type Props = { params: Promise<{ path: string[] }> };

export default async function ShelfPage({ params }: Props) {
  const { path } = await params;
  const shelf = firstRow.find((one) => one.slug === path[0]);

  return (
    <main>
      <nav className="crumbs" aria-label="You are here">
        <Link href="/craft">All shelves</Link>
        <span aria-current="page">{shelf?.name}</span>
      </nav>
      <h1>{shelf?.name}</h1>
      <ul className="list shelves">
        {shelf?.shelves.map((inner) => (
          <li key={inner.slug}>
            <Link href={`/craft/${shelf.slug}/${inner.slug}`}>{inner.name}</Link>
          </li>
        ))}
      </ul>
    </main>
  );
}
