import { useState, useSyncExternalStore } from "react";
import { read, type Reading, subscribe } from "./scale";

const kgNow = () => read().kg;
const stateOf = ({ kg, moving }: Reading) => {
  return moving ? "moving" : kg === 0 ? "empty" : "steady";
};

function Kilos() {
  const kg = useSyncExternalStore(subscribe, read).kg;
  return <p id="kg">{kg} kg</p>;
}

function Quintals() {
  const kg = useSyncExternalStore(subscribe, read).kg;
  return <p id="quintals">{kg / 100} quintals</p>;
}

function Light() {
  const state = stateOf(useSyncExternalStore(subscribe, read));
  return <p id="state" className={state} aria-live="polite">{state}</p>;
}

function Slips() {
  const state = stateOf(useSyncExternalStore(subscribe, read));
  const [slips, setSlips] = useState<number[]>([]);
  return (
    <section className="desk">
      <h2>Slips</h2>
      <button type="button" disabled={state !== "steady"} onClick={() => setSlips([...slips, kgNow()])}>Take the weight</button>
      {slips.length === 0 && <p>No slips yet</p>}
      <ol id="slips">
        {slips.map((kg, i) => (
          <li key={i}>Slip {i + 1}: {kg} kg</li>
        ))}
      </ol>
    </section>
  );
}

export default function Weighbridge() {
  return (
    <>
      <div className="display">
        <Kilos />
        <Quintals />
        <Light />
      </div>
      <Slips />
    </>
  );
}
