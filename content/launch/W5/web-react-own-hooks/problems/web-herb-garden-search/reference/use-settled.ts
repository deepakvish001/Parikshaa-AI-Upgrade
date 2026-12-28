import { useEffect, useState } from "react";

/** Gives `value` once it has stood unchanged for `ms` milliseconds. An empty text is given at once. */
export function useSettled<T>(value: T, ms: number): T {
  const [settled, setSettled] = useState(value);

  useEffect(() => {
    if (value === "") {
      setSettled(value);
      return;
    }
    const timer = setTimeout(() => setSettled(value), ms);
    // The next change comes first through here, and the old wait is over.
    return () => clearTimeout(timer);
  }, [value, ms]);

  return settled;
}
