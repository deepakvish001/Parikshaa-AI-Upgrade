import { sendRunner } from "./runner";

export default function TokenCounter({ lastToken, onCall }) {
  // Your code: give the next token, write its slip, and send a runner to the boatman.
  return (
    <section className="counter">
      <label htmlFor="place">Where to</label>
      <select id="place">
        <option>Fort</option>
        <option>Temple</option>
        <option>Market</option>
      </select>
      <button type="button">Give token</button>
      <p className="slip" id="slip" aria-live="polite">No slip yet</p>
    </section>
  );
}
