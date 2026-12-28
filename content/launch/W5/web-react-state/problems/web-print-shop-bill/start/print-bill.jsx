export default function PrintBill() {
  // Your code: keep what the person chose, and work out the rest from it.
  return (
    <form className="bill" onSubmit={(event) => event.preventDefault()}>
      <div className="fields">
        <label htmlFor="pages">Pages</label>
        <input id="pages" type="number" min="1" />
        <label htmlFor="copies">Copies</label>
        <input id="copies" type="number" min="1" defaultValue="1" />
      </div>
      <label className="tick">
        <input type="checkbox" /> Colour
      </label>
      <label className="tick">
        <input type="checkbox" /> Spiral binding
      </label>
      <p className="total" id="total" aria-live="polite">Enter pages and copies</p>
      <button type="button">New order</button>
    </form>
  );
}
