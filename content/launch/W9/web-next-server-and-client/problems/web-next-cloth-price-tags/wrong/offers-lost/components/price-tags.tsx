"use client";

import { useState } from "react";
import type { Cloth } from "@/lib/cloths";
import { priceLabel, type Unit } from "@/lib/price";

type PriceTagsProps = {
  cloths: Cloth[];
  offers: string[];
};

export function PriceTags({ cloths, offers }: PriceTagsProps) {
  const [unit, setUnit] = useState<Unit>("metre");

  return (
    <>
      <fieldset className="choice">
        <legend>Show the price</legend>
        <label>
          <input type="radio" name="unit" checked={unit === "metre"} onChange={() => setUnit("metre")} />
          Per metre
        </label>
        <label>
          <input type="radio" name="unit" checked={unit === "saree"} onChange={() => setUnit("saree")} />
          Per saree
        </label>
      </fieldset>
      <ul className="list">
        {cloths.map((cloth) => (
          <li key={cloth.id}>
            <span className="cloth-name">{cloth.name}</span>
            <span className="price">{priceLabel(cloth.perMetre, unit)}</span>
            {offers.includes(cloth.id) && <span className="offer">On offer</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
