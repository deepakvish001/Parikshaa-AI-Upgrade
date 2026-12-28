import { useState } from "react";
import DotFloor from "./dot-floor";
import { startPattern, type Colour, type Dots } from "./pattern";

export default function Rangoli({ colour }: { colour: Colour }) {
  const [dots, setDots] = useState<Dots>(startPattern);
  const [past, setPast] = useState<Dots[]>([]);

  function paint(row: number, place: number) {
    setPast([...past, dots]);
    // The dot, and its twin on the other side of the middle row.
    dots[row][place] = colour;
    dots[dots.length - 1 - row][place] = colour;
    setDots(dots);
  }

  function undo() {
    setDots(past[past.length - 1]);
    setPast(past.slice(0, -1));
  }

  function startAgain() {
    setDots(startPattern);
    setPast([]);
  }

  return (
    <>
      <DotFloor dots={dots} onDot={paint} />
      <div className="tools">
        <p id="steps" aria-live="polite">{past.length === 0 ? "No steps yet" : `${past.length} ${past.length === 1 ? "step" : "steps"}`}</p>
        <button type="button" disabled={past.length === 0} onClick={undo}>Undo</button>
        <button type="button" onClick={startAgain}>Start pattern</button>
      </div>
    </>
  );
}
