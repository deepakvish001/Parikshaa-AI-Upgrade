import { useState } from "react";

export interface Queue {
  playing: string | null;
  waiting: readonly string[];
  add: (text: string) => void;
  playNext: () => void;
  clear: () => void;
}

export function useQueue(): Queue {
  const [desk, setDesk] = useState<Pick<Queue, "playing" | "waiting">>({ playing: null, waiting: [] });

  const add = (text: string) => setDesk((now) => ({ ...now, waiting: [...now.waiting, text] }));

  const playNext = () =>
    setDesk((now) => {
      const [first, ...rest] = now.waiting;
      return first === undefined ? now : { playing: first, waiting: rest };
    });

  const clear = () => setDesk((now) => ({ ...now, waiting: [] }));

  return { ...desk, add, playNext, clear };
}
