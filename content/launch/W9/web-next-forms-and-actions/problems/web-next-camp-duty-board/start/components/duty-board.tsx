"use client";

import { setDuty } from "@/app/actions";
import type { Duty } from "@/lib/duties";

export function DutyBoard({ duties }: { duties: Duty[] }) {
  return (
    <ul className="rows">
      {duties.map((duty) => (
        <li key={duty.id}>
          <p>{`${duty.name}: ${duty.taken} of ${duty.places}`}</p>
          <button onClick={() => setDuty(duty.id, true)}>Join</button>
        </li>
      ))}
    </ul>
  );
}
