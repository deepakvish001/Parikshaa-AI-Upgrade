import { useState } from "react";
import { stops } from "./stops";

const children = stops.flatMap((stop) => stop.children);

export default function Van() {
  const [inVan, setInVan] = useState(new Set());

  const seated = [...inVan].map((id) => children.find((child) => child.id === id));
  const missing = children.filter((child) => !inVan.has(child.id));

  function change(child) {
    const next = new Set(inVan);
    if (next.has(child.id)) next.delete(child.id);
    else next.add(child.id);
    setInVan(next);
  }

  function allOf(stop) {
    const next = new Set(inVan);
    for (const child of stop.children) {
      if (next.has(child.id)) next.delete(child.id);
      else next.add(child.id);
    }
    setInVan(next);
  }

  return (
    <div className="round">
      <div className="stops">
        {stops.map((stop) => (
          <section key={stop.id} className="stop">
            <div className="stop-top">
              <h2>{stop.name}</h2>
              <button type="button" className="all" onClick={() => allOf(stop)}>All of {stop.name}</button>
            </div>
            <div className="children">
              {stop.children.map((child) => (
                <button key={child.id} type="button" className="child" aria-pressed={inVan.has(child.id)} onClick={() => change(child)}>
                  {child.name}
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      <section className="van">
        <h2 id="count">{seated.length} of {children.length} in the van</h2>
        <p className="missing" id="missing" aria-live="polite">
          {missing.length ? `Still to come: ${missing.map((child) => child.name).join(", ")}` : "Everyone is in"}
        </p>
        <ol className="seats" id="seats">
          {seated.map((child) => <li key={child.id}>{child.name}</li>)}
        </ol>
        <button type="button" onClick={() => setInVan(new Set())}>Everyone got down</button>
      </section>
    </div>
  );
}
