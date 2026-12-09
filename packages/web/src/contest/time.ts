import { useEffect, useState } from "react";

/**
 * Times as a contest shows them: always in IST (the contests are India's, and a learner abroad still reads the time
 * the contest's page and email give), and counted against the server's clock, never the device's alone: a device a few
 * minutes off would otherwise open the lobby late or say "Starts in 3:00" after the start.
 */

const ZONE = "Asia/Kolkata";

const DAY = new Intl.DateTimeFormat("en-IN", { timeZone: ZONE, weekday: "short", day: "numeric", month: "short" });
const TIME = new Intl.DateTimeFormat("en-IN", { timeZone: ZONE, hour: "numeric", minute: "2-digit", hour12: true });
const MONTH = new Intl.DateTimeFormat("en-IN", { timeZone: ZONE, month: "short" });
const DATE = new Intl.DateTimeFormat("en-IN", { timeZone: ZONE, day: "numeric" });
const FULL = new Intl.DateTimeFormat("en-IN", { timeZone: ZONE, day: "numeric", month: "short", year: "numeric", hour: "numeric", minute: "2-digit", hour12: true });

const ms = (at: string | number): number => (typeof at === "number" ? at : Date.parse(at));

/** "Sun, 25 Oct". */
export const dayOf = (at: string | number): string => DAY.format(ms(at));
/** "8:00 pm". */
export const timeOf = (at: string | number): string => TIME.format(ms(at)).replace(/\s?([ap])\.?m\.?/i, " $1m").toLowerCase();
/** "25 Oct 2026, 8:00 pm IST": a single moment written out. */
export const whenOf = (at: string | number): string => `${FULL.format(ms(at)).replace(/\s?([ap])\.?m\.?/i, " $1m")} IST`;
/** The date chip of a contest's card: day of the month and the month. */
export const chipOf = (at: string | number): { readonly day: string; readonly month: string } => ({ day: DATE.format(ms(at)), month: MONTH.format(ms(at)).toUpperCase() });

/** "Sun, 25 Oct · 8:00 pm – 9:30 pm IST" (with both days when it crosses midnight). */
export function rangeOf(start: string, end: string): string {
  const sameDay = dayOf(start) === dayOf(end);
  return `${dayOf(start)} · ${timeOf(start)} – ${sameDay ? "" : `${dayOf(end)} · `}${timeOf(end)} IST`;
}

/** A length: "90 min", "2 h", "2 h 30 min". */
export function lengthOf(fromMs: number, toMs: number): string {
  const minutes = Math.max(0, Math.round((toMs - fromMs) / 60_000));
  if (minutes < 120 && minutes % 60 !== 0) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`;
}

/** Seconds as a clock: "1:02:03", "41:12". */
export function clockOf(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const two = (n: number) => String(n).padStart(2, "0");
  return h > 0 ? `${h}:${two(m)}:${two(sec)}` : `${two(m)}:${two(sec)}`;
}

/** The time left, said in words for a screen reader: "1 hour 2 minutes left". */
export function leftInWords(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  if (h === 0 && m === 0) return "Less than a minute left";
  const parts = [h > 0 ? `${h} hour${h === 1 ? "" : "s"}` : null, m > 0 ? `${m} minute${m === 1 ? "" : "s"}` : null].filter(Boolean);
  return `${parts.join(" ")} left`;
}

/** Days, hours and minutes to a moment, for the countdown boxes. */
export function boxesOf(seconds: number): readonly { readonly value: string; readonly unit: string }[] {
  const s = Math.max(0, Math.floor(seconds));
  const two = (n: number) => String(n).padStart(2, "0");
  return [
    { value: two(Math.floor(s / 86_400)), unit: "days" },
    { value: two(Math.floor((s % 86_400) / 3600)), unit: "hr" },
    { value: two(Math.floor((s % 3600) / 60)), unit: "min" },
  ];
}

/** The server's clock less the device's: set from any answer that carries the server's `now`. */
let offsetMs = 0;
/** An answer's `now` has set it: a Date header, whole seconds only, no longer does. */
let precise = false;

/** Learn the server's clock from an answer's `now` (ISO). */
export function syncClock(serverNow: string, receivedAt = Date.now()): void {
  const at = Date.parse(serverNow);
  if (!Number.isFinite(at)) return;
  offsetMs = at - receivedAt;
  precise = true;
}

/**
 * Learn it from a response's Date header, before any answer with `now` has come (the list and the brief carry none):
 * the lobby's opening and late entry are then judged on the server's time from the first page, not a device's clock
 * minutes off. The header has whole seconds, so a device within 2 s of it is left as it is.
 */
export function syncClockFromHeader(date: string | null, receivedAt = Date.now()): void {
  if (precise || date === null) return;
  const at = Date.parse(date);
  if (!Number.isFinite(at)) return;
  const off = at + 500 - receivedAt;
  offsetMs = Math.abs(off) > 2_000 ? off : 0;
}

/** The server's time now, as best the page knows it. */
export const serverNow = (): number => Date.now() + offsetMs;

/** The server's time, again every `everyMs` (a second by default). */
export function useServerNow(everyMs = 1000): number {
  const [now, setNow] = useState(serverNow);
  useEffect(() => {
    const timer = setInterval(() => setNow(serverNow()), everyMs);
    return () => clearInterval(timer);
  }, [everyMs]);
  return now;
}

/** A calendar file for a contest (§2.1 step 2): its start and end, a link back, nothing else of the learner's. */
export function calendarOf(contest: { readonly slug: string; readonly title: string; readonly startsAt: string; readonly endsAt: string }, url: string, stamp = Date.now()): string {
  const utc = (at: string | number) => new Date(ms(at)).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const text = (value: string) => value.replace(/[\\;,]/g, (c) => `\\${c}`).replace(/\r?\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Parikshaa//Contest//EN",
    "BEGIN:VEVENT",
    `UID:${contest.slug}@parikshaa`,
    `DTSTAMP:${utc(stamp)}`,
    `DTSTART:${utc(contest.startsAt)}`,
    `DTEND:${utc(contest.endsAt)}`,
    `SUMMARY:${text(contest.title)}`,
    `DESCRIPTION:${text(`Proctored contest on Parikshaa. The lobby opens before the start: ${url}`)}`,
    `URL:${url}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}

/** Offer a text as a file to save. Nothing happens where the browser cannot (an old one, a test). */
export function saveFile(name: string, type: string, body: string): void {
  if (typeof URL.createObjectURL !== "function") return;
  const url = URL.createObjectURL(new Blob([body], { type }));
  const link = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
