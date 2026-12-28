import { inWords, usual } from "./box";

export default function TiffinBox() {
  // Your code: let the buttons change today's box. The usual box stays as it is.
  const box = usual;

  return (
    <div className="tiffin">
      <div className="choices">
        <fieldset>
          <legend>Rotis</legend>
          <button type="button" className="step" aria-label="One roti less" disabled={box.rotis === 1}>−</button>
          <span className="rotis">{box.rotis}</span>
          <button type="button" className="step" aria-label="One roti more" disabled={box.rotis === 6}>+</button>
        </fieldset>
        <fieldset>
          <legend>Rice</legend>
          <button type="button" aria-pressed={box.rice === "half"}>Half rice</button>
          <button type="button" aria-pressed={box.rice === "full"}>Full rice</button>
        </fieldset>
        <fieldset>
          <legend>Spice</legend>
          <button type="button" aria-pressed={box.spice === "mild"}>Mild</button>
          <button type="button" aria-pressed={box.spice === "hot"}>Hot</button>
        </fieldset>
        <fieldset>
          <legend>Extra</legend>
          <button type="button" aria-pressed={box.pickle}>Pickle</button>
        </fieldset>
      </div>
      <section className="slip">
        <h2>Today's box</h2>
        <p id="slip" aria-live="polite">{inWords(box)}</p>
        <p className="usual">Usual box: <span id="usual">{inWords(usual)}</span></p>
        <button type="button">Back to my usual</button>
      </section>
    </div>
  );
}
