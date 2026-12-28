import { MongoError } from "./errors.js";
import { isObjectId, isTimestamp, isNumber, show, typeName, type Val } from "./values.js";

// Dates, with time zones: the calendar behind $dateToString, $dateTrunc and the rest. The zones are the machine's own (ICU).

const bad = (code: number, message: string): MongoError => new MongoError(code, message);
const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const div = (a: number, b: number): number => Math.floor(a / b);
const mod = (a: number, b: number): number => a - b * Math.floor(a / b);

export interface Zone {
  /** Milliseconds ahead of UTC at a moment. */
  offset(utc: number): number;
  utc: boolean;
}
const UTC: Zone = { offset: () => 0, utc: true };
const zones = new Map<string, Zone>();

export function zoneOf(tz: Val): Zone {
  if (tz === undefined) return UTC;
  if (typeof tz !== "string") throw bad(40517, `timezone must evaluate to a string, found ${typeName(tz)}`);
  const known = zones.get(tz);
  if (known) return known;
  const fixed = /^([+-])(\d\d)(?::?(\d\d))?$/.exec(tz);
  let zone: Zone;
  if (fixed) {
    const off = (fixed[1] === "-" ? -1 : 1) * (Number(fixed[2]) * HOUR + Number(fixed[3] ?? 0) * MINUTE);
    zone = { offset: () => off, utc: false };
  } else if (tz === "UTC" || tz === "GMT" || tz === "Z") zone = { offset: () => 0, utc: true };
  else {
    let f: Intl.DateTimeFormat;
    try {
      f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric", second: "numeric", era: "short" });
    } catch {
      throw bad(40485, `unrecognized time zone identifier: "${tz}"`);
    }
    zone = {
      utc: false,
      offset(utc) {
        const p: Record<string, string> = {};
        for (const x of f.formatToParts(utc)) p[x.type] = x.value;
        const year = p["era"] === "BC" ? 1 - Number(p["year"]) : Number(p["year"]);
        return at(year, Number(p["month"]) - 1, Number(p["day"]), Number(p["hour"]), Number(p["minute"]), Number(p["second"])) - div(utc, SECOND) * SECOND;
      },
    };
  }
  zones.set(tz, zone);
  return zone;
}

/** `Date.UTC`, but for the years 0 to 99 too. */
function at(y: number, mo: number, d: number, h = 0, mi = 0, s = 0, ms = 0): number {
  const t = new Date(0);
  t.setUTCFullYear(y, mo, d);
  t.setUTCHours(h, mi, s, ms);
  return t.getTime();
}

/** The moment at which clocks in the zone show a time (given as if it were UTC). */
function fromLocal(local: number, zone: Zone): number {
  const first = local - zone.offset(local);
  return local - zone.offset(first);
}

interface Parts {
  year: number; month: number; day: number; hour: number; minute: number; second: number; ms: number;
  /** Sunday is 0. */
  weekday: number;
  /** The first of January is 1. */
  yearDay: number;
}
function partsOf(local: number): Parts {
  const d = new Date(local);
  const year = d.getUTCFullYear();
  return {
    year, month: d.getUTCMonth() + 1, day: d.getUTCDate(), hour: d.getUTCHours(), minute: d.getUTCMinutes(), second: d.getUTCSeconds(), ms: d.getUTCMilliseconds(),
    weekday: d.getUTCDay(), yearDay: div(local - at(year, 0, 1), DAY) + 1,
  };
}
function isoWeek(local: number): { year: number; week: number; day: number } {
  const p = partsOf(local);
  const day = p.weekday || 7;
  // The week belongs to the year that its Thursday is in.
  const thursday = partsOf(local + (4 - day) * DAY);
  return { year: thursday.year, week: div(thursday.yearDay - 1, 7) + 1, day };
}
/** The Monday that begins an ISO year. */
const isoStart = (year: number): number => {
  const fourth = at(year, 0, 4);
  return fourth - ((new Date(fourth).getUTCDay() || 7) - 1) * DAY;
};

