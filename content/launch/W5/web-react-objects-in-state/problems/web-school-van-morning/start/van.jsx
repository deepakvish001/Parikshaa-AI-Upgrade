import { useState } from "react";
import { stops } from "./stops";

const children = stops.flatMap((stop) => stop.children);

export default function Van() {
  // Your code: remember who is in the van, in the order they got in.
  const seated = [];
  const missing = children;

  return (
    <div className="round">
      <div className="stops">
        {stops.map((stop) => (
          <section key={stop.id} className="stop">
            <div className="stop-top">
              <h2>{stop.name}</h2>
              <button type="button" className="all">All of {stop.name}</button>
            </div>
            <div className="children">
              {stop.children.map((child) => (
                <button key={child.id} type="button" className="child" aria-pressed={false}>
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
        <button type="button">Everyone got down</button>
      </section>
    </div>
  );
}
