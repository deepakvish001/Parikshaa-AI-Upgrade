import Link from "next/link";
import { fibres, getCloths } from "@/lib/cloths";

type Props = { searchParams: Promise<{ fibre?: string | string[] }> };

export default async function ClothsPage({ searchParams }: Props) {
  const { fibre } = await searchParams;
  const chosen = Array.isArray(fibre) ? fibre[0] : fibre;
  const cloths = await getCloths();
  const shown = chosen ? cloths.filter((cloth) => cloth.fibre === chosen) : cloths;

  return (
    <main>
      <h1>Cloths at the fair</h1>
      <nav className="fibres" aria-label="Fibres">
        <Link href="/cloths" aria-current={chosen ? undefined : "true"}>
          All
        </Link>
        {fibres.map(({ value, label }) => (
          <Link key={value} href={`/cloths?fibre=${value}`} aria-current={value === chosen ? "true" : undefined}>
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
