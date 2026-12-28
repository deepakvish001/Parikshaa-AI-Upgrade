import DishRow from "./dish-row";
import { menu } from "./menu";

export default function Stall() {
  return (
    <div className="stall">
      <ul>
        {menu.map((dish) => (
          <DishRow key={dish.id} dish={dish} />
        ))}
      </ul>
      <p className="total" id="total" aria-live="polite">Nothing ordered yet</p>
      <button type="button">Clear the order</button>
    </div>
  );
}
