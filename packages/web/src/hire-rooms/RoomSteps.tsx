import { useEffect, useRef, type ReactNode } from "react";
import { Mark, type RoomIcon } from "./icons.tsx";

/** The mock's checks (`check` in rooms.js): each step by name at the side, the one being done beside them, and the way on in its foot. */

export interface StepName {
  readonly key: string;
  readonly icon: RoomIcon;
  readonly title: string;
  readonly sub: string;
  readonly ready: boolean;
}

export function Stepper({ steps, at, onAt, foot, children }: { readonly steps: readonly StepName[]; readonly at: number; readonly onAt: (at: number) => void; readonly foot: ReactNode; readonly children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const first = useRef(at);
  // The step's own box is read out when it comes, not only seen.
  useEffect(() => {
    if (first.current === at) return;
    first.current = -1;
    box.current?.focus();
  }, [at]);
  // As far as every step before is done: one that stopped (the share, the camera) is asked for again.
  const reach = steps.findIndex((s) => !s.ready);
  const furthest = reach === -1 ? steps.length - 1 : reach;
  return (
    <>
      <ol className="hr-steps" aria-label="Steps">
        {steps.map(({ key, icon, title, sub, ready }, i) => {
          const done = i !== at && ready;
          return (
            <li key={key} className={i === at ? "hr-now" : done ? "hr-done" : ""}>
              <button type="button" aria-label={`${title}. ${sub}${done ? ". Done" : ""}`} aria-current={i === at ? "step" : undefined} disabled={i > furthest && i > at} onClick={() => onAt(i)}>
                <span className="hr-dot">
                  <Mark name={done ? "check" : icon} />
                </span>
                <span className="hj-grow">
                  <b>{title}</b>
                  <small>{sub}</small>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
      <section className="hj-box" aria-label={steps[at]!.title}>
        <div className="hr-step" ref={box} tabIndex={-1}>
          {children}
        </div>
        <div className="hj-foot">{foot}</div>
      </section>
    </>
  );
}
