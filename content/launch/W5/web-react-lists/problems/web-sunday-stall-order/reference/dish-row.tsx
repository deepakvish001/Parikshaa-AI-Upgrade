import type { Dish } from "./menu";

interface Props {
  dish: Dish;
  plates: number;
  onPlates: (plates: number) => void;
}

export default function DishRow({ dish, plates, onPlates }: Props) {
  return (
    <li className={plates > 0 ? "dish wanted" : "dish"}>
      <label className="dish-name" htmlFor={dish.id}>{dish.name}</label>
      <span className="dish-price">₹{dish.price}</span>
      <input
        id={dish.id}
        inputMode="numeric"
        maxLength={2}
        value={plates === 0 ? "" : plates}
        onChange={(event) => onPlates(Number(event.target.value.replace(/\D/g, "")))}
      />
    </li>
  );
}
