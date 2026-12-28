import { useCallback, useEffect, useRef, useState } from "react";

export interface Queue {
  playing: string | null;
  waiting: readonly string[];
  add: (text: string) => void;
  playNext: () => void;
  clear: () => void;
}

export function useQueue(): Queue {
  const [playing, setPlaying] = useState<string | null>(null);
  const [waiting, setWaiting] = useState<string[]>([]);

  // The functions stay the same and look up the queue here.
  const newest = useRef(waiting);
  useEffect(() => {
    newest.current = waiting;
  }, [waiting]);

  const add = useCallback((text: string) => {
    setWaiting([...newest.current, text]);
  }, []);

  const playNext = useCallback(() => {
    const [first, ...rest] = newest.current;
    if (first === undefined) return;
    setPlaying(first);
    setWaiting(rest);
  }, []);

  const clear = useCallback(() => setWaiting([]), []);

  return { playing, waiting, add, playNext, clear };
}
