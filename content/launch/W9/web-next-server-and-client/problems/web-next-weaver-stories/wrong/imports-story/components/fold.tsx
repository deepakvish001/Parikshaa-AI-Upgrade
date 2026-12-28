"use client";

import { useState } from "react";
import { WeaverStory } from "@/components/weaver-story";

type FoldProps = { name: string; id: string };

export function Fold({ name, id }: FoldProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <h2>
        <button type="button" className="fold-button" aria-expanded={open} onClick={() => setOpen(!open)}>
          {name}
        </button>
      </h2>
      <div hidden={!open}><WeaverStory id={id} /></div>
    </>
  );
}
