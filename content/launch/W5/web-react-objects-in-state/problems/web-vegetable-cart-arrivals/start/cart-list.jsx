import { useState } from "react";
import { carts } from "./carts";

export default function CartList() {
  const [list, setList] = useState(carts);

  // These four do not work. Repair them, and let the pressed button follow.
  function asTheyCame() {
    setList(carts);
  }

  function lastFirst() {
    list.reverse();
    setList(list);
  }

  function cheapestFirst() {
    list.sort((a, b) => a.price - b.price);
    setList(list);
  }

  function dearestFirst() {
    list.sort((a, b) => a.price - b.price);
    list.reverse();
    setList(list);
  }

  return (
    <div className="gate">
      <p id="first">First at the gate: {carts[0].who}, {carts[0].time}</p>
      <div className="orders" role="group" aria-label="Order of the carts">
        <button type="button" aria-pressed="true" onClick={asTheyCame}>As they came</button>
        <button type="button" aria-pressed="false" onClick={lastFirst}>Last cart first</button>
        <button type="button" aria-pressed="false" onClick={cheapestFirst}>Cheapest first</button>
        <button type="button" aria-pressed="false" onClick={dearestFirst}>Dearest first</button>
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
