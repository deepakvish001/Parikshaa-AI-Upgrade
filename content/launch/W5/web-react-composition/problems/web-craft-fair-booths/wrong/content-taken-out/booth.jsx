import { useState } from "react";

export default function Booth({ name, children }) {
  const [open, setOpen] = useState(true);

  return (
    <section className="booth">
      <h2>
        <button type="button" className="booth-name" aria-expanded={open} onClick={() => setOpen(!open)}>{name}</button>
      </h2>
      {open && (
        <div className="booth-body">
          {children ?? <p className="empty">Nothing on show yet</p>}
        </div>
      )}
    </section>
  );
}