export function toDate(v: Val): Date | undefined {
  if (v instanceof Date) return v;
  if (isObjectId(v)) return v.getTimestamp();
  if (isTimestamp(v)) return new Date(v.t * 1000);
  return undefined;
}

export const PARTS: Record<string, (local: number) => number> = {
  $year: (l) => partsOf(l).year, $month: (l) => partsOf(l).month, $dayOfMonth: (l) => partsOf(l).day, $dayOfWeek: (l) => partsOf(l).weekday + 1, $dayOfYear: (l) => partsOf(l).yearDay,
  $hour: (l) => partsOf(l).hour, $minute: (l) => partsOf(l).minute, $second: (l) => partsOf(l).second, $millisecond: (l) => partsOf(l).ms, $week: sundayWeek,
  $isoWeek: (l) => isoWeek(l).week, $isoWeekYear: (l) => isoWeek(l).year, $isoDayOfWeek: (l) => isoWeek(l).day,
};
function sundayWeek(l: number): number {
  const p = partsOf(l);
  return div(p.yearDay + 6 - p.weekday, 7);
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const pad = (n: number, w: number): string => String(n).padStart(w, "0");

export function formatDate(d: Date, format: string | undefined, zone: Zone, zoned: boolean): string {
  const off = zone.offset(d.getTime());
  const local = d.getTime() + off;
  const p = partsOf(local);
  const w = isoWeek(local);
  const f = format ?? (zoned && !zone.utc ? "%Y-%m-%dT%H:%M:%S.%L" : "%Y-%m-%dT%H:%M:%S.%LZ");
  let out = "";
  for (let i = 0; i < f.length; i++) {
    if (f[i] !== "%") {
      out += f[i];
      continue;
    }
    const c = f[++i];
    switch (c) {
      case undefined: throw bad(18535, "Unmatched '%' at end of format string");
      case "%": out += "%"; break;
      case "Y": out += pad(p.year, 4); break;
      case "m": out += pad(p.month, 2); break;
      case "d": out += pad(p.day, 2); break;
      case "H": out += pad(p.hour, 2); break;
      case "M": out += pad(p.minute, 2); break;
      case "S": out += pad(p.second, 2); break;
      case "L": out += pad(p.ms, 3); break;
      case "j": out += pad(p.yearDay, 3); break;
      case "w": out += p.weekday + 1; break;
      case "u": out += w.day; break;
      case "U": out += pad(sundayWeek(local), 2); break;
      case "V": out += pad(w.week, 2); break;
      case "G": out += pad(w.year, 4); break;
      case "b": out += MONTHS[p.month - 1]!.slice(0, 3); break;
      case "B": out += MONTHS[p.month - 1]!; break;
      case "z": {
        const m = Math.abs(div(off, MINUTE));
        out += `${off < 0 ? "-" : "+"}${pad(div(m, 60), 2)}${pad(m % 60, 2)}`;
        break;
      }
      case "Z": out += div(off, MINUTE); break;
      default: throw bad(18536, `Invalid format character '%${c}' in format string`);
    }
  }
  return out;
}

export function dateParts(d: Date, zone: Zone, iso: boolean): Record<string, number> {
  const local = d.getTime() + zone.offset(d.getTime());
  const p = partsOf(local);
  const time = { hour: p.hour, minute: p.minute, second: p.second, millisecond: p.ms };
  if (!iso) return { year: p.year, month: p.month, day: p.day, ...time };
  const w = isoWeek(local);
  return { isoWeekYear: w.year, isoWeek: w.week, isoDayOfWeek: w.day, ...time };
}

export function dateFromParts(v: Record<string, Val>, zone: Zone): Date {
  const read = (k: string, missing: number, low = -32768, high = 32767): number => {
    const x = v[k];
    if (x === undefined) return missing;
    if (!isNumber(x) || !Number.isInteger(Number(x))) throw bad(40515, `'${k}' must evaluate to an integer, found ${typeName(x)} with value ${show(x)}`);
    const n = Number(x);
    if (n < low || n > high) {
      throw k === "year" || k === "isoWeekYear" ? bad(k === "year" ? 40523 : 31095, `'${k}' must evaluate to an integer in the range 1 to 9999, found ${n}`) : bad(31034, `'${k}' must evaluate to a value in the range [${low}, ${high}]; value ${n} is not in range`);
    }
    return n;
  };
  const time = (): number => read("hour", 0) * HOUR + read("minute", 0) * MINUTE + read("second", 0, -Infinity, Infinity) * SECOND + read("millisecond", 0, -Infinity, Infinity);
  const day = v["isoWeekYear"] !== undefined
    ? isoStart(read("isoWeekYear", 1970, 1, 9999)) + ((read("isoWeek", 1) - 1) * 7 + read("isoDayOfWeek", 1) - 1) * DAY
    : at(read("year", 1970, 1, 9999), read("month", 1) - 1, read("day", 1));
  return new Date(fromLocal(day + time(), zone));
}

const UNIT = { millisecond: 1, second: SECOND, minute: MINUTE, hour: HOUR } as Record<string, number>;
const MONTHS_IN = { month: 1, quarter: 3, year: 12 } as Record<string, number>;
const UNITS = new Set([...Object.keys(UNIT), ...Object.keys(MONTHS_IN), "day", "week"]);

export function unitOf(op: string, v: Val): string {
  if (typeof v !== "string") throw bad(5439013, `${op} requires 'unit' to be a string, but got ${typeName(v)}`);
  if (!UNITS.has(v)) throw bad(9, `${op} parameter 'unit' value parsing failed :: caused by :: unknown time unit value: ${v}`);
  return v;
}
const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];
export function weekStart(op: string, v: Val): number {
  if (v === undefined) return 0;
  if (typeof v !== "string") throw bad(5439015, `${op} requires 'startOfWeek' to be a string, but got ${typeName(v)}`);
  const s = v.toLowerCase();
  const i = DAYS.findIndex((d) => d === s || d.slice(0, 3) === s);
  if (i < 0) throw bad(9, `${op} parameter 'startOfWeek' value cannot be recognized as a day of a week: ${v}`);
  return i;
}

