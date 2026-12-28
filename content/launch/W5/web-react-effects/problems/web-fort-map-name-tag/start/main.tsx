import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { gates } from "./fort";
import { onArrive } from "./guide";
import NameTag from "./name-tag";

function FortMap() {
  const [here, setHere] = useState(gates[0]);
  useEffect(() => onArrive(setHere), []);

  return (
    <div className="map">
      <svg viewBox="0 0 640 380" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 330c120-40 200 30 330 0s190-20 270 10" fill="none" stroke="#c7d4a5" strokeWidth="26" />
        <path d="M560 380c-30-50 6-92 0-140 10-34 40-44 80-52v192z" fill="#8fc3d6" />
        <path d="M38 190 90 70l140 36h168l184-72 14 186-160 31H307L120 330z" fill="#e9c9a0" stroke="#a8573a" strokeWidth="12" strokeLinejoin="round" />
        <path d="M307 251V180h-70M307 180h110l60-60" fill="none" stroke="#fbf0e2" strokeWidth="12" strokeLinejoin="round" />
        <g fill="#a8573a">
          <path d="M150 165h70v55h-70zM430 95h60v44h-60zM345 175h56v40h-56z" />
          <circle cx="90" cy="70" r="15" /><circle cx="120" cy="326" r="15" /><circle cx="436" cy="251" r="15" /><circle cx="582" cy="34" r="17" />
        </g>
        <path d="M150 165l35-24 35 24zM430 95l30-22 30 22zM345 175l28-20 28 20z" fill="#8a2f1b" />
      </svg>
      {gates.map((gate) => (
        <span key={gate.id} className={gate === here ? "gate here" : "gate"} data-name={gate.name} style={{ left: `${gate.x}%`, top: `${gate.y}%` }} />
      ))}
      <NameTag gate={here} />
    </div>
  );
}

createRoot(document.getElementById("root")!).render(<FortMap />);
