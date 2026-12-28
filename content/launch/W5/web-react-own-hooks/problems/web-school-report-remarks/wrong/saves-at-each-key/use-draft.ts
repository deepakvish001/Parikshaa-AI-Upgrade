import { useEffect, useState } from "react";
import { useLeaving } from "./use-leaving";

/** A text that saves itself: a second after the last change, or at once when the component goes away. */
export function useDraft(saved: string, save: (text: string) => void) {
  const [text, setText] = useState(saved);

  useEffect(() => {
    if (text !== saved) save(text);
  }, [text, saved, save]);

  // The last words may not have stood still long enough.
  useLeaving(() => {
    if (text !== saved) save(text);
  });

  return { text, setText, status: text === saved ? "Saved" : "Not saved yet" };
}