export function addTo(d: Date, unit: string, n: number, zone: Zone): Date {
  const t = d.getTime();
  if (UNIT[unit]) return new Date(t + n * UNIT[unit]);
  const local = t + zone.offset(t);
  if (unit === "day" || unit === "week") return new Date(fromLocal(local + n * (unit === "week" ? 7 : 1) * DAY, zone));
  const p = partsOf(local);
  const months = p.year * 12 + p.month - 1 + n * MONTHS_IN[unit]!;
  const [y, m] = [div(months, 12), mod(months, 12)];
  const last = new Date(at(y, m + 1, 0)).getUTCDate();
  return new Date(fromLocal(at(y, m, Math.min(p.day, last)) + mod(local, DAY), zone));
}

/** How many borders of a unit lie between two moments. */
export function difference(a: Date, b: Date, unit: string, zone: Zone, start: number): number {
  const [la, lb] = [a, b].map((d) => d.getTime() + zone.offset(d.getTime())) as [number, number];
  if (UNIT[unit]) {
    const u = UNIT[unit];
    // By the clock's own borders, but in hours that passed: a clock put back does not take one away.
    const moved = zone.offset(b.getTime()) - zone.offset(a.getTime());
    return div(lb, u) - div(la, u) - Math.trunc(moved / u);
  }
  if (unit === "day") return div(lb, DAY) - div(la, DAY);
  if (unit === "week") {
    const week = (l: number): number => div(div(l, DAY) + 4 - start, 7); // The first of January 1970 was a Thursday.
    return week(lb) - week(la);
  }
  const months = (l: number): number => {
    const p = partsOf(l);
    return p.year * 12 + p.month - 1;
  };
  return div(months(lb), MONTHS_IN[unit]!) - div(months(la), MONTHS_IN[unit]!);
}

