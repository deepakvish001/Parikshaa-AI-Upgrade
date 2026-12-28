import Link from "next/link";
import { notFound, permanentRedirect, redirect } from "next/navigation";
import { nameToday, shelfOfTheWeek } from "@/lib/moved";
import { firstRow, type Shelf } from "@/lib/shelves";

type Props = { params: Promise<{ path: string[] }> };

/** The shelves on the way, from the first row to the one that was asked for. It ends at the first name that does not exist. */
function findTrail(path: string[]): Shelf[] {
  const trail: Shelf[] = [];
  let row = firstRow;
  for (const slug of path) {
    const shelf = row.find((one) => one.slug === slug);
    if (shelf === undefined) break;
    trail.push(shelf);
    row = shelf.shelves;
  }
  return trail;
}

export default async function ShelfPage({ params }: Props) {
  const { path } = await params;
  const asked = path.join("/");
  if (asked === "this-week") redirect(shelfOfTheWeek);

  const today = path.map(nameToday).join("/");
  if (today !== asked) permanentRedirect(`/craft/${today}`);

  const trail = findTrail(path);
  const shelf = trail.at(-1);
  if (shelf === undefined) notFound();

  return (
    <main>
      <nav className="crumbs" aria-label="You are here">
        <Link href="/craft">All shelves</Link>
        {trail.slice(0, -1).map((one, index) => (
          <Link key={one.slug} href={`/craft/${path.slice(0, index + 1).join("/")}`}>
            {one.name}
          </Link>
        ))}
        <span aria-current="page">{shelf.name}</span>
      </nav>
      <h1>{shelf.name}</h1>
      {shelf.shelves.length > 0 ? (
        <ul className="list shelves">
          {shelf.shelves.map((inner) => (
            <li key={inner.slug}>
              <Link href={`/craft/${asked}/${inner.slug}`}>{inner.name}</Link>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="list">
          {shelf.things.map((thing) => (
            <li key={thing}>{thing}</li>
          ))}
        </ul>
      )}
    </main>
  );
}
