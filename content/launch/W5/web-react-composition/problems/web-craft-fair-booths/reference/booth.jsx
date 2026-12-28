import { useState } from "react";

export default function Booth({ name, children }) {
  const [open, setOpen] = useState(true);

  return (
    <section className="booth">
      <h2>
        <button type="button" className="booth-name" aria-expanded={open} onClick={() => setOpen(!open)}>{name}</button>
      </h2>
      {/* Folded, the content is still there with all it remembers; it is only not shown. */}
      <div className="booth-body" hidden={!open}>
        {children ?? <p className="empty">Nothing on show yet</p>}
      </div>
    </section>
  );
}
