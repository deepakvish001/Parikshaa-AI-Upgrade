import { useState } from "react";
import { colours, size } from "./floor";

// One place for each dot, row after row. null is an empty dot.
const emptyFloor = Array(size * size).fill(null);

export default function Rangoli() {
  // Your code: the chosen colour, the floor with its steps, and the keys.
  const colour = colours[0];
  const floor = emptyFloor;
  const count = floor.filter(Boolean).length;

  return (
    <div className="rangoli">
      <div className="colours" role="group" aria-label="Colour">
        {colours.map((name) => (
          <button key={name} type="button" className="colour" data-colour={name} aria-pressed={name === colour}>
            {name}
          </button>
        ))}
      </div>
      <div className="floor" role="group" aria-label="Floor">
        {floor.map((powder, dot) => (
          <button
            key={dot}
            id={`dot-${dot}`}
            type="button"
            className="dot"
            data-colour={powder}
            aria-label={`Row ${Math.floor(dot / size) + 1}, column ${(dot % size) + 1}, ${powder ?? "empty"}`}
            tabIndex={0}
          />
        ))}
      </div>
      <p className="line" id="line" aria-live="polite">
        {count === 0 ? "The floor is empty" : `${count} ${count === 1 ? "dot" : "dots"} coloured`}
      </p>
      <div className="actions">
        <button type="button" disabled={true}>Undo</button>
        <button type="button" disabled={true}>Redo</button>
        <button type="button">Clear all</button>
      </div>
    </div>
  );
}
