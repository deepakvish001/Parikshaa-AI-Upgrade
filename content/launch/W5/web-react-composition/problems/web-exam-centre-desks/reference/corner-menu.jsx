import { useState } from "react";

export default function CornerMenu({ children }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="corner">
      <button type="button" className="corner-button" aria-expanded={open} onClick={() => setOpen(!open)}>Menu</button>
      {open && <div className="corner-panel">{children}</div>}
    </div>
  );
}
