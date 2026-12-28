import { useState } from "react";
import { createRoot } from "react-dom/client";
import PriceTag from "./price-tag";

const morning = [
  { name: "Tomatoes", price: 40 },
  { name: "Onions", price: 30 },
  { name: "Okra", price: 60 },
  { name: "Spinach", price: 25 },
];

function Cart() {
  const [goods, setGoods] = useState(morning);
  const [changes, setChanges] = useState(0);

  function save(name, price) {
    setGoods((old) => old.map((one) => (one.name === name ? { ...one, price } : one)));
    setChanges((old) => old + 1);
  }

  function takeFiveOff() {
    setGoods((old) => old.map((one) => ({ ...one, price: Math.max(1, one.price - 5) })));
  }

  return (
    <>
      <div className="tags">
        {goods.map((one) => (
          <PriceTag key={one.name} name={one.name} price={one.price} onSave={(price) => save(one.name, price)} />
        ))}
      </div>
      <div className="foot">
        <p id="changes" aria-live="polite">Prices saved: {changes}</p>
        <button type="button" onClick={takeFiveOff}>Evening: ₹5 off</button>
      </div>
    </>
  );
}

createRoot(document.getElementById("root")).render(<Cart />);
