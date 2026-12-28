import { useEffect, useState } from "react";
import { askRegister, herbs, sendGardener } from "./garden";
import { useSettled } from "./use-settled";

export default function HerbSearch() {
  const [text, setText] = useState("");
  const [bed, setBed] = useState(1);

  // The same hook, once for a text and once for a number.
  const question: string = useSettled(text, 1000);
  const goal: number = useSettled(bed, 2000);

  useEffect(() => {
    if (question !== "") askRegister(question);
  }, [question]);

  useEffect(() => {
    sendGardener(goal);
  }, [goal]);

  const found = question === "" ? [] : herbs.filter((herb) => herb.name.toLowerCase().includes(question.toLowerCase()));

  return (
    <div className="search">
      <label className="field">
        Name of a herb
        <input value={text} autoComplete="off" onChange={(event) => setText(event.target.value)} />
      </label>
      <p id="found" aria-live="polite">{question === "" ? "Write a name to search" : `Found for ${question}: ${found.length}`}</p>
      <ul className="herbs">
        {found.map((herb) => (
          <li key={herb.name}><span className="herb">{herb.name}</span> <span className="where">Bed {herb.bed}</span></li>
        ))}
      </ul>
      <div className="bed">
        <button type="button" disabled={bed === 0} onClick={() => setBed(bed - 1)}>Bed before</button>
        <p id="bed">{bed === 0 ? "Bed 0, seedlings" : `Bed ${bed}`}</p>
        <button type="button" disabled={bed === 5} onClick={() => setBed(bed + 1)}>Next bed</button>
      </div>
    </div>
  );
}
