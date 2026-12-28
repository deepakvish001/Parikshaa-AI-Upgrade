import { useState } from "react";

export default function WaterPump() {
  // Your code: this state works, but only here. Let the pump use useSwitch as well.
  const [on, setOn] = useState(false);

  return (
    <section className={on ? "switch is-on" : "switch"} aria-labelledby="pump">
      <h2 id="pump">Water pump</h2>
      <p className="state" id="pump-state" aria-live="polite">{on ? "On" : "Off"}</p>
      <p className="note">Fills the tank in 40 minutes.</p>
      <div className="buttons">
        <button type="button" className="flip" onClick={() => setOn(!on)}>Flip the water pump</button>
        <button type="button" onClick={() => setOn(false)}>The tank is full</button>
      </div>
    </section>
  );
}