export function truncate(d: Date, unit: string, size: number, zone: Zone, start: number): Date {
  const t = d.getTime();
  // The server counts its steps from the first of January 2000, in the zone.
  const zero = at(2000, 0, 1);
  if (UNIT[unit]) {
    const from = fromLocal(zero, zone);
    const step = UNIT[unit] * size;
    return new Date(from + div(t - from, step) * step);
  }
  const local = t + zone.offset(t);
  if (unit === "day" || unit === "week") {
    const from = unit === "day" ? zero : zero + mod(start - 6, 7) * DAY; // It was a Saturday.
    const step = (unit === "week" ? 7 : 1) * size * DAY;
    return new Date(fromLocal(from + div(local - from, step) * step, zone));
  }
  const p = partsOf(local);
  const step = MONTHS_IN[unit]! * size;
  const months = div((p.year - 2000) * 12 + p.month - 1, step) * step;
  return new Date(fromLocal(at(2000 + div(months, 12), mod(months, 12), 1), zone));
}

const fail = (s: string, why: string): MongoError => bad(241, `Error parsing date string '${s}'; ${why}`);

/** A date from text without a format: ISO 8601, as the driver and `toISOString` write it. */
export function parseDate(s: string, zone?: Zone, zoned = false): Date {
  if (s === "") throw fail(s, "0: Empty string '\0'");
  const m = /^(\d{4})-(\d\d?)-(\d\d?)(?:[T ]+(\d\d):(\d\d)(?::(\d\d)(?:[.,](\d{1,9}))?)?\s*(Z|z|[+-]\d\d:?\d\d|[+-]\d\d)?)?$/.exec(s);
  if (!m) {
    if (/^\d{4}-(\d\d)/.test(s) && Number(s.slice(5, 7)) > 12) throw fail(s, `6: Unexpected character '${s[6]}'`);
    if (/^[a-z]/i.test(s)) throw fail(s, `0: passing a time zone identifier as part of the string is not allowed '${s[0]}'`);
    if (/^\d{1,2}[/.]\d|^\d{4}[/.]\d|^\d+ [a-z]/i.test(s) || /[a-z]{3,}/i.test(s)) {
      throw bad(238, `Parikshaa's practice database does not have this way of writing a date without a format: '${s}'. Write it as 2026-03-05T10:00:00Z, or give $dateFromString a format. (Real MongoDB reads some others.)`);
    }
    if (/^\d{4}(-\d\d?)?$/.test(s)) throw bad(241, `an incomplete date/time string has been found, with elements missing: "${s}"`);
    throw fail(s, `0: Unexpected character '${s[0]}'`);
  }
  const [, y, mo, d, h = "0", mi = "0", sec = "0", ms = "0", z] = m;
  if (Number(mo) > 12) throw fail(s, `6: Unexpected character '${s[6]}'`);
  const day = at(Number(y), Number(mo) - 1, Number(d));
  if (Number(mo) < 1 || Number(d) < 1 || new Date(day).getUTCDate() !== Number(d)) throw fail(s, `${s.length + 1 - (s.length > 10 ? 1 : 0)}: The parsed date was invalid '\0'`);
  if (Number(h) > 24 || Number(mi) > 59 || Number(sec) > 59) throw fail(s, `${s.indexOf(h, 10)}: Unexpected character '${h[0]}'`);
  const local = day + Number(h) * HOUR + Number(mi) * MINUTE + Number(sec) * SECOND + Number(ms.slice(0, 3).padEnd(3, "0"));
  if (z !== undefined) {
    if (zoned) throw bad(241, `you cannot pass in a date/time string with GMT offset together with a timezone argument`);
    return new Date(local - (z.toUpperCase() === "Z" ? 0 : zoneOf(z).offset(0)));
  }
  return new Date(fromLocal(local, zone ?? UTC));
}

