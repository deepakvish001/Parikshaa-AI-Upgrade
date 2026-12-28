"use client";

import { useState } from "react";
import type { Stall } from "@/lib/stalls";

export function StallSaver({ stalls }: { stalls: Stall[] }) {
  const [saved, setSaved] = useState<number[]>([]);

  function toggle(number: number) {
    setSaved(saved.includes(number) ? saved.filter((one) => one !== number) : [...saved, number]);
  }

  return (
    <>
      <p className="saved-count">{`Saved: ${saved.length}`}</p>
      <ul className="list">
        {stalls.map((stall) => (
          <li key={stall.number} className="stall-row">
            <div>
              <span className="stall-name">{stall.name}</span>
              <span className="soft">{stall.sells}</span>
            </div>
            <button
              type="button"
              className="save-button"
              aria-pressed={saved.includes(stall.number)}
              onClick={() => toggle(stall.number)}
            >
              Save stall {stall.number}
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
