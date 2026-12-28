import { useEffect, useState } from "react";

const MINUTE = 60_000;
const nothing = { minutes: 0, charge: 0 };

export default function WaitingFare() {
  const [waiting, setWaiting] = useState(false);
  const [night, setNight] = useState(false);
  const [bill, setBill] = useState(nothing);
  const rate = night ? 3 : 2;

  useEffect(() => {
    if (!waiting) return;
    // The function is given the bill as it is now, not as it was when the interval began.
    const timer = setInterval(() => {
      setBill((old) => ({ minutes: old.minutes + 1, charge: old.charge + rate }));
    }, MINUTE);
    return () => clearInterval(timer);
  }, [waiting, rate]);

  function newRide() {
    setWaiting(false);
    setBill(nothing);
  }

  return (
    <div className="meter">
      <div className="display" aria-live="polite">
        <p id="charge">₹{bill.charge}</p>
        <p id="waited">{bill.minutes} {bill.minutes === 1 ? "minute" : "minutes"}</p>
      </div>
      <label className="tick">
        <input type="checkbox" checked={night} onChange={(event) => setNight(event.target.checked)} /> Night rate
      </label>
      <div className="buttons">
        <button type="button" className="main-button" onClick={() => setWaiting(!waiting)}>
          {waiting ? "Stop waiting" : "Start waiting"}
        </button>
        <button type="button" onClick={newRide}>New ride</button>
      </div>
    </div>
  );
}
