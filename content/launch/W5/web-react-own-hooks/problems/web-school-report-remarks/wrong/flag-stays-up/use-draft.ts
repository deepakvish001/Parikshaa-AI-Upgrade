import { useEffect, useState } from "react";
import { useLeaving } from "./use-leaving";
import { useSettled } from "./use-settled";

export function useDraft(saved: string, save: (text: string) => void) {
  const [text, setState] = useState(saved);
  const [changed, setChanged] = useState(false);
  const settled = useSettled(text, 1000);

  const setText = (next: string) => {
    setState(next);
    setChanged(true);
  };

  useEffect(() => {
    if (!changed) return;
    save(settled);
    setChanged(false);
  }, [settled]);

  useLeaving(() => {
    if (changed) save(text);
  });

  return { text, setText, status: changed ? "Not saved yet" : "Saved" };
}
