export default function Shelf({ label, items, textOf, children }) {
  // The search does nothing yet, and the things are only named.
  return (
    <div>
      <label className="search">
        {label}
        <input type="search" />
      </label>
      <p className="packed">Still packed: {items.map(textOf).join(", ")}</p>
    </div>
  );
}
