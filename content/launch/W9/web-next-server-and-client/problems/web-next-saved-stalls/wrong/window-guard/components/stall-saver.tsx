"use client";

import { useState } from "react";
import type { Stall } from "@/lib/stalls";

const KEY = "fair-saved";

export function StallSaver({ stalls }: { stalls: Stall[] }) {
  const [saved, setSaved] = useState<number[]>(() =>
    typeof window === "undefined" ? [] : JSON.parse(localStorage.getItem(KEY) ?? "[]"),
  );

  function toggle(number: number) {
    const next = saved.includes(number) ? saved.filter((one) => one !== number) : [...saved, number];
    setSaved(next);
    localStorage.setItem(KEY, JSON.stringify(next));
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
