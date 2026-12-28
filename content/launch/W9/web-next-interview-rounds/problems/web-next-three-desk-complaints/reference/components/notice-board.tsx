"use client";

import { useState, useSyncExternalStore } from "react";
import type { Notice } from "@/lib/notices";
import { wards } from "@/lib/wards";

const ALL = "All wards";
const KEY = "nadipur-ward";

const never = () => () => {};
const readWard = () => localStorage.getItem(KEY) ?? ALL;
const wardOnServer = () => ALL;

export function NoticeBoard({ notices }: { notices: Notice[] }) {
  // The first drawing in the browser uses wardOnServer too, so it equals the HTML. Then React draws again.
  const remembered = useSyncExternalStore(never, readWard, wardOnServer);
  const [chosen, setChosen] = useState<string | null>(null);
  const ward = chosen ?? remembered;
  const shown = notices.filter((notice) => ward === ALL || notice.ward === ward);

  function choose(next: string) {
    localStorage.setItem(KEY, next);
    setChosen(next);
  }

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
