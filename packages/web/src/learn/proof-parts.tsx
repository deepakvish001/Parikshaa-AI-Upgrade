/** What the proof's pages and its card both say: days and times, as a person reads them. */
const DAY = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" });
const DAY_TIME = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });
export const date = (iso: string): string => DAY.format(new Date(iso));
export const dateTime = (iso: string | null): string => (iso === null ? "tomorrow" : DAY_TIME.format(new Date(iso)));
