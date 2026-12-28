export const villages = ["Rampur", "Sitapur", "Kheri", "Bhanpur"] as const;
export type Village = (typeof villages)[number];

export interface Answer {
  /** The number of the call that brought this answer: 1 for the first call of the page. */
  call: number;
  village: Village;
  /** Such as "Monday, 10 to 1, Dr Rao". Empty when no doctor comes this week. */
  days: string[];
}

/** What a village says the first time, and what it says after that: the timetable was changed in between. */
const timetable: Record<Village, { first: string[]; later: string[] }> = {
  Rampur: {
    first: ["Monday, 10 to 1, Dr Rao", "Thursday, 2 to 5, Dr Khan"],
    later: ["Monday, 10 to 1, Dr Rao", "Friday, 2 to 5, Dr Khan"],
  },
  Sitapur: {
    first: ["Tuesday, 9 to 12, Dr Mehta"],
    later: ["Tuesday, 9 to 12, Dr Mehta", "Saturday, 9 to 11, Dr Rao"],
  },
  Kheri: { first: [], later: [] },
  Bhanpur: {
    first: ["Wednesday, 10 to 2, Dr Khan", "Saturday, 3 to 6, Dr Mehta"],
    later: ["Saturday, 3 to 6, Dr Mehta"],
  },
};

const list = document.querySelector<HTMLOListElement>("#questions")!;
const quiet = document.querySelector<HTMLElement>("#quiet")!;
const asked = new Set<Village>();
let calls = 0;

function button(text: string, press: () => void) {
  const made = document.createElement("button");
  made.type = "button";
  made.textContent = text;
  made.addEventListener("click", press);
  return made;
}

/**
 * Calls the health centre of a village. The promise waits until somebody presses a button in the panel "Phone line":
 * it then brings the answer, or fails because the line broke.
 * A signal may be given, but need not be. When it is aborted, the promise fails at once with an AbortError.
 */
export function askVillage(village: Village, signal?: AbortSignal): Promise<Answer> {
  const call = ++calls;
  const days = timetable[village][asked.has(village) ? "later" : "first"];
  asked.add(village);

  return new Promise((bring, fail) => {
    const row = document.createElement("li");
    const close = () => {
      row.remove();
      quiet.hidden = list.children.length > 0;
    };
    const answers = button(`Call ${call}: ${village} answers`, () => {
      close();
      bring({ call, village, days: [...days] });
    });
    const breaks = button(`Call ${call}: the line breaks`, () => {
      close();
      fail(new Error(`The line to ${village} broke`));
    });
    breaks.className = "breaks";
    row.append(answers, breaks);
    list.append(row);
    quiet.hidden = true;
    signal?.addEventListener("abort", () => fail(signal.reason));
  });
}
