import { useState } from "react";

type Saved = string | number | boolean;

/** What is kept under the key, or `first` when there is nothing, or nothing that can be read. */
function load<T extends Saved>(key: string, first: T): T {
  const text = localStorage.getItem(key);
  if (text === null) return first;
  try {
    return JSON.parse(text);
  } catch {
    return first;
  }
}

export function useSaved<T extends Saved>(key: string, first: T) {
  const [value, setState] = useState<T>(() => load(key, first));

  const setValue = (next: T | ((old: T) => T)) => {
    const now = typeof next === "function" ? next(load(key, first)) : next;
    localStorage.setItem(key, JSON.stringify(now));
    setState(now);
  };

  return [value, setValue] as const;
}
