export interface Pledge {
  name: string;
  hours: number;
}

/** What the server has already. */
export const saved: readonly Pledge[] = [
  { name: "Asha", hours: 4 },
  { name: "Binu", hours: 2 },
];

/** Sends one pledge. The promise is fulfilled when it is saved, and rejected when it is not. */
export function sendPledge(pledge: Pledge): Promise<void> {
  return new Promise((resolve, reject) => {
    held.push({ name: pledge.name, save: resolve, fail: () => reject(new Error("Not saved")) });
    tell(0);
  });
}

// From here on: the practice line. It holds every pledge until you say how it ends.
interface Held {
  name: string;
  save: () => void;
  fail: () => void;
}
const held: Held[] = [];
let waiting = "On the way: none";
const listeners = new Set<() => void>();

function tell(ms: number) {
  setTimeout(() => {
    waiting = `On the way: ${held.map((one) => one.name).join(", ") || "none"}`;
    listeners.forEach((listener) => listener());
  }, ms);
}

export const practiceLine = {
  end(which: "oldest" | "newest", how: "save" | "fail") {
    const one = which === "oldest" ? held.shift() : held.pop();
    one?.[how]();
    tell(80);
  },
  waiting: () => waiting,
  watch(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
