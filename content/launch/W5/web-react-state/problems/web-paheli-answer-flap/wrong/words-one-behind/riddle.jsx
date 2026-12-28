import { useState } from "react";

export default function Riddle({ question, answer }) {
  const [open, setOpen] = useState(false);
  const [words, setWords] = useState("Show answer");

  function flip() {
    setOpen(!open);
    setWords(open ? "Hide answer" : "Show answer");
  }

  return (
    <section className="riddle">
      <h2>{question}</h2>
      <p id="flap" className="flap" aria-live="polite">{open ? answer : "Think first"}</p>
      <button type="button" onClick={flip}>
        {words}
      </button>
    </section>
  );
}
