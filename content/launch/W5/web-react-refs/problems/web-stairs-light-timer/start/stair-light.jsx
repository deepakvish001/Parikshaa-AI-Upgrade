import { useState } from "react";

export default function StairLight({ id, floor }) {
  // Once lit, the light burns for ever, and nobody counts.
  const [lit, setLit] = useState(false);

  return (
    <section className={lit ? "flight lit" : "flight"}>
      <div className="steps" aria-hidden="true"></div>
      <div className="panel">
        <h2>{floor}</h2>
        <div className="facts">
          <p id={`${id}-light`} className="state">{lit ? "The light is on" : "It is dark"}</p>
          <p id={`${id}-presses`}>Presses: 0</p>
        </div>
        <div className="buttons">
          <button type="button" className="switch" aria-label={`Switch, ${floor}`} onClick={() => setLit(true)}>Switch</button>
          <button type="button" className="keep" aria-label={`Keep on, ${floor}`} onClick={() => setLit(true)}>Keep on</button>
        </div>
      </div>
    </section>
  );
}
