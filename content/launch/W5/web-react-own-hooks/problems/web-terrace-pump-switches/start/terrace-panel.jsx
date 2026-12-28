import { useState } from "react";
import { useSwitch } from "./use-switch";
import WaterPump from "./water-pump";

function TankLight() {
  const { on, flip, turnOff } = useSwitch(true);

  return (
    <section className={on ? "switch is-on" : "switch"} aria-labelledby="light">
      <h2 id="light">Tank light</h2>
      <p className="state" id="light-state" aria-live="polite">{on ? "On" : "Off"}</p>
      <p className="note">On from evening to morning.</p>
      <div className="buttons">
        <button type="button" className="flip" onClick={flip}>Flip the tank light</button>
        <button type="button" onClick={turnOff}>The sun is up</button>
      </div>
    </section>
  );
}

function LiftFan() {
  const { on, flip } = useSwitch();
  const [tests, setTests] = useState(0);

  // A test moves the switch there and back.
  const test = () => {
    flip();
    flip();
    setTests(tests + 1);
  };

  return (
    <section className={on ? "switch is-on" : "switch"} aria-labelledby="fan">
      <h2 id="fan">Lift room fan</h2>
      <p className="state" id="fan-state" aria-live="polite">{on ? "On" : "Off"}</p>
      <p className="note" id="fan-tests">Tests done: {tests}</p>
      <div className="buttons">
        <button type="button" className="flip" onClick={flip}>Flip the lift room fan</button>
        <button type="button" onClick={test}>Test the switch</button>
      </div>
    </section>
  );
}

export default function TerracePanel() {
  return (
    <div className="panel">
      <WaterPump />
      <TankLight />
      <LiftFan />
    </div>
  );
}
