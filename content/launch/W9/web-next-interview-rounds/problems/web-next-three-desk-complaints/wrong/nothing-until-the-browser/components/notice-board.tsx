"use client";

import { useEffect, useState } from "react";
import type { Notice } from "@/lib/notices";
import { wards } from "@/lib/wards";

const ALL = "All wards";
const KEY = "nadipur-ward";

function rememberedWard() {
  if (typeof window === "undefined") return ALL;
  return localStorage.getItem(KEY) ?? ALL;
}

export function NoticeBoard({ notices }: { notices: Notice[] }) {
  const [ward, setWard] = useState(rememberedWard);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const shown = notices.filter((notice) => ward === ALL || notice.ward === ward);

  function choose(next: string) {
    localStorage.setItem(KEY, next);
    setWard(next);
  }

  if (!mounted) return null;

  return (
    <>
      <label className="your-ward">
        Your ward
        <select value={ward} onChange={(event) => choose(event.target.value)}>
          <option>{ALL}</option>
          {wards.map(({ slug, name }) => (
            <option key={slug}>{name}</option>
          ))}
        </select>
      </label>
      {shown.length === 0 ? (
        <p>No notices for {ward}</p>
      ) : (
        <ul className="notices">
          {shown.map((notice) => (
            <li key={notice.id}>
              <span>{notice.text}</span>
              <small>{notice.ward}</small>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
