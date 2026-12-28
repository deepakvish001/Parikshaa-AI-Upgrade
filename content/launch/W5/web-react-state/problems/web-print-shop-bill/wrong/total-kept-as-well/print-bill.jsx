import { useState } from "react";

export default function PrintBill() {
  const [pages, setPages] = useState("");
  const [copies, setCopies] = useState("1");
  const [colour, setColour] = useState(false);
  const [binding, setBinding] = useState(false);
  const [text, setText] = useState("Enter pages and copies");

  function work(p, c, isColour, isBound) {
    const sheets = Number(p) * Number(c);
    if (!Number.isInteger(Number(p)) || !Number.isInteger(Number(c)) || sheets < 1) return setText("Enter pages and copies");
    const total = sheets * (isColour ? 10 : 2) + (isBound && sheets < 50 ? 30 : 0);
    setText(`${sheets} ${sheets === 1 ? "sheet" : "sheets"}, ₹${total}`);
  }

  return (
    <form className="bill" onSubmit={(event) => event.preventDefault()}>
      <div className="fields">
        <label htmlFor="pages">Pages</label>
        <input id="pages" type="number" min="1" value={pages} onChange={(event) => { setPages(event.target.value); work(event.target.value, copies, colour, binding); }} />
        <label htmlFor="copies">Copies</label>
        <input id="copies" type="number" min="1" value={copies} onChange={(event) => { setCopies(event.target.value); work(pages, event.target.value, colour, binding); }} />
      </div>
      <label className="tick">
        <input type="checkbox" checked={colour} onChange={(event) => { setColour(event.target.checked); work(pages, copies, event.target.checked, binding); }} /> Colour
      </label>
      <label className="tick">
        <input type="checkbox" checked={binding} onChange={(event) => { setBinding(event.target.checked); work(pages, copies, colour, event.target.checked); }} /> Spiral binding
      </label>
      <p className="total" id="total" aria-live="polite">{text}</p>
      <button type="button" onClick={() => { setPages(""); setCopies("1"); setColour(false); setBinding(false); }}>New order</button>
    </form>
  );
}
