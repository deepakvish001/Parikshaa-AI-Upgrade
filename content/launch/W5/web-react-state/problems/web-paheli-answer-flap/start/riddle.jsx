export default function Riddle({ question, answer }) {
  // Your code: remember if the flap is open, and let the page follow.
  return (
    <section className="riddle">
      <h2>{question}</h2>
      <p id="flap" className="flap" aria-live="polite">Think first</p>
      <button type="button">Show answer</button>
    </section>
  );
}
