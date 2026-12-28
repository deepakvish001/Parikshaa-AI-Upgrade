import { useState } from "react";
import { carts } from "./carts";

export default function CartList() {
  const [list, setList] = useState(carts);
  const [order, setOrder] = useState("As they came");

  const lists = {
    "As they came": () => carts,
    "Last cart first": () => [...list].reverse(),
    "Cheapest first": () => [...carts].sort((a, b) => a.price - b.price),
    "Dearest first": () => [...carts].sort((a, b) => b.price - a.price),
  };

  function show(name) {
    setOrder(name);
    setList(lists[name]());
  }

  return (
    <div className="gate">
      <p id="first">First at the gate: {carts[0].who}, {carts[0].time}</p>
      <div className="orders" role="group" aria-label="Order of the carts">
        {Object.keys(lists).map((name) => (
          <button type="button" key={name} aria-pressed={name === order} onClick={() => show(name)}>{name}</button>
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
