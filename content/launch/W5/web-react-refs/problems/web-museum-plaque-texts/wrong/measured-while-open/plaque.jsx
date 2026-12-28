import { useLayoutEffect, useRef, useState } from "react";

export default function Plaque({ id, name, year, text }) {
  const [open, setOpen] = useState(false);
  const [cut, setCut] = useState(false);

  const paragraph = useRef(null);

  useLayoutEffect(() => {
    const { current } = paragraph;
    const observer = new ResizeObserver(() => setCut(current.scrollHeight > current.clientHeight));
    observer.observe(current);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="plaque" id={id}>
      <h3>{name}</h3>
      <p className="year">{year}</p>
      <p className={open ? "plaque-text" : "plaque-text held"} ref={paragraph}>{text}</p>
      {cut && (
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? "Show less" : "Read all"}
        </button>
      )}
    </article>
  );
}
