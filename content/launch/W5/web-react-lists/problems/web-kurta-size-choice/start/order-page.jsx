import { useState } from "react";
import SizeChoice from "./size-choice";

const stitched = [44, 46, 48, 50];
const ready = [36, 38, 40, 42];
const years = [0, 1, 2, 3];
const finished = 42;

export default function OrderPage() {
  const [sizes, setSizes] = useState({ grandfather: 46, elder: 40, younger: 38, baby: 0 });
  const [message, setMessage] = useState("");

  function change(some) {
    setSizes({ ...sizes, ...some });
    setMessage("");
  }

  // A size that is finished is not taken: the old one stays.
  function askFor(who, size) {
    if (size === finished) setMessage(`Size ${finished} is finished. Nothing changed.`);
    else change({ [who]: size });
  }

  const slip = [
    ["Grandfather", sizes.grandfather],
    ["Elder brother", sizes.elder],
    ["Younger brother", sizes.younger],
    ["Baby", sizes.baby],
  ];

  return (
    <div className="order">
      <div className="people">
        <section id="grandfather">
          <p className="tag">Stitched, any size</p>
          <SizeChoice label="Grandfather" sizes={stitched} defaultValue={46} onChange={(size) => change({ grandfather: size })} />
        </section>
        <section id="elder">
          <p className="tag">Ready-made</p>
          <SizeChoice label="Elder brother" sizes={ready} value={sizes.elder} onChange={(size) => askFor("elder", size)} />
        </section>
        <section id="younger">
          <p className="tag">Ready-made</p>
          <SizeChoice label="Younger brother" sizes={ready} value={sizes.younger} onChange={(size) => askFor("younger", size)} />
        </section>
        <section id="baby">
          <p className="tag">Ready-made, by years</p>
          <SizeChoice label="Baby" sizes={years} value={sizes.baby} onChange={(size) => askFor("baby", size)} />
        </section>
      </div>
      <p id="message" role="status">{message}</p>
      <div className="actions">
        <button type="button" onClick={() => change({ younger: sizes.elder })}>Same size for both</button>
        <button type="button" onClick={() => change({ elder: null, younger: null, baby: null })}>Start again</button>
      </div>
      <div className="slip">
        <h2>The shop's slip</h2>
        <ul id="slip">
          {slip.map(([who, size]) => (
            <li key={who}>
              {who} <strong>{size ?? "not chosen"}</strong>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
