import { useEffect, useRef } from "react";

/** Calls `job` when the component goes away: always the job of the last draw. */
export function useLeaving(job: () => void) {
  const newest = useRef(job);

  useEffect(() => {
    newest.current = job;
  });

  useEffect(() => () => newest.current(), []);
}