/** A date from text by a format of `$dateFromString`. */
export function parseByFormat(s: string, format: string, zone: Zone, zoned: boolean): Date {
  const v: Record<string, number> = {};
  let offset: number | undefined;
  const problems: string[] = [];
  let i = 0;
  const digits = (max: number, name: string, scale = false): void => {
    // As the server's own reader does, what is not a digit is stepped over.
    const at = i;
    while (i < s.length && !/\d/.test(s[i]!)) i++;
    if (i === s.length) i = at;
    const m = new RegExp(`^\\d{1,${max}}`).exec(s.slice(i));
    if (!m) {
      problems.push(`${i}: A ${name} could not be found '${s[i] ?? "\0"}'`);
      return;
    }
    v[name] = Number(scale ? m[0].padEnd(max, "0") : m[0]);
    i += m[0].length;
  };
  for (let k = 0; k < format.length; k++) {
    let c = format[k]!;
    if (c !== "%" || format[k + 1] === "%") {
      if (c === "%") k++;
      if (s[i] !== c) {
        problems.push(`${i}: Format literal not found '${s[i] ?? "\0"}'`);
        // The place is not taken up: what is read next begins here again.
        if (i >= s.length) break;
        continue;
      }
      i++;
      continue;
    }
    c = format[++k] ?? "";
    switch (c) {
      case "Y": digits(4, "four digit year"); break;
      case "m": digits(2, "two digit month"); break;
      case "d": digits(2, "two digit day"); break;
      case "H": digits(2, "two digit hour"); break;
      case "M": digits(2, "two digit minute"); break;
      case "S": digits(2, "two digit second"); break;
      case "L": digits(3, "three digit millisecond", true); break;
      case "j": digits(3, "three digit day-of-year"); break;
      case "G": digits(4, "four digit ISO year"); break;
      case "V": digits(2, "two digit ISO week"); break;
      case "u": digits(1, "one digit ISO day of week"); break;
      case "b": case "B": {
        const n = MONTHS.findIndex((m) => s.slice(i).toLowerCase().startsWith((c === "b" ? m.slice(0, 3) : m).toLowerCase()));
        if (n < 0) problems.push(`${i}: A textual month could not be found '${s[i] ?? "\0"}'`);
        else {
          v["two digit month"] = n + 1;
          i += c === "b" ? 3 : MONTHS[n]!.length;
        }
        break;
      }
      case "z": {
        const m = /^(Z|[+-]\d\d:?(\d\d)?)/.exec(s.slice(i));
        if (!m) problems.push(`${i}: The timezone could not be found in the database '${s[i] ?? "\0"}'`);
        else {
          offset = m[0] === "Z" ? 0 : zoneOf(m[0]).offset(0);
          i += m[0].length;
        }
        break;
      }
      case "Z": {
        const m = /^[+-]?\d{1,4}/.exec(s.slice(i));
        if (!m) problems.push(`${i}: The timezone offset could not be found '${s[i] ?? "\0"}'`);
        else {
          offset = Number(m[0]) * MINUTE;
          i += m[0].length;
        }
        break;
      }
      default: throw bad(18536, `Invalid format character '%${c}' in format string`);
    }
  }
  if (i < s.length && !problems.some((p) => p.includes("could not be found"))) problems.push(`${i}: Trailing data '${s[i]}'`);
  if (problems.length) throw fail(s, problems.join("; "));
  const [y, mo, d, iso] = [v["four digit year"], v["two digit month"], v["two digit day"], v["four digit ISO year"]];
  let day: number;
  if (iso !== undefined) day = isoStart(iso) + (((v["two digit ISO week"] ?? 1) - 1) * 7 + (v["one digit ISO day of week"] ?? 1) - 1) * DAY;
  else if (y !== undefined && v["three digit day-of-year"] !== undefined) day = at(y, 0, v["three digit day-of-year"]);
  else {
    if (y === undefined || mo === undefined || d === undefined) throw bad(241, `an incomplete date/time string has been found, with elements missing: "${s}"`);
    if (mo < 1 || mo > 12 || d < 1) throw fail(s, `${s.length}: The parsed date was invalid '\0'`);
    day = at(y, mo - 1, d);
    if (new Date(day).getUTCDate() !== d) throw fail(s, `${s.length}: The parsed date was invalid '\0'`);
  }
  const local = day + (v["two digit hour"] ?? 0) * HOUR + (v["two digit minute"] ?? 0) * MINUTE + (v["two digit second"] ?? 0) * SECOND + (v["three digit millisecond"] ?? 0);
  if (offset !== undefined) {
    if (zoned) throw bad(241, "you cannot pass in a date/time string with GMT offset together with a timezone argument");
    return new Date(local - offset);
  }
  return new Date(fromLocal(local, zone));
}
