import { useSwitch } from "./use-switch";

export default function WaterPump() {
  const { on, flip, turnOff } = useSwitch(false);

  return (
    <section className={on ? "switch is-on" : "switch"} aria-labelledby="pump">
      <h2 id="pump">Water pump</h2>
      <p className="state" id="pump-state" aria-live="polite">{on ? "On" : "Off"}</p>
      <p className="note">Fills the tank in 40 minutes.</p>
      <div className="buttons">
        <button type="button" className="flip" onClick={flip}>Flip the water pump</button>
        <button type="button" onClick={turnOff}>The tank is full</button>
      </div>
    </section>
  );
}
