import { useState } from "react";
import { boxes, kit } from "./kit";
import { useCount } from "./use-count";

export default function KitRoom() {
  const [open, setOpen] = useState(true);
  const [byName, setByName] = useState(false);
  const [opened, setOpened] = useState(0);
  const players = useCount(30);

  // Every item there can ever be, always in the same order.
  const counts = {};
  for (const item of [...kit, ...boxes]) counts[item.id] = useCount(item.pieces);

  if (!open) {
    return (
      <div className="closed">
        <p>The kit room is closed</p>
        <button type="button" className="strong" onClick={() => setOpen(true)}>Open the room</button>
      </div>
    );
  }

  // The box that was opened last stands on top.
  const items = [...boxes.slice(0, opened).reverse(), ...kit];
  if (byName) items.sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="room">
      <section className="kit" aria-labelledby="kit-name">
        <h2 id="kit-name">Kit</h2>
        <ul>
          {items.map((item) => {
            const { count, more, less } = counts[item.id];
            return (
              <li key={item.id}>
                <span>
                  <span className="item">{item.name}</span>
                  <span className="out" id={`out-${item.id}`}>{count} of {item.pieces} out</span>
                </span>
                <button type="button" aria-label={`Give out: ${item.name}`} onClick={more}>Give out</button>
                <button type="button" aria-label={`Take back: ${item.name}`} onClick={less}>Take back</button>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="window" aria-labelledby="window-name">
        <h2 id="window-name">At the window</h2>
        <p id="waiting" aria-live="polite">Players waiting: {players.count}</p>
        <div className="pair">
          <button type="button" onClick={players.more}>One comes</button>
          <button type="button" onClick={players.less}>One goes</button>
        </div>
        <label className="tick">
          <input type="checkbox" checked={byName} onChange={(event) => setByName(event.target.checked)} /> Kit from A to Z
        </label>
        <button type="button" disabled={opened === boxes.length} onClick={() => setOpened(opened + 1)}>Open the next box</button>
        <button type="button" className="strong" onClick={() => setOpen(false)}>Close the room</button>
      </section>
    </div>
  );
}
