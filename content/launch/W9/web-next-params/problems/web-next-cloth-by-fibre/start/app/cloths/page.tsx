import Link from "next/link";
import { fibres, getCloths } from "@/lib/cloths";

export default async function ClothsPage() {
  const cloths = await getCloths();

  return (
    <main>
      <h1>Cloths at the fair</h1>
      <nav className="fibres" aria-label="Fibres">
        <Link href="/cloths">All</Link>
        {fibres.map(({ value, label }) => (
          <Link key={value} href={`/cloths?fibre=${value}`}>
            {label}
          </Link>
        ))}
      </nav>
      <ul className="list cloths">
        {cloths.map((cloth) => (
          <li key={cloth.name}>
            <span>{cloth.name}</span>
            <span>{cloth.price}</span>
          </li>
        ))}
      </ul>
    </main>
  );
}
