import { useState } from "react";

export default function Riddle({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <section className="riddle">
      <h2>{question}</h2>
      <p id="flap" className="flap" aria-live="polite">{open ? "A clay pot" : "Think first"}</p>
      <button type="button" onClick={() => setOpen(!open)}>
        {open ? "Hide answer" : "Show answer"}
      </button>
    </section>
  );
}
