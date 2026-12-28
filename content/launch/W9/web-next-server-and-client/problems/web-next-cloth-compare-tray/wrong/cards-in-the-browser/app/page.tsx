import { CompareCard } from "@/components/compare-button";
import { getCloths } from "@/lib/cloths";

export default async function HomePage() {
  const cloths = await getCloths();

  return (
    <main>
      <h1>Three cloths side by side</h1>
      <ul className="cloths">
        {cloths.map((cloth) => {
          const price = `₹${cloth.perMetre.toLocaleString("en-IN")} a metre`;
          return (
            <CompareCard
              key={cloth.id}
              cloth={{ id: cloth.id, name: cloth.name, price }}
              weaver={cloth.weaver}
              place={cloth.place}
            />
          );
        })}
      </ul>
    </main>
  );
}
