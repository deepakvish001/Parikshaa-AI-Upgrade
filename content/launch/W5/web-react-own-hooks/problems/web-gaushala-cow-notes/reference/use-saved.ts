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

/** Like useState, but the value lives in localStorage under a key, and the key may change. */
export function useSaved<T extends Saved>(key: string, first: T) {
  // What was set since the page opened, by its key. A new key finds its own value at once.
  const [values, setValues] = useState<Record<string, T>>({});
  const value = values[key] ?? load(key, first);

  const setValue = (next: T | ((old: T) => T)) => {
    // The old value comes from the storage: there it is new, even for the second call in one click.
    const now = typeof next === "function" ? next(load(key, first)) : next;
    localStorage.setItem(key, JSON.stringify(now));
    setValues((all) => ({ ...all, [key]: now }));
  };

  return [value, setValue] as const;
}
