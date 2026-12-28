export interface Tide {
  kind: "High" | "Low";
  time: string;
  metres: string;
}

export interface TideDay {
  name: string;
  tides: readonly Tide[];
}

export const dayNames = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] as const;

const book: readonly (readonly Tide[])[] = [
  [{ kind: "Low", time: "4:12 am", metres: "0.6" }, { kind: "High", time: "10:25 am", metres: "3.1" }, { kind: "Low", time: "4:40 pm", metres: "0.8" }, { kind: "High", time: "10:51 pm", metres: "2.9" }],
  [{ kind: "Low", time: "4:58 am", metres: "0.5" }, { kind: "High", time: "11:08 am", metres: "3.3" }, { kind: "Low", time: "5:24 pm", metres: "0.7" }, { kind: "High", time: "11:36 pm", metres: "3.0" }],
  [{ kind: "Low", time: "5:41 am", metres: "0.4" }, { kind: "High", time: "11:50 am", metres: "3.4" }, { kind: "Low", time: "6:06 pm", metres: "0.6" }],
  [{ kind: "High", time: "12:19 am", metres: "3.1" }, { kind: "Low", time: "6:22 am", metres: "0.4" }, { kind: "High", time: "12:31 pm", metres: "3.5" }, { kind: "Low", time: "6:47 pm", metres: "0.5" }],
  [{ kind: "High", time: "1:02 am", metres: "3.2" }, { kind: "Low", time: "7:03 am", metres: "0.5" }, { kind: "High", time: "1:12 pm", metres: "3.4" }, { kind: "Low", time: "7:29 pm", metres: "0.6" }],
];

/** Asks the harbour for one day: 0 is Monday, 4 is Friday. Every call is a new request. */
export function askForDay(day: number): Promise<TideDay> {
  return new Promise((resolve) => {
    held.push(() => resolve({ name: dayNames[day], tides: book[day] }));
    counts = { ...counts, sent: counts.sent + 1 };
    tell(0);
  });
}

// From here on: the practice line. It holds every answer until you let it through.
const held: (() => void)[] = [];
let counts = { sent: 0, delivered: 0 };
let seen = counts;
const listeners = new Set<() => void>();

function tell(ms: number) {
  setTimeout(() => {
    seen = counts;
    listeners.forEach((listener) => listener());
  }, ms);
}

export const practiceLine = {
  letThrough(which: "oldest" | "newest") {
    const answer = which === "oldest" ? held.shift() : held.pop();
    if (!answer) return;
    answer();
    counts = { ...counts, delivered: counts.delivered + 1 };
    tell(80);
  },
  counts: () => seen,
  watch(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
};
