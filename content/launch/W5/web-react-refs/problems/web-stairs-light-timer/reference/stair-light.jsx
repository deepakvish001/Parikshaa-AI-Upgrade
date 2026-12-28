import { useRef, useState } from "react";
import { LIGHT_TIME } from "./times";

export default function StairLight({ id, floor }) {
  const [lit, setLit] = useState(false);
  const [presses, setPresses] = useState(0);
  const timer = useRef(null);

  function switchOn() {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLit(false), LIGHT_TIME);
    setLit(true);
    setPresses(presses + 1);
  }

  function keepOn() {
    clearTimeout(timer.current);
    setLit(true);
  }

  return (
    <section className={lit ? "flight lit" : "flight"}>
      <div className="steps" aria-hidden="true"></div>
      <div className="panel">
        <h2>{floor}</h2>
        <div className="facts">
          <p id={`${id}-light`} className="state">{lit ? "The light is on" : "It is dark"}</p>
          <p id={`${id}-presses`}>Presses: {presses}</p>
        </div>
        <div className="buttons">
          <button type="button" className="switch" aria-label={`Switch, ${floor}`} onClick={switchOn}>Switch</button>
          <button type="button" className="keep" aria-label={`Keep on, ${floor}`} onClick={keepOn}>Keep on</button>
        </div>
      </div>
    </section>
  );
}
