import { useEffect, useState } from "react";

/** Gives back `value`, but a new value only when it has stood still for `ms` milliseconds. An empty text waits like any other. */
export function useSettled<T>(value: T, ms: number): T {
  const [settled, setSettled] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setSettled(value), ms);
    return () => clearTimeout(timer);
  }, [value, ms]);

  return settled;
}
