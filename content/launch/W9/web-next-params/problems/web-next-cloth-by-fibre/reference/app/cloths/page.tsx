import Link from "next/link";
import { fibres, getCloths } from "@/lib/cloths";

type Props = { searchParams: Promise<{ fibre?: string | string[] }> };

/** One value, several or none: always a list, without empty ones. */
function toList(value: string | string[] | undefined): string[] {
  if (value === undefined) return [];
  const list = Array.isArray(value) ? value : [value];
  return list.filter((item) => item !== "");
}

export default async function ClothsPage({ searchParams }: Props) {
  const chosen = toList((await searchParams).fibre);
  const cloths = await getCloths();
  const shown = chosen.length === 0 ? cloths : cloths.filter((cloth) => chosen.includes(cloth.fibre));

  return (
    <main>
      <h1>Cloths at the fair</h1>
      <nav className="fibres" aria-label="Fibres">
        <Link href="/cloths" aria-current={chosen.length === 0 ? "true" : undefined}>
          All
        </Link>
        {fibres.map(({ value, label }) => (
          <Link key={value} href={`/cloths?fibre=${value}`} aria-current={chosen.includes(value) ? "true" : undefined}>
            {label}
          </Link>
        ))}
      </nav>
      {shown.length === 0 ? (
        <p>No cloth found</p>
      ) : (
        <ul className="list cloths">
          {shown.map((cloth) => (
            <li key={cloth.name}>
              <span>{cloth.name}</span>
              <span>{cloth.price}</span>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
