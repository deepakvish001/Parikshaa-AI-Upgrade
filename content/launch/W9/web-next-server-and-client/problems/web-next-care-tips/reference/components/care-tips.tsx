"use client";

import { useState } from "react";

type CareTipsProps = { name: string; tips: string[] };

export function CareTips({ name, tips }: CareTipsProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" className="tips-button" onClick={() => setOpen(!open)}>
        {open ? "Hide" : "Show"} care tips for {name}
      </button>
      {open && (
        <ul className="tips">
          {tips.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      )}
    </>
  );
}
