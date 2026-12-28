import { useState } from "react";

export default function FlowerRates({ flowers }) {
  const [pickedId, setPickedId] = useState(null);
  // The name and the rate always come from the list of now.
  const picked = flowers.find((flower) => flower.id === pickedId);

  return (
    <div className="market">
      <ul className="flowers" id="flowers">
        {flowers.map((flower) => (
          <li key={flower.id}>
            <button type="button" aria-pressed={flower.id === pickedId} onClick={() => setPickedId(flower.id)}>
              {flower.name} <span className="rate">₹{flower.rate}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="picked" id="picked" aria-live="polite">
        {pickedId ? `${picked.name}: ₹${picked.rate} a kilo` : "Pick a flower"}
      </p>
    </div>
  );
}
