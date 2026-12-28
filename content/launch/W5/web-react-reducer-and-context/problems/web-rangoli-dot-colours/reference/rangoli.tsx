import { useReducer } from "react";
import DotFloor from "./dot-floor";
import { startPattern, type Colour, type Dots } from "./pattern";

interface Floor {
  dots: Dots;
  /** Every pattern before this one, the oldest first. */
  past: Dots[];
}

type Action =
  | { type: "painted"; row: number; place: number; colour: Colour }
  | { type: "startedAgain" }
  | { type: "undone" };

const isStart = (dots: Dots) => dots.every((line, r) => line.every((colour, p) => colour === startPattern[r][p]));

function nextFloor(floor: Floor, action: Action): Floor {
  const { dots, past } = floor;
  switch (action.type) {
    case "painted": {
      const { row, place, colour } = action;
      if (dots[row][place] === colour) return floor;
      const twin = dots.length - 1 - row;
      const next = dots.map((line, r) =>
        r === row || r === twin ? line.map((old, p) => (p === place ? colour : old)) : line,
      );
      return { dots: next, past: [...past, dots] };
    }
    case "startedAgain":
      return isStart(dots) ? floor : { dots: startPattern, past: [...past, dots] };
    case "undone":
      return past.length === 0 ? floor : { dots: past[past.length - 1], past: past.slice(0, -1) };
  }
}

export default function Rangoli({ colour }: { colour: Colour }) {
  const [{ dots, past }, send] = useReducer(nextFloor, { dots: startPattern, past: [] });

  return (
    <>
      <DotFloor dots={dots} onDot={(row, place) => send({ type: "painted", row, place, colour })} />
      <div className="tools">
        <p id="steps" aria-live="polite">{past.length === 0 ? "No steps yet" : `${past.length} ${past.length === 1 ? "step" : "steps"}`}</p>
        <button type="button" disabled={past.length === 0} onClick={() => send({ type: "undone" })}>Undo</button>
        <button type="button" onClick={() => send({ type: "startedAgain" })}>Start pattern</button>
      </div>
    </>
  );
}
