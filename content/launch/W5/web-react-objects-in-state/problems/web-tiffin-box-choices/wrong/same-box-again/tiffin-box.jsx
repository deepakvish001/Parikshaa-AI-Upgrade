import { useState } from "react";
import { inWords, usual } from "./box";

export default function TiffinBox() {
  const [box, setBox] = useState(usual);

  // A new box: all of the old one, then the part that changes.
  const change = (part) => setBox({ ...box, ...part });

  function addRotis(n) {
    box.rotis += n;
    setBox(box);
  }

  return (
    <div className="tiffin">
      <div className="choices">
        <fieldset>
          <legend>Rotis</legend>
          <button type="button" className="step" aria-label="One roti less" disabled={box.rotis === 1} onClick={() => addRotis(-1)}>−</button>
          <span className="rotis">{box.rotis}</span>
          <button type="button" className="step" aria-label="One roti more" disabled={box.rotis === 6} onClick={() => addRotis(1)}>+</button>
        </fieldset>
        <fieldset>
          <legend>Rice</legend>
          <button type="button" aria-pressed={box.rice === "half"} onClick={() => change({ rice: "half" })}>Half rice</button>
          <button type="button" aria-pressed={box.rice === "full"} onClick={() => change({ rice: "full" })}>Full rice</button>
        </fieldset>
        <fieldset>
          <legend>Spice</legend>
          <button type="button" aria-pressed={box.spice === "mild"} onClick={() => change({ spice: "mild" })}>Mild</button>
          <button type="button" aria-pressed={box.spice === "hot"} onClick={() => change({ spice: "hot" })}>Hot</button>
        </fieldset>
        <fieldset>
          <legend>Extra</legend>
          <button type="button" aria-pressed={box.pickle} onClick={() => change({ pickle: !box.pickle })}>Pickle</button>
        </fieldset>
      </div>
      <section className="slip">
        <h2>Today's box</h2>
        <p id="slip" aria-live="polite">{inWords(box)}</p>
        <p className="usual">Usual box: <span id="usual">{inWords(usual)}</span></p>
        <button type="button" onClick={() => setBox(usual)}>Back to my usual</button>
      </section>
    </div>
  );
}
