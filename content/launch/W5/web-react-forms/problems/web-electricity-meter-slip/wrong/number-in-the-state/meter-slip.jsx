import { useState } from "react";

export default function MeterSlip() {
  // Both are text, just as they stand in the fields. "" is an empty field.
  const [last, setLast] = useState("");
  const [present, setPresent] = useState("");

  const empty = last === "" || present === "";
  const units = Number(present) - Number(last);
  const ready = !empty && units >= 0;

  let note = "Slip is ready";
  if (empty) note = "Write both readings";
  else if (units < 0) note = "Present reading is below the last one";

  return (
    <div className="meter">
      <div className="readings">
        <div className="field">
          <label htmlFor="last">Last reading</label>
          <input id="last" type="number" min="0" value={last} onChange={(event) => setLast(Number(event.target.value))} />
        </div>
        <div className="field">
          <label htmlFor="present">Present reading</label>
          <input id="present" type="number" min="0" value={present} onChange={(event) => setPresent(Number(event.target.value))} />
        </div>
      </div>
      <div className="slip">
        <dl>
          <div>
            <dt>Units</dt>
            <dd id="units">{ready ? units : "–"}</dd>
          </div>
          <div className="amount">
            <dt>To pay</dt>
            <dd id="amount">{ready ? `₹${units * 8 + 50}` : "–"}</dd>
          </div>
        </dl>
        <p className="note" id="note" aria-live="polite">{note}</p>
      </div>
    </div>
  );
}
