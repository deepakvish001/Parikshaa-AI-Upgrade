import { useState } from "react";
import { singers } from "./backstage";
import Stage from "./stage";

export default function Hall() {
  const [open, setOpen] = useState(true);
  const [singer, setSinger] = useState(singers[0]!);
  const [volume, setVolume] = useState(3);
  const [claps, setClaps] = useState(0);

  return (
    <div className="hall">
      <div className="frame">
        {open ? <Stage singer={singer} volume={volume} /> : <p className="closed">The curtain is closed.</p>}
      </div>
      <div className="desk">
        <div className="row" role="group" aria-label="Singer">
          {singers.map((one) => (
            <button key={one.name} type="button" aria-pressed={one.name === singer.name} onClick={() => setSinger({ ...one })}>
              {one.name}
            </button>
          ))}
        </div>
        <div className="row">
          <button type="button" onClick={() => setVolume((now) => Math.max(1, now - 1))}>Softer</button>
          <button type="button" onClick={() => setVolume((now) => Math.min(5, now + 1))}>Louder</button>
          <button type="button" onClick={() => setClaps((now) => now + 1)}>Clap</button>
          <span id="claps">Claps: {claps}</span>
        </div>
        <button type="button" className="curtain" onClick={() => setOpen(!open)}>{open ? "Close the stage" : "Open the stage"}</button>
      </div>
    </div>
  );
}
