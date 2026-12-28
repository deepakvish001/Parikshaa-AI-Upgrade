"use client";

import { useEffect, useState } from "react";
import type { Stall } from "@/lib/stalls";

const KEY = "fair-saved";

export function StallSaver({ stalls }: { stalls: Stall[] }) {
  const [saved, setSaved] = useState<number[]>([]);

  useEffect(() => {
    const kept = localStorage.getItem(KEY);
    if (kept) setSaved(JSON.parse(kept));
  }, []);

  function toggle(number: number) {
    if (saved.includes(number)) {
      setSaved(saved.filter((one) => one !== number));
      return;
    }
    const next = [...saved, number];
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
