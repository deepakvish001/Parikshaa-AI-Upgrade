import { useState } from "react";

export default function Plaque({ id, name, year, text }) {
  const [open, setOpen] = useState(false);
  const [cut, setCut] = useState(false);

  // React calls this with the paragraph, and calls what it returns when the paragraph is let go.
  function watch(paragraph) {
    const observer = new ResizeObserver(() => setCut(paragraph.scrollHeight > paragraph.clientHeight));
    observer.observe(paragraph);
    return () => observer.disconnect();
  }

  return (
    <article className="plaque" id={id}>
      <h3>{name}</h3>
      <p className="year">{year}</p>
      {/* An open text is never cut, so there is nothing to measure. */}
      <p className={open ? "plaque-text" : "plaque-text held"} ref={open ? null : watch}>{text}</p>
      {(open || cut) && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show less" : "Read all"}
        </button>
      )}
    </article>
  );
}
