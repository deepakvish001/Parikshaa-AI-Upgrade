import { useState } from "react";
import { colours, size } from "./cloth";

// One place for each square, row after row. null is an empty square.
const emptyCloth = Array(size * size).fill(null);
const start = { past: [], cloth: emptyCloth, future: [] };

export default function Shawl() {
  const [colour, setColour] = useState(colours[0]);
  const [history, setHistory] = useState(start);
  const [stop, setStop] = useState(0);

  const { past, cloth, future } = history;
  const count = cloth.filter(Boolean).length;

  function step(next) {
    setHistory({ past: [...past, cloth], cloth: next, future: [] });
  }

  function stitch(square) {
    setStop(square);
    if (cloth[square] !== colour) step(cloth.map((thread, i) => (i === square ? colour : thread)));
  }

  function clear() {
    if (count > 0) step(emptyCloth);
  }

  function undo() {
    setHistory({ past: past.slice(0, -1), cloth: past.at(-1), future: [cloth, ...future] });
    if (past.length === 1) focusSquare(stop);
  }

  function redo() {
    setHistory({ past: [...past, cloth], cloth: future[0], future: future.slice(1) });
    if (future.length === 1) focusSquare(stop);
  }

  function focusSquare(square) {
    document.getElementById(`square-${square}`).focus();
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
    focusSquare(next);
  }

  return (
    <div className="shawl">
      <div className="colours" role="group" aria-label="Colour">
        {colours.map((name) => (
          <button key={name} type="button" className="colour" data-colour={name} aria-pressed={name === colour} onClick={() => setColour(name)}>
            {name}
          </button>
        ))}
      </div>
      <div className="cloth" role="group" aria-label="Cloth" onKeyDown={walk}>
        {cloth.map((thread, square) => (
          <button
            key={square}
            id={`square-${square}`}
            type="button"
            className="square"
            data-colour={thread}
            aria-label={`Row ${Math.floor(square / size) + 1}, column ${(square % size) + 1}, ${thread ?? "empty"}`}
            tabIndex={square === stop ? 0 : -1}
            onClick={() => stitch(square)}
          />
        ))}
      </div>
      <p className="line" id="line" aria-live="polite">
        {count === 0 ? "The cloth is empty" : `${count} ${count === 1 ? "square" : "squares"} stitched`}
      </p>
      <div className="actions">
        <button type="button" disabled={past.length === 0} onClick={undo}>Undo</button>
        <button type="button" disabled={future.length === 0} onClick={redo}>Redo</button>
        <button type="button" onClick={clear}>Clear all</button>
      </div>
    </div>
  );
}
