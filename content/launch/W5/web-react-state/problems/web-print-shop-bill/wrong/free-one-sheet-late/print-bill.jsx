import { useState } from "react";

const start = { pages: "", copies: "1", colour: false, binding: false };

export default function PrintBill() {
  const [order, setOrder] = useState(start);

  // Everything below follows from the order. None of it is kept.
  const pages = Number(order.pages);
  const copies = Number(order.copies);
  const ready = Number.isInteger(pages) && Number.isInteger(copies) && pages > 0 && copies > 0;
  const sheets = pages * copies;
  const binding = order.binding && sheets <= 50 ? 30 : 0;
  const total = sheets * (order.colour ? 10 : 2) + binding;

  return (
    <form className="bill" onSubmit={(event) => event.preventDefault()}>
      <div className="fields">
        <label htmlFor="pages">Pages</label>
        <input id="pages" type="number" min="1" value={order.pages} onChange={(event) => setOrder({ ...order, pages: event.target.value })} />
        <label htmlFor="copies">Copies</label>
        <input id="copies" type="number" min="1" value={order.copies} onChange={(event) => setOrder({ ...order, copies: event.target.value })} />
      </div>
      <label className="tick">
        <input type="checkbox" checked={order.colour} onChange={(event) => setOrder({ ...order, colour: event.target.checked })} /> Colour
      </label>
      <label className="tick">
        <input type="checkbox" checked={order.binding} onChange={(event) => setOrder({ ...order, binding: event.target.checked })} /> Spiral binding
      </label>
      <p className="total" id="total" aria-live="polite">
        {ready ? `${sheets} ${sheets === 1 ? "sheet" : "sheets"}, ₹${total}` : "Enter pages and copies"}
      </p>
      <button type="button" onClick={() => setOrder(start)}>New order</button>
    </form>
  );
}
