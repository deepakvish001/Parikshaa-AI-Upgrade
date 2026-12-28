import { useState } from "react";
import CandidateDesk from "./candidate-desk";
import SuperintendentDesk from "./superintendent-desk";

export default function Centre() {
  const [desk, setDesk] = useState("candidate");
  const [calling, setCalling] = useState(false);
  const [bells, setBells] = useState(0);

  return (
    <>
      <div className="hall">
        <div className="switch">
          <button type="button" aria-pressed={desk === "candidate"} onClick={() => setDesk("candidate")}>Candidate</button>
          <button type="button" aria-pressed={desk === "superintendent"} onClick={() => setDesk("superintendent")}>Superintendent</button>
        </div>
        <p id="calls">{calling ? "Seat B-14 is calling" : "Nobody is calling"}</p>
        <p id="bells">Bells rung: {bells}</p>
      </div>

      {desk === "candidate" ? (
        <CandidateDesk candidate="Farida Khan" seat="B-14" onCall={() => setCalling(true)} />
      ) : (
        <SuperintendentDesk calling={calling} onAnswer={() => setCalling(false)} onBell={() => setBells(bells + 1)} />
      )}
    </>
  );
}
