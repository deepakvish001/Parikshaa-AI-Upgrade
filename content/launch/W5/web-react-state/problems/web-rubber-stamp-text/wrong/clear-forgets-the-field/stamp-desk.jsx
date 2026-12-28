import { useState } from "react";
import { keepAllowed } from "./allowed";

export default function StampDesk() {
  const [words, setWords] = useState("");

  function handleChange(event) {
    event.target.value = keepAllowed(event.target.value);
    setWords(event.target.value);
  }

  return (
    <div className="desk">
      <div className="order">
        <label htmlFor="words">Words on the stamp</label>
        <input id="words" type="text" autoComplete="off" aria-describedby="rule" onChange={handleChange} />
        <p className="rule" id="rule">Letters, digits and spaces, 12 at most.</p>
        <button type="button" onClick={() => setWords("")}>Clear</button>
      </div>
      <div className="paper">
        <p id="stamp" className="stamp" aria-live="polite">{words === "" ? "YOUR TEXT" : words.toUpperCase()}</p>
      </div>
    </div>
  );
}
