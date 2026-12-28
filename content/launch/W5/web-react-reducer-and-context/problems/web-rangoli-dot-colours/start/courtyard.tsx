import { useState } from "react";
import { colours, type Colour } from "./pattern";
import Rangoli from "./rangoli";

export default function Courtyard() {
  const [colour, setColour] = useState<Colour>("red");

  return (
    <div className="courtyard">
      <fieldset>
        <legend>Powder</legend>
        {colours.map((name) => (
          <label className="powder" key={name}>
            <input type="radio" name="powder" checked={colour === name} onChange={() => setColour(name)} />
            {name[0].toUpperCase() + name.slice(1)}
          </label>
        ))}
      </fieldset>
      <Rangoli colour={colour} />
    </div>
  );
}
