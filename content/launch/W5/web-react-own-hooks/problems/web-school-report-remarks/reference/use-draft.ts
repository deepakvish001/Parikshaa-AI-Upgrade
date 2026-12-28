import { useEffect, useState } from "react";
import { useLeaving } from "./use-leaving";
import { useSettled } from "./use-settled";

/** A text that saves itself: a second after the last change, or at once when the component goes away. */
export function useDraft(saved: string, save: (text: string) => void) {
  const [text, setText] = useState(saved);
  const settled = useSettled(text, 1000);

  // After a save, `saved` is the same text, so this never sends one twice.
  useEffect(() => {
    if (settled !== saved) save(settled);
  }, [settled, saved, save]);

  // The last words may not have stood still long enough.
  useLeaving(() => {
    if (text !== saved) save(text);
  });

  return { text, setText, status: text === saved ? "Saved" : "Not saved yet" };
}
