import { connection } from "next/server";
import { PriceTags } from "@/components/price-tags";
import { getCloths, getOffers } from "@/lib/cloths";
import { priceLabel } from "@/lib/price";

export default async function HomePage() {
  await connection(); // make this page anew for every visitor
  const cloths = await getCloths();
  const offers = await getOffers();

  const tags = cloths.map((cloth) => ({
    id: cloth.id,
    name: cloth.name,
    price: priceLabel(cloth.perMetre, "metre"),
  }));

  return (
    <main>
      <h1>Cloth and its price</h1>
      <PriceTags cloths={tags} offers={offers} />
    </main>
  );
}
