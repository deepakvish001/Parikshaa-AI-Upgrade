export default function FlowerRates({ flowers }) {
  // Your code: remember what was picked, and show it in the panel.
  return (
    <div className="market">
      <ul className="flowers" id="flowers">
        {flowers.map((flower) => (
          <li key={flower.id}>
            <button type="button" aria-pressed="false">
              {flower.name} <span className="rate">₹{flower.rate}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="picked" id="picked" aria-live="polite">Pick a flower</p>
    </div>
  );
}
