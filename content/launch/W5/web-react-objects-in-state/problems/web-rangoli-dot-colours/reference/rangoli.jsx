import { useState } from "react";
import { colours, size } from "./floor";

// One place for each dot, row after row. null is an empty dot.
const emptyFloor = Array(size * size).fill(null);
const start = { past: [], floor: emptyFloor, future: [] };

export default function Rangoli() {
  const [colour, setColour] = useState(colours[0]);
  const [history, setHistory] = useState(start);
  const [stop, setStop] = useState(0);

  const { past, floor, future } = history;
  const count = floor.filter(Boolean).length;

  function step(next) {
    setHistory({ past: [...past, floor], floor: next, future: [] });
  }

  function paint(dot) {
    setStop(dot);
    if (floor[dot] !== colour) step(floor.map((powder, i) => (i === dot ? colour : powder)));
  }

  function clear() {
    if (count > 0) step(emptyFloor);
  }

  function undo() {
    setHistory({ past: past.slice(0, -1), floor: past.at(-1), future: [floor, ...future] });
    if (past.length === 1) focusDot(stop);
  }

  function redo() {
    setHistory({ past: [...past, floor], floor: future[0], future: future.slice(1) });
    if (future.length === 1) focusDot(stop);
  }

  function focusDot(dot) {
    document.getElementById(`dot-${dot}`).focus();
  }

  function walk(event) {
    const row = Math.floor(stop / size);
    const column = stop % size;
    let next;
    if (event.key === "ArrowLeft") next = column > 0 ? stop - 1 : stop;
    else if (event.key === "ArrowRight") next = column < size - 1 ? stop + 1 : stop;
    else if (event.key === "ArrowUp") next = row > 0 ? stop - size : stop;
    else if (event.key === "ArrowDown") next = row < size - 1 ? stop + size : stop;
    else return;
    event.preventDefault();
    setStop(next);
    focusDot(next);
  }

  return (
    <div className="rangoli">
      <div className="colours" role="group" aria-label="Colour">
        {colours.map((name) => (
          <button key={name} type="button" className="colour" data-colour={name} aria-pressed={name === colour} onClick={() => setColour(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="floor" role="group" aria-label="Floor" onKeyDown={walk}>
        {floor.map((powder, dot) => (
          <button
            key={dot}
            id={`dot-${dot}`}
            type="button"
            className="dot"
            data-colour={powder}
            aria-label={`Row ${Math.floor(dot / size) + 1}, column ${(dot % size) + 1}, ${powder ?? "empty"}`}
            tabIndex={dot === stop ? 0 : -1}
            onClick={() => paint(dot)}
          />
        ))}
      </div>
      <p className="line" id="line" aria-live="polite">
        {count === 0 ? "The floor is empty" : `${count} ${count === 1 ? "dot" : "dots"} coloured`}
      </p>
      <div className="actions">
        <button type="button" disabled={past.length === 0} onClick={undo}>Undo</button>
        <button type="button" disabled={future.length === 0} onClick={redo}>Redo</button>
        <button type="button" onClick={clear}>Clear all</button>
      </div>
    </div>
  );
}
