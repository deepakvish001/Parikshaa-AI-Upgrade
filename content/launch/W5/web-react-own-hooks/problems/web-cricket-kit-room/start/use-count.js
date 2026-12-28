import { useState } from "react";

/** A count that starts at 0 and never leaves 0 to `most`. */
export function useCount(most) {
  const [count, setCount] = useState(0);

  return {
    count,
    more: () => setCount((was) => Math.min(most, was + 1)),
    less: () => setCount((was) => Math.max(0, was - 1)),
  };
}
