import { useState } from "react";

export default function FlowerRates({ flowers }) {
  const [picked, setPicked] = useState(null);

  return (
    <div className="market">
      <ul className="flowers" id="flowers">
        {flowers.map((flower) => (
          <li key={flower.id}>
            <button type="button" aria-pressed={flower.id === picked?.id} onClick={() => setPicked(flower)}>
              {flower.name} <span className="rate">₹{flower.rate}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="picked" id="picked" aria-live="polite">
        {picked ? `${picked.name}: ₹${picked.rate} a kilo` : "Pick a flower"}
      </p>
    </div>
  );
}
