// The disk of the locker. It is finished. Writing takes a moment, and clearing takes a longer one. It counts what it does.
import { setTimeout as moment } from "node:timers/promises";

const kept = new Map(); // key -> Buffer
let writes = 0;

export const disk = {
  /** Keeps `bytes` under `key`. They are there when it has finished. */
  async write(key, bytes) {
    writes += 1;
    await moment(20);
    kept.set(key, bytes);
  },
  /** Clears `key`. It is gone when it has finished. */
  async remove(key) {
    await moment(40);
    kept.delete(key);
  },
  /** The bytes under `key`, at once, or null. */
  read: (key) => kept.get(key) ?? null,
  /** For the checks: how many contents there are, their bytes together, and how often it has written. */
  counts: () => ({ contents: kept.size, bytes: [...kept.values()].reduce((n, b) => n + b.length, 0), writes }),
};
