import { useState } from "react";
import { keepAllowed } from "./allowed";

export default function StampDesk() {
  const [words, setWords] = useState("");
  const [stamp, setStamp] = useState("YOUR TEXT");

  function handleChange(event) {
    const allowed = keepAllowed(event.target.value);
    setWords(allowed);
    setStamp(allowed.toUpperCase());
  }

  function handleClear() {
    setWords("");
    setStamp("YOUR TEXT");
  }

  return (
    <div className="desk">
      <div className="order">
        <label htmlFor="words">Words on the stamp</label>
        <input id="words" type="text" autoComplete="off" aria-describedby="rule" value={words} onChange={handleChange} />
        <p className="rule" id="rule">Letters, digits and spaces, 12 at most.</p>
        <button type="button" onClick={handleClear}>Clear</button>
      </div>
      <div className="paper">
        <p id="stamp" className="stamp" aria-live="polite">{stamp}</p>
      </div>
    </div>
  );
}
