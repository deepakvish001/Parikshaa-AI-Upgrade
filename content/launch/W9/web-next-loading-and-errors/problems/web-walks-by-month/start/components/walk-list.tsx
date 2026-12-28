"use client";

import { use } from "react";
import { walksOf } from "@/lib/ask";

/** The walks of a month. Until the guide has answered, this part is not ready. */
export function WalkList({ month }: { month: string }) {
  const walks = use(walksOf(month));
  if (walks.length === 0) return <p>No walk in this month</p>;
  return (
    <ul>
      {walks.map((walk) => (
        <li key={walk}>{walk}</li>
      ))}
    </ul>
  );
}
