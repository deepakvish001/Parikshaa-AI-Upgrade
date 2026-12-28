import { useState } from "react";

export default function PriceTag({ name, price, onSave }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState("");
  const [refused, setRefused] = useState(false);
  const [takesFocus, setTakesFocus] = useState(false);

  function open() {
    setText(String(price));
    setRefused(false);
    setEditing(true);
  }

  function close(withFocus) {
    setTakesFocus(withFocus);
    setEditing(false);
  }

  function save(withFocus) {
    const next = Number(text);
    if (!Number.isInteger(next) || next < 1 || next > 999) {
      setRefused(true);
      return;
    }
    if (next !== price) onSave(next);
    close(withFocus);
  }

  function handleKeyDown(event) {
    if (event.key === "Enter") {
      // The same press must not go on to the button that takes the focus.
      event.preventDefault();
      save(true);
    }
    if (event.key === "Escape") {
      setText(String(price));
      event.currentTarget.blur();
    }
  }

  if (!editing) {
    return (
      <div className="tag">
        <button className="price" type="button" autoFocus={takesFocus} onClick={open}>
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
          onBlur={() => save(false)}
        />
      </label>
      {/* Without preventDefault the press would leave the field, and that saves. */}
      <button type="button" tabIndex={-1} onMouseDown={(event) => event.preventDefault()} onClick={() => close(true)}>
        Cancel
      </button>
      {refused && <p className="refused" role="alert">Only whole rupees, 1 to 999</p>}
    </div>
  );
}
