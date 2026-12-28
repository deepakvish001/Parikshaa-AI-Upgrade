import { useState } from "react";

// Your code: you can write, but nothing is ever saved. useSettled and useLeaving are ready to use.
export function useDraft(saved: string, save: (text: string) => void) {
  const [text, setText] = useState(saved);
  return { text, setText, status: "Saved" };
}
