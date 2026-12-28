import Link from "next/link";
import { DyeFinder } from "@/components/dye-finder";
import { findDyes } from "@/lib/dyes";

type Props = { searchParams: Promise<{ q?: string; source?: string; page?: string }> };

export default async function DyesPage({ searchParams }: Props) {
  const { q = "", source = "", page = "1" } = await searchParams;
  const { dyes, more } = await findDyes(String(q), String(source), Number(page));

  const next = new URLSearchParams({ page: String(Number(page) + 1) });
  if (q) next.set("q", q);
  if (source) next.set("source", source);

  return (
    <main>
      <h1>Find a dye</h1>
      <DyeFinder />
      {dyes.length === 0 ? (
        <p>No dye found</p>
      ) : (
        <ul className="list dyes">
          {dyes.map((dye) => (
            <li key={dye.name}>
              <span className="dye-colour" style={{ background: dye.colour }} />
              <span>{dye.name}</span>
              <span className="dye-source">{dye.source}</span>
            </li>
          ))}
        </ul>
      )}
      {more && <Link href={`/dyes?${next}`}>More dyes</Link>}
    </main>
  );
}
