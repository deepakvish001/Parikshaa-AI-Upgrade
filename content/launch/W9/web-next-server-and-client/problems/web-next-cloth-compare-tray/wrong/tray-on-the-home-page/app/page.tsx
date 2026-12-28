import { CompareButton } from "@/components/compare-button";
import { CompareProvider, CompareTray } from "@/components/compare-tray";
import { getCloths } from "@/lib/cloths";

export default async function HomePage() {
  const cloths = await getCloths();

  return (
    <CompareProvider>
      <main>
        <h1>Three cloths side by side</h1>
        <ul className="cloths">
          {cloths.map((cloth) => {
            const price = `₹${cloth.perMetre.toLocaleString("en-IN")} a metre`;
            return (
              <li key={cloth.id}>
                <h2>{cloth.name}</h2>
                <p className="soft">{`Woven by ${cloth.weaver}, ${cloth.place}`}</p>
                <p className="price">{price}</p>
                <CompareButton cloth={{ id: cloth.id, name: cloth.name, price }} />
              </li>
            );
          })}
        </ul>
      </main>
      <CompareTray />
    </CompareProvider>
  );
}
