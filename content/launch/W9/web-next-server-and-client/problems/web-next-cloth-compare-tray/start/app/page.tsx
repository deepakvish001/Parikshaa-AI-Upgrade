import { getCloths } from "@/lib/cloths";

export default async function HomePage() {
  const cloths = await getCloths();

  return (
    <main>
      <h1>Three cloths side by side</h1>
      <ul className="cloths">
        {cloths.map((cloth) => (
          <li key={cloth.id}>
            <h2>{cloth.name}</h2>
            <p className="soft">{`Woven by ${cloth.weaver}, ${cloth.place}`}</p>
            <p className="price">{`₹${cloth.perMetre.toLocaleString("en-IN")} a metre`}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
