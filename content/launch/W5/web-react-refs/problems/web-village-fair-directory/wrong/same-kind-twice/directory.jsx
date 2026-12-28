import { useEffect, useRef, useState } from "react";
import StallRow from "./stall-row";
import { kinds, stalls } from "./stalls";

export default function Directory() {
  const [onlyOpen, setOnlyOpen] = useState(false);
  const [fromRiver, setFromRiver] = useState(false);
  const [wanted, setWanted] = useState(null);
  const box = useRef(null);
  const rows = useRef(new Map()); // the `li` of each stall in the list, by the stall's id

  const listed = stalls.filter((stall) => stall.open || !onlyOpen);
  if (fromRiver) listed.reverse();

  useEffect(() => {
    const first = listed.find((stall) => stall.kind === wanted);
    if (!first) return;
    const row = rows.current.get(first.id);
    box.current.scrollTop = row.offsetTop;
    row.focus({ preventScroll: true });
  }, [wanted]);

  function keepRow(id, row) {
    rows.current.set(id, row);
    return () => rows.current.delete(id);
  }

  return (
    <div className="directory">
      <div className="shortcuts">
        {kinds.map((kind) => (
          <button key={kind} type="button" disabled={!listed.some((stall) => stall.kind === kind)} onClick={() => setWanted(kind)}>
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
      <div className="box" ref={box} role="region" aria-label="Stalls" tabIndex={0}>
        <ul>
          {listed.map((stall) => (
            <StallRow key={stall.id} stall={stall} ref={(row) => keepRow(stall.id, row)} />
          ))}
        </ul>
      </div>
    </div>
  );
}
