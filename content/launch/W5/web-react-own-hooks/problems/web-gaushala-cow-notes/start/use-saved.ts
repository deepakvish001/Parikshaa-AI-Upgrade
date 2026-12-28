import { useState } from "react";

// Your code: this has the right shape, but it forgets the key and keeps nothing.
export function useSaved<T extends string | number | boolean>(key: string, first: T) {
  const [value, setValue] = useState(first);
  return [value, setValue] as const;
}
