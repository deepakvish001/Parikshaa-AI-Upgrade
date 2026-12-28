import { useState } from "react";

export default function Plaque({ id, name, year, text }) {
  const [open, setOpen] = useState(false);
  const cut = text.length > 250;

  return (
    <article className="plaque" id={id}>
      <h3>{name}</h3>
      <p className="year">{year}</p>
      <p className={open ? "plaque-text" : "plaque-text held"}>{text}</p>
      {(open || cut) && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show less" : "Read all"}
        </button>
      )}
    </article>
  );
}
