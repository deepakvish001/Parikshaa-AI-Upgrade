import { useState } from "react";

export default function WaitingFare() {
  const [waiting, setWaiting] = useState(false);
  const [night, setNight] = useState(false);

  // Your code: while the auto waits, each full minute adds to the minutes and to the charge.

  return (
    <div className="meter">
      <div className="display" aria-live="polite">
        <p id="charge">₹0</p>
        <p id="waited">0 minutes</p>
      </div>
      <label className="tick">
        <input type="checkbox" checked={night} onChange={(event) => setNight(event.target.checked)} /> Night rate
      </label>
      <div className="buttons">
        <button type="button" className="main-button" onClick={() => setWaiting(!waiting)}>
          {waiting ? "Stop waiting" : "Start waiting"}
        </button>
        <button type="button">New ride</button>
      </div>
    </div>
  );
}
