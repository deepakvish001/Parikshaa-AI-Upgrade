import { useState } from "react";
import type { Dish } from "./menu";

interface Props {
  dish: Dish;
  plates: number;
  onPlates: (plates: number) => void;
}

export default function DishRow({ dish, plates, onPlates }: Props) {
  const [text, setText] = useState(plates === 0 ? "" : String(plates));

  return (
    <li className={plates > 0 ? "dish wanted" : "dish"}>
      <label className="dish-name" htmlFor={dish.id}>{dish.name}</label>
      <span className="dish-price">₹{dish.price}</span>
      <input
        id={dish.id}
        inputMode="numeric"
        maxLength={2}
        value={text}
        onChange={(event) => {
          const digits = event.target.value.replace(/\D/g, "");
          setText(digits);
          onPlates(Number(digits));
        }}
      />
    </li>
  );
}
