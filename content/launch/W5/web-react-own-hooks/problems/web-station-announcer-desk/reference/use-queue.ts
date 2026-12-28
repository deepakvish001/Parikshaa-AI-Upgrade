import { useCallback, useState } from "react";

export interface Queue {
  playing: string | null;
  waiting: readonly string[];
  add: (text: string) => void;
  playNext: () => void;
  clear: () => void;
}

type Desk = Pick<Queue, "playing" | "waiting">;

/** The announcements of one desk. The three functions stay the same from the first draw to the last. */
export function useQueue(): Queue {
  // Both in one state: taking the first one out and playing it is a single step.
  const [desk, setDesk] = useState<Desk>({ playing: null, waiting: [] });

  // Nothing from this draw is used in here. React hands in the newest desk.
  const add = useCallback((text: string) => {
    setDesk((now) => ({ ...now, waiting: [...now.waiting, text] }));
  }, []);

  const playNext = useCallback(() => {
    setDesk((now) => {
      const [first, ...rest] = now.waiting;
      return first === undefined ? now : { playing: first, waiting: rest };
    });
  }, []);

  const clear = useCallback(() => {
    setDesk((now) => ({ ...now, waiting: [] }));
  }, []);

  return { ...desk, add, playNext, clear };
}
