"use client";

import { use, useState } from "react";

/** One who has booked, as any visitor may see them. */
export interface Fellow {
  name: string;
  village: string;
  needsLift: boolean;
}

export function Company({ fellows }: { fellows: Promise<Fellow[] | null> }) {
  const all = use(fellows);
  const [onlyLift, setOnlyLift] = useState(false);

  if (all === null) return <p className="note">The list is not here just now</p>;
  if (all.length === 0) return <p>Nobody yet. Be the first.</p>;

  const shown = all.filter((fellow) => !onlyLift || fellow.needsLift);
  return (
    <>
      <label>
        <input type="checkbox" checked={onlyLift} onChange={(event) => setOnlyLift(event.target.checked)} /> Only those who need a lift
      </label>
      <p>{shown.length} walkers</p>
      <ul>
        {shown.map((fellow) => (
          <li key={fellow.name}>
            {fellow.name} from {fellow.village}
          </li>
        ))}
      </ul>
    </>
  );
}
