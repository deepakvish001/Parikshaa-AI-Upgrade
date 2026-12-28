import { useEffect, useState } from "react";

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
  const [value, setValue] = useState<T>(() => load(key, first));

  useEffect(() => {
    setValue(load(key, first));
  }, [key, first]);

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue] as const;
}
