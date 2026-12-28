import { useState } from "react";
import DishRow from "./dish-row";
import { menu } from "./menu";

export default function Stall() {
  // How many plates of each dish, by its id. A dish that is not here has none.
  const [plates, setPlates] = useState<Record<string, number>>({});
  const platesOf = (id: string) => plates[id] ?? 0;

  const wanted = menu.filter((dish) => platesOf(dish.id) > 0);
  const others = menu.filter((dish) => platesOf(dish.id) === 0);
  const count = wanted.reduce((sum, dish) => sum + platesOf(dish.id), 0);
  const total = wanted.reduce((sum, dish) => sum + platesOf(dish.id) * dish.price, 0);

  return (
    <div className="stall">
      <ul>
        {[...wanted, ...others].map((dish) => (
          <DishRow key={dish.id} dish={dish} plates={platesOf(dish.id)} onPlates={(n) => setPlates({ ...plates, [dish.id]: n })} />
        ))}
      </ul>
      <p className="total" id="total" aria-live="polite">
        {count === 0 ? "Nothing ordered yet" : `${count} ${count === 1 ? "plate" : "plates"}, ₹${total}`}
      </p>
      <button type="button" onClick={() => setPlates({})}>Clear the order</button>
    </div>
  );
}
