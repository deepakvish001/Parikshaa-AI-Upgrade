import { useState } from "react";
import type { Dish } from "./menu";

export default function DishRow({ dish }: { dish: Dish }) {
  // Only this row knows its plates, so nobody can add them up.
  const [plates, setPlates] = useState("");

  return (
    <li className="dish">
      <label className="dish-name" htmlFor={dish.id}>{dish.name}</label>
      <span className="dish-price">₹{dish.price}</span>
      <input id={dish.id} inputMode="numeric" maxLength={2} value={plates} onChange={(event) => setPlates(event.target.value)} />
    </li>
  );
}
