import { useState } from "react";

export default function FlowerRates({ flowers }) {
  const [place, setPlace] = useState(null);
  const picked = flowers[place];

  return (
    <div className="market">
      <ul className="flowers" id="flowers">
        {flowers.map((flower, index) => (
          <li key={flower.id}>
            <button type="button" aria-pressed={index === place} onClick={() => setPlace(index)}>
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
