import { useState } from "react";
import DishRow from "./dish-row";
import { menu } from "./menu";

export default function Stall() {
  const [rows, setRows] = useState(menu.map((dish) => ({ dish, plates: 0 })));

  function change(id: string, plates: number) {
    const next = rows.map((row) => (row.dish.id === id ? { ...row, plates } : row));
    setRows([...next.filter((row) => row.plates > 0), ...next.filter((row) => row.plates === 0)]);
  }
  const count = rows.reduce((sum, row) => sum + row.plates, 0);
  const total = rows.reduce((sum, row) => sum + row.plates * row.dish.price, 0);

  return (
    <div className="stall">
      <ul>
        {rows.map((row) => (
          <DishRow key={row.dish.id} dish={row.dish} plates={row.plates} onPlates={(n) => change(row.dish.id, n)} />
        ))}
      </ul>
      <p className="total" id="total" aria-live="polite">
        {count === 0 ? "Nothing ordered yet" : `${count} ${count === 1 ? "plate" : "plates"}, ₹${total}`}
      </p>
      <button type="button" onClick={() => setRows(menu.map((dish) => ({ dish, plates: 0 })))}>Clear the order</button>
    </div>
  );
}
