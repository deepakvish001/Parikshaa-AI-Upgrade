"use client";

import { useState, type ReactNode } from "react";

type FoldProps = { name: string; children: ReactNode };

export function Fold({ name, children }: FoldProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <h2>
        <button type="button" className="fold-button" aria-expanded="false" onClick={() => setOpen(!open)}>
          {name}
        </button>
      </h2>
      <div hidden={!open}>{children}</div>
    </>
  );
}
