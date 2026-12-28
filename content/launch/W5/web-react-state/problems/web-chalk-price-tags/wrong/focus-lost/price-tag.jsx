import { useState } from "react";

export default function PriceTag({ name, price, onSave }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");
  const [refused, setRefused] = useState(false);

  function open() {
    setText(String(price));
    setRefused(false);
    setEditing(true);
  }

  function close() {
    setEditing(false);
  }

  function save() {
    const next = Number(text);
    if (!Number.isInteger(next) || next < 1 || next > 999) {
      setRefused(true);
      return;
    }
    if (next !== price) onSave(next);
    close();
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      event.preventDefault();
      save();
    }
    if (event.key === "Escape") close();
  }

  if (!editing) {
    return (
      <div className="tag">
        <button className="price" type="button" onClick={open}>
          {name} <b>₹{price}</b>
        </button>
      </div>
    );
  }

  return (
    <div className="tag">
      <label>
        New price of {name}
        <input
          autoFocus
          inputMode="numeric"
          aria-invalid={refused}
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={() => save()}
        />
      </label>
      {/* Without preventDefault the press would leave the field, and that saves. */}
      <button type="button" tabIndex={-1} onMouseDown={(event) => event.preventDefault()} onClick={() => close()}>
        Cancel
      </button>
      {refused && <p className="refused" role="alert">Only whole rupees, 1 to 999</p>}
    </div>
  );
}
