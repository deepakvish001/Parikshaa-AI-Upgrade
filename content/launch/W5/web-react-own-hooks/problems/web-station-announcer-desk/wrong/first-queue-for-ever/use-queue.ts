import { useCallback, useState } from "react";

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

  const add = useCallback((text: string) => {
    setWaiting([...waiting, text]);
  }, []);

  const playNext = useCallback(() => {
    const [first, ...rest] = waiting;
    if (first === undefined) return;
    setPlaying(first);
    setWaiting(rest);
  }, []);

  const clear = useCallback(() => setWaiting([]), []);

  return { playing, waiting, add, playNext, clear };
}
