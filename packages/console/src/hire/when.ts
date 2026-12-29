/** Times are typed and shown in India, whatever the computer's own zone. */

const IST = "Asia/Kolkata";
const DAY = 86_400_000;
/** What a `datetime-local` field holds, as India's time. */
export const fromField = (value: string): string => `${value}:00+05:30`;
/** A moment as a `datetime-local` field holds it, in India. */
export const toField = (iso: string): string => new Date(Date.parse(iso) + 19_800_000).toISOString().slice(0, 16);
/** The date in India, `days` from now, as a date field holds it. */
export const dateIn = (days: number, now: number = Date.now()): string => new Date(now + 19_800_000 + days * DAY).toISOString().slice(0, 10);
const long = new Intl.DateTimeFormat("en-IN", { weekday: "short", day: "numeric", month: "short", timeZone: IST });
const clock = new Intl.DateTimeFormat("en-IN", { hour: "numeric", minute: "2-digit", timeZone: IST });
/** "Wed, 30 Dec". */
export const weekday = (iso: string): string => long.format(new Date(iso));
export const time = (iso: string): string => clock.format(new Date(iso));
export const whenLong = (iso: string): string => `${weekday(iso)}, ${time(iso)}`;
