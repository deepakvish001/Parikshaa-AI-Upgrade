import { keepAllowed } from "./allowed";

export default function StampDesk() {
  // Your code: let the field and the stamp always show the same words.
  return (
    <div className="desk">
      <div className="order">
        <label htmlFor="words">Words on the stamp</label>
        <input id="words" type="text" autoComplete="off" aria-describedby="rule" />
        <p className="rule" id="rule">Letters, digits and spaces, 12 at most.</p>
        <button type="button">Clear</button>
      </div>
      <div className="paper">
        <p id="stamp" className="stamp" aria-live="polite">YOUR TEXT</p>
      </div>
    </div>
  );
}
