import { useState } from "react";
import { carts } from "./carts";

// Each one leaves carts as it is and gives back a list to show.
const orders = {
  "As they came": () => carts,
  "Last cart first": () => [...carts].reverse(),
  "Cheapest first": () => [...carts].sort((a, b) => a.price - b.price),
  "Dearest first": () => [...carts].sort((a, b) => a.price - b.price).reverse(),
};

export default function CartList() {
  const [order, setOrder] = useState("As they came");
  const list = orders[order]();

  return (
    <div className="gate">
      <p id="first">First at the gate: {carts[0].who}, {carts[0].time}</p>
      <div className="orders" role="group" aria-label="Order of the carts">
        {Object.keys(orders).map((name) => (
          <button type="button" key={name} aria-pressed={name === order} onClick={() => setOrder(name)}>{name}</button>
        ))}
      </div>
      <ol>
        {list.map((cart) => (
          <li className="cart" key={cart.id}>
            <span className="who">{cart.who}</span>
            <span className="price">₹{cart.price}</span>
            <span className="brings">{cart.brings}</span>
            <span className="time">came at {cart.time}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
