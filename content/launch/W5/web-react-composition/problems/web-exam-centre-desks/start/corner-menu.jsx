import { useState } from "react";

export default function CornerMenu({ candidate, onCall }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="corner">
      <button type="button" className="corner-button" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      {open && (
        <div className="corner-panel">
          <p>Paper of {candidate}</p>
          <button type="button" onClick={onCall}>Call the invigilator</button>
        </div>
      )}
    </div>
  );
}
