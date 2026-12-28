import { useState } from "react";
import { createRoot } from "react-dom/client";
import EntryForm from "./entry-form";

const colours = ["#ff5fa2", "#ffb81c", "#4fd1b5", "#ff7f50"];

// A small flower of eight petals, in the colour of its place.
function Flower({ place }) {
  const colour = colours[place % colours.length];
  return (
    <svg viewBox="-26 -26 52 52" aria-hidden="true">
      {[0, 45, 90, 135, 180, 225, 270, 315].map((turn) => (
        <ellipse key={turn} cy="-15" rx="6" ry="10" fill={colour} transform={`rotate(${turn})`} />
      ))}
      <circle r="7" fill="#fff" />
      <circle r="3" fill={colour} />
    </svg>
  );
}

function Desk() {
  const [entries, setEntries] = useState([]);

  function addEntry({ title, house }) {
    setEntries((before) => [...before, { place: before.length + 1, title, house }]);
  }

  return (
    <div className="desk">
      <EntryForm onAdd={addEntry} />
      <section className="road" aria-label="Entries">
        <p id="count" aria-live="polite">Entries: {entries.length}</p>
        {entries.length === 0 && <p className="none">No rangoli yet</p>}
        <ol id="entries">
          {entries.map((entry) => (
            <li key={entry.place}>
              <Flower place={entry.place} />
              <span>{`Place ${entry.place}: "${entry.title}" (house ${entry.house})`}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<Desk />);
