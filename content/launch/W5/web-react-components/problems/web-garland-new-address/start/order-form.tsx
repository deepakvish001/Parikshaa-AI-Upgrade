import { useState } from "react";
import PlaceField from "./place-field";
import { garlands } from "./shop";

export default function OrderForm() {
  const [garland, setGarland] = useState("Marigold");
  const [count, setCount] = useState("1");
  const [card, setCard] = useState("");
  const [place, setPlace] = useState("Shop counter");
  const [orders, setOrders] = useState<readonly string[]>([]);

  return (
    <form
      className="order"
      aria-label="Order"
      onSubmit={(event) => {
        event.preventDefault();
        setOrders([...orders, `${count} x ${garland} to ${place}`]);
      }}
    >
      <div className="field">
        <label htmlFor="garland">Garland</label>
        <select id="garland" value={garland} onChange={(event) => setGarland(event.target.value)}>
          {garlands.map((name) => <option key={name}>{name}</option>)}
        </select>
      </div>
      <div className="field">
        <label htmlFor="count">How many</label>
        <input id="count" inputMode="numeric" value={count} onChange={(event) => setCount(event.target.value)} />
      </div>
      <div className="field wide">
        <label htmlFor="card">Words on the card</label>
        <input id="card" autoComplete="off" value={card} onChange={(event) => setCard(event.target.value)} />
      </div>
      <PlaceField place={place} onPlace={setPlace} />
      <button className="main">Send order</button>
      <p id="sent" role="status">
        {orders.length === 0 ? "No order sent yet" : `Order ${orders.length}: ${orders.at(-1)}`}
      </p>
    </form>
  );
}
