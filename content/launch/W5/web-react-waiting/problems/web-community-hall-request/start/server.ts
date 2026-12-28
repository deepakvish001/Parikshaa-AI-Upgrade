export type FieldName = "name" | "phone" | "day" | "guests";
/** What the user wrote, as it stands in the fields. */
export type HallRequest = Record<FieldName, string>;

export type Answer =
  | { kind: "faults"; faults: Partial<Record<FieldName, string>> }
  | { kind: "clash"; message: string }
  | { kind: "receipt"; number: string };

const takenDays = new Set([9, 10, 24]);
let lastReceipt = 500;

function decide(request: HallRequest): Answer {
  const faults: Partial<Record<FieldName, string>> = {};
  const day = Number(request.day);
  const guests = Number(request.guests);
  if (request.name.trim() === "") faults.name = "Write your name.";
  if (!/^\d{10}$/.test(request.phone.trim())) faults.phone = "A phone number has 10 digits.";
  if (!Number.isInteger(day) || day < 1 || day > 31) faults.day = "Choose a day from 1 to 31.";
  if (!Number.isInteger(guests) || guests < 1 || guests > 200) faults.guests = "The hall is for 1 to 200 guests.";
  if (Object.keys(faults).length > 0) return { kind: "faults", faults };
  if (takenDays.has(day)) return { kind: "clash", message: `The hall is taken on ${day} May. Choose another day.` };
  lastReceipt += 1;
  return { kind: "receipt", number: `CH-${lastReceipt}` };
}

/** Sends one request to the hall office. The promise never fails: a refusal is an answer too. */
export function sendRequest(request: HallRequest): Promise<Answer> {
  return new Promise((resolve) => {
    held.push(() => resolve(decide(request)));
    counts = { ...counts, sent: counts.sent + 1 };
    tell(0);
  });
}

// From here on: the practice line. It holds every answer until you let it through.
const held: (() => void)[] = [];
let counts = { sent: 0, answered: 0 };
let seen = counts;
const listeners = new Set<() => void>();

function tell(ms: number) {
  setTimeout(() => {
    seen = counts;
    listeners.forEach((listener) => listener());
  }, ms);
}

export const practiceLine = {
  letThrough() {
    const answer = held.shift();
    if (!answer) return;
    answer();
    counts = { ...counts, answered: counts.answered + 1 };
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
