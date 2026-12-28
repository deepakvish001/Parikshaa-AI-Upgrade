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
  const [kept, setKept] = useState<{ key: string; value: T }>(() => ({ key, value: load(key, first) }));
  if (kept.key !== key) setKept({ key, value: load(key, first) });

  const setValue = (next: T | ((old: T) => T)) => {
    localStorage.setItem(key, JSON.stringify(next));
    setKept((old) => ({ key, value: typeof next === "function" ? next(old.value) : next }));
  };

  return [kept.value, setValue] as const;
}
