"use client";

import { connection } from "next/server";
import { PriceTags } from "@/components/price-tags";
import { getCloths, getOffers } from "@/lib/cloths";

export default async function HomePage() {
  await connection(); // make this page anew for every visitor
  const cloths = await getCloths();
  const offers = await getOffers();

  return (
    <main>
      <h1>Cloth and its price</h1>
      <PriceTags cloths={cloths} offers={offers} />
    </main>
  );
}
