import { useState } from "react";
import StallRow from "./stall-row";
import { kinds, stalls } from "./stalls";

export default function Directory() {
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [fromRiver, setFromRiver] = useState(false);

  const listed = stalls.filter((stall) => stall.open || !onlyOpen);
  if (fromRiver) listed.reverse();

  return (
    <div className="directory">
      {/* These buttons do nothing yet. */}
      <div className="shortcuts">
        {kinds.map((kind) => (
          <button key={kind} type="button">
            {kind}
          </button>
        ))}
      </div>
      <div className="tools">
        <button type="button" onClick={() => setFromRiver(!fromRiver)}>Start at the other gate</button>
        <label>
          <input type="checkbox" checked={onlyOpen} onChange={(event) => setOnlyOpen(event.target.checked)} />
          Only open now
        </label>
      </div>
      <div className="box" role="region" aria-label="Stalls" tabIndex={0}>
        <ul>
          {listed.map((stall) => (
            <StallRow key={stall.id} stall={stall} />
          ))}
        </ul>
      </div>
    </div>
  );
}
