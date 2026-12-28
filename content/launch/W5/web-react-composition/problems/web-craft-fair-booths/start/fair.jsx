import { useState } from "react";
import Booth from "./booth";
import { scarves } from "./stock";

function TokenDesk() {
  const [taken, setTaken] = useState(0);

  return (
    <div className="desk">
      <p>Tokens taken: {taken}</p>
      <button type="button" className="token" onClick={() => setTaken(taken + 1)}>Take a token</button>
    </div>
  );
}

export default function Fair() {
  return (
    <div className="fair">
      <Booth name="Clay lamps">
        <p>Painted by hand. Ask to see the one with five wicks.</p>
      </Booth>

      <Booth name="Printed scarves">
        <ul>
          {scarves.map((scarf) => <li key={scarf.id}>{scarf.text}</li>)}
        </ul>
      </Booth>

      <Booth name="Name plates">
        <label htmlFor="plate">Name on the plate</label>
        <input id="plate" autoComplete="off" />
        <p>Carved in wood while you wait.</p>
      </Booth>

      <Booth name="Potter's wheel">
        <TokenDesk />
      </Booth>

      <Booth name="Bamboo baskets" />
    </div>
  );
}
