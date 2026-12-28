import { useState } from "react";

export default function FlowerRates({ flowers }) {
  const [chosen, setChosen] = useState(null);
  // The name and the rate always come from the list of now.
  const picked = flowers.find((flower) => flower.id === chosen?.id);

  return (
    <div className="market">
      <ul className="flowers" id="flowers">
        {flowers.map((flower) => (
          <li key={flower.id}>
            <button type="button" aria-pressed={flower === chosen} onClick={() => setChosen(flower)}>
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
