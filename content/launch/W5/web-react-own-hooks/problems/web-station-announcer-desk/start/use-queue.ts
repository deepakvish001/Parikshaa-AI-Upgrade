export interface Queue {
  playing: string | null;
  waiting: readonly string[];
  add: (text: string) => void;
  playNext: () => void;
  clear: () => void;
}

// Your code: this has the right shape, but it does nothing, and its functions are new at each draw.
export function useQueue(): Queue {
  return { playing: null, waiting: [], add: () => {}, playNext: () => {}, clear: () => {} };
}
