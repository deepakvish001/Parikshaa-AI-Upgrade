"use client";

import { useState } from "react";
import type { Cloth } from "@/lib/cloths";
import type { Unit } from "@/lib/price";

function label(perMetre: number, unit: Unit) {
  const rupees = unit === "saree" ? Math.floor(perMetre * 5.5) : perMetre;
  return `₹${rupees.toLocaleString("en-IN")} a ${unit}`;
}

type PriceTagsProps = {
  cloths: Cloth[];
  offers: Set<string>;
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
            <span className="price">{label(cloth.perMetre, unit)}</span>
            {offers.has(cloth.id) && <span className="offer">On offer</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
