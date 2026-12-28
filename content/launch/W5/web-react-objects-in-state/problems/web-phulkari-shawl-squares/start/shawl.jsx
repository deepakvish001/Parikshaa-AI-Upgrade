import { useState } from "react";
import { colours, size } from "./cloth";

// One place for each square, row after row. null is an empty square.
const emptyCloth = Array(size * size).fill(null);

export default function Shawl() {
  // Your code: the chosen colour, the cloth with its steps, and the keys.
  const colour = colours[0];
  const cloth = emptyCloth;
  const count = cloth.filter(Boolean).length;

  return (
    <div className="shawl">
      <div className="colours" role="group" aria-label="Colour">
        {colours.map((name) => (
          <button key={name} type="button" className="colour" data-colour={name} aria-pressed={name === colour}>
            {name}
          </button>
        ))}
      </div>
      <div className="cloth" role="group" aria-label="Cloth">
        {cloth.map((thread, square) => (
          <button
            key={square}
            id={`square-${square}`}
            type="button"
            className="square"
            data-colour={thread}
            aria-label={`Row ${Math.floor(square / size) + 1}, column ${(square % size) + 1}, ${thread ?? "empty"}`}
            tabIndex={0}
          />
        ))}
      </div>
      <p className="line" id="line" aria-live="polite">
        {count === 0 ? "The cloth is empty" : `${count} ${count === 1 ? "square" : "squares"} stitched`}
      </p>
      <div className="actions">
        <button type="button" disabled={true}>Undo</button>
        <button type="button" disabled={true}>Redo</button>
        <button type="button">Clear all</button>
      </div>
    </div>
  );
}
