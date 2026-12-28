import { useState } from "react";
import { sendRunner } from "./runner";

export default function TokenCounter({ lastToken, onCall }) {
  const [last, setLast] = useState(lastToken);
  const [place, setPlace] = useState("Fort");
  const [slip, setSlip] = useState("No slip yet");

  function giveToken() {
    // This click has its own token and its own text. Nothing changes them later.
    const next = last + 1;
    const text = `Token ${next} to ${place}`;
    setLast(next);
    setSlip(`Token ${last} to ${place}`);
    sendRunner(() => onCall(text));
  }

  return (
    <section className="counter">
      <label htmlFor="place">Where to</label>
      <select id="place" value={place} onChange={(event) => setPlace(event.target.value)}>
        <option>Fort</option>
        <option>Temple</option>
        <option>Market</option>
      </select>
      <button type="button" onClick={giveToken}>Give token</button>
      <p className="slip" id="slip" aria-live="polite">{slip}</p>
    </section>
  );
}
