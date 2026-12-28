"use client";

import { useState, type ReactNode } from "react";

type Item = { id: string; name: string; story: ReactNode };

export function Folds({ items }: { items: Item[] }) {
  const [openId, setOpenId] = useState("");

  return (
    <ul className="list">
      {items.map(({ id, name, story }) => (
        <li key={id}>
          <h2>
            <button
              type="button"
              className="fold-button"
              aria-expanded={openId === id}
              onClick={() => setOpenId(openId === id ? "" : id)}
            >
              {name}
            </button>
          </h2>
          <div hidden={openId !== id}>{story}</div>
        </li>
      ))}
    </ul>
  );
}
