"use client";

import { startTransition, useState } from "react";
import { setDuty } from "@/app/actions";
import type { Duty } from "@/lib/duties";

type Shown = Duty & { saving?: boolean };

export function DutyBoard({ duties }: { duties: Duty[] }) {
  const [shown, setShown] = useState(duties as Shown[]);
  const showAsIf = (change: { id: number; join: boolean }) =>
    setShown((list) => list.map((duty) =>
      duty.id === change.id ? { ...duty, mine: change.join, taken: duty.taken + (change.join ? 1 : -1), saving: true } : duty,
    ));
  const done = (id: number) => setShown((list) => list.map((duty) => (duty.id === id ? { ...duty, saving: false } : duty)));
  const [problem, setProblem] = useState("");

  function press(id: number, join: boolean) {
    setProblem("");
    const before = shown;
    showAsIf({ id, join });
    startTransition(async () => {
      const answer = await setDuty(id, join);
      startTransition(() => {
        if (answer === null) return done(id);
        setShown(before);
        setProblem(answer);
      });
    });
  }

  return (
    <>
      <ul className="rows">
        {shown.map((duty) => {
          const full = duty.taken >= duty.places && !duty.mine;
          return (
            <li key={duty.id}>
              <p>{`${duty.name}: ${duty.taken} of ${duty.places}${duty.mine ? ", with you" : ""}${duty.saving ? " (saving…)" : ""}`}</p>
              <button disabled={full || duty.saving} onClick={() => press(duty.id, !duty.mine)} aria-label={`${full ? "Full" : duty.mine ? "Leave" : "Join"} ${duty.name}`}>
                {full ? "Full" : duty.mine ? "Leave" : "Join"}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="error" role="alert">
        {problem}
      </p>
    </>
  );
}
