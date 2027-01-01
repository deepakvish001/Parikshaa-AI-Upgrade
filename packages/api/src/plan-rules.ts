import { PLANNER_LIMITS, type PlannerConfig, type PlannerSetup, type PlannerSubject, type PlanNote, type PlanReading } from "@parikshaa/core";
import { addDays } from "./prep-plan.js";

/**
 * The plan page's own reader: rules, in English and Hinglish, always there and free (plan-reader.ts has the AI's).
 * It says only what the words say: a part it is not sure of stays null, and the page asks. The text is data: it is
 * matched against words and never run, stored or logged.
 */

/** What a reader may answer with: the site's own goals, subjects, questions, languages and companies. */
export interface PlanOptions {
  readonly today: string;
  readonly templates: PlannerSetup["templates"];
  readonly subjects: PlannerSetup["subjects"];
  readonly questions: PlannerConfig["questions"];
  readonly codeLangs: PlannerSetup["codeLangs"];
  readonly companies: readonly { readonly slug: string; readonly name: string }[];
}
export interface RulesReading {
  readonly reading: PlanReading;
  readonly notes: readonly PlanNote[];
}

export const EMPTY_READING: PlanReading = { template: null, deadline: null, dailyMinutes: null, weekendMinutes: null, offDays: null, subjects: [], codeLang: null, companies: [], answers: {} };

const NUMBERS: Readonly<Record<string, number>> = {
  a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12,
  ek: 1, do: 2, teen: 3, tin: 3, char: 4, chaar: 4, panch: 5, paanch: 5, chhe: 6, che: 6, chhah: 6, saat: 7, aath: 8, nau: 9, das: 10, dus: 10, barah: 12,
  dedh: 1.5, dhai: 2.5, aadha: 0.5, adha: 0.5, half: 0.5,
};
const WORD_NUMBER = Object.keys(NUMBERS).sort((a, b) => b.length - a.length).join("|");
const NUM = `(\\d{1,4}(?:\\.\\d{1,2})?|${WORD_NUMBER})`;
const numberOf = (word: string): number => NUMBERS[word] ?? Number(word);

const MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"] as const;
const MONTH = "(jan(?:uary)?|feb(?:ruary)?|mar(?:ch)?|apr(?:il)?|may|june?|july?|aug(?:ust)?|sept?(?:ember)?|oct(?:ober)?|nov(?:ember)?|dec(?:ember)?)";
const monthOf = (word: string): number => MONTHS.indexOf(word.slice(0, 3) as (typeof MONTHS)[number]);

const DAY = "(sun|mon|tues?|wed(?:nes)?|thu(?:rs)?|fri|sat(?:ur)?)(?:days?)?|(ravivaar|raviwar|itvaar|itwar|somvaar|somwar|mangalvaar|mangalwar|budhvaar|budhwar|guruvaar|guruwar|shukravaar|shukrawar|shanivaar|shaniwar)";
const HINDI_DAYS: Readonly<Record<string, number>> = { rav: 0, itv: 0, itw: 0, som: 1, man: 2, bud: 3, gur: 4, shu: 5, sha: 6 };
const dayOf = (word: string): number => HINDI_DAYS[word.slice(0, 3)] ?? ["sun", "mon", "tue", "wed", "thu", "fri", "sat"].indexOf(word.slice(0, 3));

/** Small letters, plain spaces and digits, and no more than is read. */
export const plain = (text: string): string =>
  text
    .normalize("NFKC")
    .slice(0, 2_000)
    .toLowerCase()
    .replace(/[\u0000-\u001f\u007f\u0085\u2028\u2029]+/g, " , ")
    .replace(/[’‘]/g, "'")
    .replace(/[‐-―]/g, "-")
    .replace(/ {2,}/g, " ")
    .trim();

/** The date of a day and a month (from 0), the next to come when no year was said; null when there is no such day. */
function dated(day: number, month: number, year: number | null, today: string): string | null {
  const make = (y: number) => {
    const d = new Date(Date.UTC(y, month, day));
    return d.getUTCMonth() === month && d.getUTCDate() === day ? d.toISOString().slice(0, 10) : null;
  };
  const now = Number(today.slice(0, 4));
  if (year !== null) return make(year < 100 ? 2000 + year : year);
  // 29 February may be some years away.
  for (let y = now; y <= now + 4; y++) {
    const found = make(y);
    if (found !== null && found >= today) return found;
  }
  return null;
}

function plusMonths(day: string, n: number): string {
  const [y, m, d] = day.split("-").map(Number) as [number, number, number];
  const last = new Date(Date.UTC(y, m - 1 + n + 1, 0)).getUTCDate();
  return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last))).toISOString().slice(0, 10);
}

const A_DATE = `(?:20\\d{2}-\\d{1,2}-\\d{1,2}|\\d{1,2}[/.-]\\d{1,2}[/.-]\\d{2,4}|\\d{1,2}(?:st|nd|rd|th)?(?: of)? ${MONTH}\\b(?:,? 20\\d{2}\\b)?|${MONTH}(?: \\d{1,2}(?:st|nd|rd|th)?\\b)?(?:,? 20\\d{2}\\b)?)`;
const SPAN = "(?:days?|din|weeks?|hafte|hafta|hafton|months?|mahine|mahina|mahino|years?|saal)";
/** What a learner gets ready for: a day it begins is the day to be ready by. */
const AIM = "(?:interviews?|placements?|exams?|tests?|drives?|hiring|season|internship)";
const STARTS = [
  // "from 1 Jan to 31 March", "starting next month", "I will start in 2 weeks", "kal se", "1 jan se 31 march tak".
  new RegExp(`\\b(?:from|since|start(?:s|ing)?(?: from| on)?|begin(?:s|ning)?(?: from| on)?) (?:the )?${A_DATE}`, "g"),
  /\b(?:start(?:s|ing)?|begin(?:s|ning)?)(?: from| on)? (?:today|tomorrow|now|(?:next|this) (?:week|month))\b/g,
  new RegExp(`\\b(?:start(?:ing)?|begin(?:ning)?)(?: \\w+)? (?:in|after) ${NUM} ${SPAN}\\b`, "g"),
  /\b(?:aaj|kal|parso|abhi|agle (?:hafte|mahine)|next (?:week|month)) se\b/g,
  new RegExp(`\\b${A_DATE} se\\b(?! pehle)`, "g"),
];
/** The day somebody begins is not the day they want to be ready by, unless it is what they get ready for that begins. */
const withoutStart = (text: string): string =>
  STARTS.reduce(
    (left, start) =>
      left.replace(start, (found: string, ...rest: unknown[]) => {
        const at = rest.find((x): x is number => typeof x === "number")!;
        const aimBegins = new RegExp(`\\b${AIM}(?: \\w+)? $`).test(left.slice(0, at)) || new RegExp(`^ ${AIM}(?: season)? (?:start|shuru|chalu|hai|hain|hogi|hoga|honge)`).test(left.slice(at + found.length));
        return aimBegins ? found : " , ";
      }),
    text,
  );

/** "two and a half months", "a month and a half", "half a year", "a couple of months", each as one number. */
const wholeSpans = (text: string): string =>
  text
    .replace(new RegExp(`\\b${NUM} and (?:a )?half (?=${SPAN}\\b)`, "g"), (_, n: string) => `${numberOf(n) + 0.5} `)
    .replace(/\b(?:a|one) (week|month|year) and a half\b/g, "1.5 $1s")
    .replace(/\bhalf an? year\b/g, "6 months")
    .replace(new RegExp(`\\b(?:a )?couple of (?=${SPAN}\\b)`, "g"), "2 ");

/** A part of a sentence about what is over: its dates and times are none of the plan's. */
const isOver = (part: string): boolean =>
  !/\b(?:is|are|will|want|need|must|should|have to|to be|hai|hain|chahiye|(?:postponed|moved|shifted|re-?scheduled|scheduled|fixed) (?:to|for|on))\b/.test(part) &&
  (/\b(?:was|were|graduated|passed out|took|solved|gave|failed|laid off|joined|did|ago)\b/.test(part) || (/\b(?:started|finished|completed|studied)\b/.test(part) && !new RegExp(`\\b${AIM}\\b`).test(part)));

/** "have been preparing for", "worked for": a time gone by, not one to come. */
const GONE_BY = /(?:\b(?:have|has|had|i've)|'ve) (?:\w+ ){0,2}?(?:been|worked|studied|coded|done|practi[sc]ed|prepared|learn(?:t|ed))\b[^,.;]*\bfor (?:about |almost |over )?$|\b(?:been|worked)\b[^,.;]*\bfor (?:about |almost |over )?$/;

type Said = { readonly day: string } | { readonly note: PlanNote } | null;

/**
 * The date said, as a day; or why the one said is no date. Of several, the one beside what is prepared for: "holidays
 * till 5 Jan, exam in March" is March, "my semester ends in 3 weeks, then placements in 4 months" is four months.
 */
function deadlineIn(whole: string, today: string): Said {
  const parts = withoutStart(wholeSpans(whole))
    .split(/;|,(?! ?20\d{2}\b)|\. |\b(?:and|aur|but|lekin|phir|then)\b/)
    .filter((part) => !isOver(part));
  for (const aim of [/\b(?:interviews?|placements?|drives?)\b/, /\b(?:exams?|tests?|ready|finish|complete|khatam)\b/]) {
    for (const part of parts) {
      const said = aim.test(part) ? dateIn(part.trim(), today) : null;
      if (said !== null) return said;
    }
  }
  return dateIn(parts.join(" , "), today);
}

function dateIn(text: string, today: string): Said {
  const found = (day: string | null): Said => (day === null ? { note: "no_such_date" } : { day });
  const iso = /\b(20\d{2})-(\d{1,2})-(\d{1,2})\b/.exec(text);
  if (iso !== null) return found(dated(Number(iso[3]), Number(iso[2]) - 1, Number(iso[1]), today));
  const full = /\b(\d{1,2})[/.-](\d{1,2})[/.-](20\d{2}|\d{2})\b/.exec(text);
  if (full !== null) return found(dated(Number(full[1]), Number(full[2]) - 1, Number(full[3]), today));
  // "15 March", "15th of March 2027", "March 15": a year only right after.
  const named = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?(?: of)? ${MONTH}\\b(?:,? (20\\d{2})\\b)?`).exec(text);
  if (named !== null) return found(dated(Number(named[1]), monthOf(named[2]!), named[3] === undefined ? null : Number(named[3]), today));
  const american = new RegExp(`\\b${MONTH} (\\d{1,2})(?:st|nd|rd|th)?\\b(?! ?(?:hours?|hrs?|h|min|ghan))(?:,? (20\\d{2})\\b)?`).exec(text);
  if (american !== null) return found(dated(Number(american[2]), monthOf(american[1]!), american[3] === undefined ? null : Number(american[3]), today));
  // "by 15/3": without a year only after a word that makes it a date ("24/7" is none).
  const short = /\b(?:by|before|on|till|until) (\d{1,2})\/(\d{1,2})\b/.exec(text) ?? /\b(\d{1,2})\/(\d{1,2}) (?:tak|ko|se pehle)\b/.exec(text);
  if (short !== null) return found(dated(Number(short[1]), Number(short[2]) - 1, null, today));
  if (/\b(?:by|before) tomorrow\b|\btomorrow\b|\bkal (?:tak|hai|interview|exam)\b/.test(text)) return { day: addDays(today, 1) };
  // "in 6 weeks", "3 mahine me": not "5 days a week", "2 hours in 3 days", "2 years of experience" or "the last 3 months".
  const spans = new RegExp(`(\\b(?:last|past|since|previous|pichle|every|har|for the last) )?\\b${NUM} ?-?(days?|din|weeks?|hafte|hafta|hafton|months?|mahine|mahina|mahino|years?|saal)\\b(?=(.{0,24}))`, "g");
  for (const m of text.matchAll(spans)) {
    const [, before, amount, unit, after] = m as unknown as [string, string | undefined, string, string, string];
    if (before !== undefined || GONE_BY.test(text.slice(Math.max(0, m.index - 80), m.index)) || /^'? ?(?:of )?(?:work )?(?:ka |ki )?(?:experience|exp\b|old\b|ago\b|pehle\b|purana|gap\b|break\b|notice\b|se\b(?! (?:pehle|kam|zyada)\b))/.test(after)) continue;
    // "a gap of 1 year", "working at TCS for 2 years".
    if (/\b(?:gap|break|pause|notice(?: period)?|internship|contract|experience) of (?:about |almost )?$|\bwork(?:ing)? (?:at|in|with|as) [^,.;]*\bfor (?:about |almost |over |the )?$/.test(text.slice(Math.max(0, m.index - 80), m.index))) continue;
    if (/^(?:days?|din)$/.test(unit) && /^ ?(?:a|per|every|each|in a|\/) ?week|^ ?(?:hafte|har hafte|weekly)/.test(after)) continue;
    // "a day", "a week" on their own are how often, not how long.
    if (/^(?:a|an|ek)$/.test(amount) && !/\b(?:in|within|after|have|about|only|just|bas|sirf)(?: about| only| just)? $/.test(text.slice(0, m.index).slice(-16)) && !/^ (?:me|mein|left|to go|baad|time|hai|ka time)\b/.test(after)) continue;
    const n = numberOf(amount);
    if (!(n > 0) || n > 2_000) continue;
    if (/^(?:day|din)/.test(unit)) return { day: addDays(today, Math.round(n)) };
    if (/^(?:week|haft)/.test(unit)) return { day: addDays(today, Math.round(n * 7)) };
    const months = /^(?:month|mahin)/.test(unit) ? n : n * 12;
    return { day: addDays(plusMonths(today, Math.min(600, Math.floor(months))), Math.round((months % 1) * 30)) };
  }
  if (/\bnext month\b|\bagle mahine\b/.test(text)) return { day: plusMonths(today, 1) };
  if (/\bnext week\b|\bagle hafte\b/.test(text)) return { day: addDays(today, 7) };
  // A month alone: its first day after "by" or "before", else its last.
  const month = new RegExp(`\\b(by|before|till|until|in|from|end of|for) (?:the )?(?:end of |next )?${MONTH}\\b(?: (20\\d{2})\\b)?`).exec(text) ?? null;
  const hindi = month === null ? new RegExp(`\\b()${MONTH}(?: (20\\d{2}))? (?:tak|me|mein|se pehle)\\b`).exec(text) : null;
  const alone = month ?? hindi;
  if (alone !== null) {
    const at = monthOf(alone[2]!);
    // "Placements start in July": the day they begin.
    const first = (/^(?:by|before|till|until|from)$/.test(alone[1]!) || alone[0].endsWith("se pehle") || /\b(?:starts?|begins?) $/.test(text.slice(0, alone.index))) && !alone[0].includes("end of");
    const year = alone[3] === undefined ? null : Number(alone[3]);
    if (first) return found(dated(1, at, year, today));
    const y = year ?? (Number(today.slice(5, 7)) - 1 <= at ? Number(today.slice(0, 4)) : Number(today.slice(0, 4)) + 1);
    return { day: new Date(Date.UTC(y, at + 1, 0)).toISOString().slice(0, 10) };
  }
  return null;
}

/** A date a plan can have, or the reason it cannot. */
export function settleDate(day: string | null, today: string): { readonly deadline: string | null; readonly note: PlanNote | null } {
  if (day === null) return { deadline: null, note: null };
  if (day < today) return { deadline: null, note: "past_date" };
  if (day < addDays(today, PLANNER_LIMITS.minDays)) return { deadline: null, note: "date_too_soon" };
  if (day > addDays(today, PLANNER_LIMITS.maxDays)) return { deadline: null, note: "date_too_far" };
  return { deadline: day, note: null };
}

const HOUR = "(?:hours?|hrs?|ghante|ghanta|ghanton)";
const MINUTE = "(?:minutes?|mins?|minat)";
/** Time spent at work, in class or asleep; "after office 2 hours" is time to study again. */
const BUSY = /\b(?:sleep|sona|sota|soti|college|job|office|school|work|class(?:es)?)\b/;
const STUDY = /\b(?:study|studying|padh\w*|practi[sc]e|after|before|besides|along ?side|with|free|can|ke baad|ke saath)\b/;
const WEEKEND = /\bweek ?ends?\b|\bsat(?:urday)?s?(?: ?(?:and|&|aur|-|\/) ?sun(?:day)?s?)\b|\bshani ?-?ravi/;

const PART_OF_DAY = "(morning|afternoon|evening|night|subah|shaam|sham|dopahar|raat)";
/** "2 hours in the morning and 1 hour at night" is three hours of one day. */
function dayAsOne(text: string): string {
  if (WEEKEND.test(text) || /\bweek ?(?:days?|ends?)\b/.test(text)) return text;
  const minutes = (n: string, hours: string | undefined) => numberOf(n) * (hours === undefined ? 1 : 60);
  const after = [...text.matchAll(new RegExp(`\\b${NUM} ?(?:(${HOUR})|${MINUTE})(?: (?:in|at|ko|every|each))?(?: the)? ${PART_OF_DAY}\\b`, "g"))].map((m) => ({ part: m[3]!, minutes: minutes(m[1]!, m[2]) }));
  const before = [...text.matchAll(new RegExp(`\\b${PART_OF_DAY}(?: ko| me| mein)? ${NUM} ?(?:(${HOUR})|${MINUTE})\\b`, "g"))].map((m) => ({ part: m[1]!, minutes: minutes(m[2]!, m[3]) }));
  const said = after.length > 1 ? after : before;
  if (said.length < 2 || new Set(said.map((x) => x.part)).size !== said.length) return text;
  return `${said.reduce((n, x) => n + x.minutes, 0)} minutes`;
}

/** Minutes on a study day, and at the weekend when they differ. */
function minutesIn(text: string): { readonly daily: number | null; readonly weekend: number | null; readonly weekly: number | null; readonly wrong: boolean } {
  let daily: number | null = null;
  let weekend: number | null = null;
  let weekly: number | null = null;
  let wrong = false;
  const one = text
    // Both days said as one, before the sentence is cut at "and".
    .replace(/\b(?:sat(?:urday)?s?|shani(?:vaar|war)) ?(?:and|&|aur|-|\/) ?(?:sun(?:day)?s?|ravi(?:vaar|war))\b/g, "weekend")
    .replace(/\b(\d{1,2})h ?(\d{1,2})m?\b/g, (_, h: string, m: string) => `${Number(h) * 60 + Number(m)} minutes`)
    // "2h", "45 m": the letter alone only after a digit, so that "I am" is no minute.
    .replace(/(\d) ?h\b/g, "$1 hours")
    .replace(/(\d) ?m\b/g, "$1 minutes")
    // "2 to 3 hours" is the smaller one: a plan that asks for less than there is time for holds.
    .replace(new RegExp(`${NUM} ?(?:-|to|se) ?${NUM} ?(?=${HOUR}\\b|${MINUTE}\\b)`, "g"), "$1 ")
    .replace(new RegExp(`\\bbetween ${NUM} and ${NUM} ?(?=${HOUR}\\b|${MINUTE}\\b)`, "g"), "$1 ")
    .replace(new RegExp(`\\b${NUM} and (?:a )?half ${HOUR}\\b`, "g"), (_, n: string) => `${numberOf(n) + 0.5} hours`)
    .replace(/\bhalf an? hour\b/g, "30 minutes")
    .replace(new RegExp(`\\b${NUM} ?${HOUR},?(?: and| aur)? ${NUM} ?${MINUTE}\\b`, "g"), (_, h: string, m: string) => `${numberOf(h) * 60 + numberOf(m)} minutes`)
    // "2 hours daily except Sunday": the hours are not Sunday's. "Including weekends": they are every day's.
    .replace(new RegExp(`\\b(?:except|excluding|including|without|skip|no|none|not|even|also) (?:on |for |the )*(?:${DAY}|week ?ends?)\\b`, "g"), " ")
    .replace(new RegExp(`\\b(?:${DAY}|week ?ends?) (?:ko |ke |is |are )?(?:chh?od\\w*|chh?utti|off|nahi|nahin|bhi)\\b(?: kar\\b| ke\\b)?`, "g"), " ");
  for (const part of dayAsOne(one).split(/[,;\n]|\. |\band\b|\baur\b|\bbut\b|\blekin\b|&/)) {
    const m = new RegExp(`\\b${NUM} ?-?(?:(${HOUR})|(${MINUTE}))\\b`).exec(part);
    if (m === null) continue;
    const minutes = Math.round(numberOf(m[1]!) * (m[2] === undefined ? 1 : 60));
    if (/\b(?:interview|exam|test|round|paper|contest)\b/.test(part) && !/\b(?:study|day|daily|roz|padh)/.test(part)) continue;
    if (BUSY.test(part) && !STUDY.test(part)) continue;
    const perWeek = new RegExp(`${HOUR} ?(?:a|per|every|each|in a|\\/) ?week\\b(?! ?(?:day|end))|\\bweekly\\b|\\bhafte me`).test(part);
    if (perWeek) {
      weekly ??= minutes;
      continue;
    }
    const ok = minutes >= 15 && minutes <= 720;
    if (!ok) wrong = true;
    else if ((WEEKEND.test(part) || /\b(?:sat(?:urday)?s?|sun(?:day)?s?|shani(?:vaar|war)|ravi(?:vaar|war))\b/.test(part)) && !/\bweek ?days?\b|\bmon/.test(part)) weekend ??= minutes;
    else daily ??= minutes;
  }
  return { daily, weekend, weekly, wrong: wrong && daily === null };
}

/** The days kept free, or null when nothing says which. */
function offDaysIn(text: string): readonly number[] | null {
  const EVERY = [0, 1, 2, 3, 4, 5, 6];
  const only = /\b(?:only|just|sirf|bas) (?:on |at |the )*(?:week ?ends?)\b|\bweek ?ends? (?:only|hi|par hi)\b/.test(text);
  const NOT = "(?:no(?: time| study)?|none|never|(?:can't|cannot|can not|won't|don't|do not|not|unable)(?: (?:have|study|studying|work|be|available|free|practi[sc]e|code|do|any|give|time|possible|able|to)){0,3})";
  if (only) return [1, 2, 3, 4, 5];
  // "Free on Saturday" is when there is time; "Saturday free" may be either, so the page asks.
  const FREE_ON = "\\b(?<!keep |keep it |keep me |not |never |be )free (?:only )?(?:on |at )?(?:the )?";
  if (new RegExp(`${FREE_ON}week ?ends?\\b`).test(text)) return [1, 2, 3, 4, 5];
  const OFF = "(?:off|chhutti|chutti|no study|rest|holiday|chhod|chhodkar|except|without|not on|leave out|skip|nahi|nahin)";
  const days = new RegExp(`\\b(?:${DAY})\\b`, "g");
  const named = [...text.matchAll(days)].map((m) => ({ day: dayOf(m[1] ?? m[2]!), at: m.index, end: m.index + m[0].length }));
  if (new RegExp(`\\b${NOT} (?:(?:on|at) )?(?:the )?week ?ends?\\b`).test(text) || /\bweek ?ends? (?:ko |pe |par |me )?nah(?:i|in)\b/.test(text)) return [0, 6];
  if (new RegExp(`\\b${NOT} (?:(?:on|at) )?(?:the )?week ?days?\\b`).test(text) && WEEKEND.test(text)) return [1, 2, 3, 4, 5];
  if (/\bweek ?ends? (?:are |is |ko )?(?:off|chhutti|chutti)\b|\b(?:no study|not) (?:on|at) (?:the )?week ?ends?\b|\bexcept (?:on |the )*week ?ends?\b/.test(text)) return [0, 6];
  const freeOn = new RegExp(`${FREE_ON}(?=(?:${DAY})\\b)`).test(text);
  const off = new Set<number>();
  for (const d of named) {
    const before = text.slice(Math.max(0, d.at - 34), d.at);
    const after = text.slice(d.end, d.end + 30);
    // "5 hours on Saturday, Sunday off": the day with hours is no day off.
    if (new RegExp(`(?:${HOUR}|${MINUTE}|\\d ?[hm]) (?:on |at |every )*$`).test(before)) continue;
    if (new RegExp(`^(?:s)?(?:(?: ?(?:and|&|aur|,|or) ?| )(?:${DAY}))*,? (?:is |are |ko |ke |as |par )?(?:\\w+ )?${OFF}\\b`).test(after) || new RegExp(`\\b(?:${OFF}|${NOT}) (?:on |for |every )*(?:(?:${DAY})(?: ?(?:and|&|aur|,|or) ?| ))*$`).test(before)) off.add(d.day);
  }
  if (off.size > 0 && off.size < 7) return [...off].sort();
  if (!freeOn && new RegExp(`\\b(?:${DAY})s? (?:ko |is |are )?free\\b`).test(text)) return null;
  // "Mon to Fri 1 hour and Sat 3 hours": a day of the weekend with hours of its own is a study day.
  const timed = new Set(text.split(/[,;]|\band\b|\baur\b|&/).flatMap((part) => (new RegExp(`${HOUR}|${MINUTE}|\\d ?[hm]\\b`).test(part) ? [...part.matchAll(days)].map((m) => dayOf(m[1] ?? m[2]!)) : [])));
  const weekdays = [0, 6].filter((d) => !timed.has(d));
  if (/\bmon(?:day)? ?(?:to|-|se) ?fri(?:day)?\b|\b(?:only|just|sirf) (?:on )?week ?days\b|\bweek ?days only\b/.test(text)) return weekdays;
  if (/\bmon(?:day)? ?(?:to|-|se) ?sat(?:urday)?\b/.test(text)) return [0];
  // Three or more named days, or "only on Tuesday and Thursday": those are the study days.
  const study = new Set(named.map((d) => d.day));
  // "3 hours on Saturday only", and nothing of the other days.
  if (study.size > 0 && study.size < 7 && new RegExp(`\\b(?:${DAY})s? (?:only|hi)(?: *$| ?[,.;])`).test(text) && !/\bweek ?days?\b|\bdaily\b|\broz\b/.test(text)) return EVERY.filter((d) => !study.has(d));
  if (study.size >= 3 || (study.size > 0 && freeOn) || (study.size > 0 && /\b(?:only|just|sirf) (?:on )?(?:sun|mon|tue|wed|thu|fri|sat)/.test(text))) return study.size === 7 ? [] : EVERY.filter((d) => !study.has(d));
  const mentionsEnd = WEEKEND.test(text);
  if (/\bweek ?days?\b/.test(text) && !mentionsEnd) return weekdays;
  if (/\bevery ?day\b|\bdaily\b|\broz(?:ana)?\b|\bhar (?:din|roz)\b|\b(?:7|seven|saat) days a week\b/.test(text) || (/\bweek ?days?\b/.test(text) && mentionsEnd)) return [];
  return null;
}

/** How many days a week, when only their number was said: the page asks which. */
export function daysAWeek(text: string): number | null {
  const m = new RegExp(`\\b${NUM} days? (?:a|per|every|each|in a) week\\b|\\bhafte (?:me|mein) ${NUM} din\\b`).exec(plain(text));
  const n = m === null ? null : numberOf(m[1] ?? m[2]!);
  return n !== null && Number.isInteger(n) && n >= 1 && n <= 7 ? n : null;
}

const LEVELS = [
  { said: /\bfrom (?:zero|scratch|the (?:start|beginning))\b|\bzero se\b|\b(?:absolute |complete |total )?beginner\b|\bnever coded\b|\bnew to (?:coding|programming|this)\b|\bno (?:coding|programming|prior) (?:experience|background|knowledge)\b|\bshuru(?:aat)? se\b|\bkuch nahi aata\b|\b(?:starting|start) (?:at|from) (?:0|zero|scratch)\b|\bfirst program\b/, level: /zero|new to|beginning|from the start|full|start/ },
  { said: /\brevis(?:e|ion|ing)\b|\brefresh(?:er)?\b|\bbrush(?:ing)? up\b|\bdohra/, level: /revis|refresh/ },
  { said: /\bpatterns?\b|\bintermediate\b|\bpractis(?:e|ing) (?:problems|questions)\b|\bpractice (?:problems|questions)\b|\bmedium\b|\bsolved \d+/, level: /pattern|practi|interview|middle/ },
  { said: /\bknow (?:a (?:programming )?language|some |the |basic |my )?(?:c\+\+|java|python|coding|basics?|programming)|\bbasics? (?:are |is )?(?:done|clear|aat[ei]|pata|strong|ok)\b|\bbasics? of\b|\b(?:c\+\+|java|python|coding) (?:basics|aat[ei] hai|pata hai)\b/, level: /basic|know|middle/ },
] as const;

const SUBJECT_WORDS: Readonly<Record<string, RegExp>> = {
  dsa: /\bdsa\b|\bdata structures?\b|\balgo(?:rithm)?s?\b|\bcoding (?:round|interview|questions|problems)\b/,
  sql: /\bsql\b|\bdatabases?\b|\bdbms\b/,
  cp: /\bcompetitive (?:programming|coding)\b|\b(?:coding |programming )?contests?\b|\bcp\b|\bicpc\b|\brating\b/,
};
const GOAL_WORDS: readonly (readonly [string, RegExp])[] = [
  ["contests", /\bcontests?\b|\brating\b|\bcompetitive\b|\bicpc\b/],
  ["switch", /\b(?:job|company) (?:change|switch)\b|\b(?:switch|chang)(?:e|ing)? (?:my |the )?(?:job|company)\b|\bnew job\b|\bnaukri badal/],
  ["campus", /\bcampus\b|\bplacements?\b|\bfreshers?\b/],
  ["zero", /\bfrom (?:zero|scratch)\b|\bzero se\b|\bnever coded\b|\b(?:absolute|complete|total) beginner\b|\bshuruaat se\b/],
];
const ANSWER_WORDS: readonly (readonly [string, string, RegExp])[] = [
  ["aim", "internship", /\bintern(?:ship)?s?\b/],
  ["aim", "contests", GOAL_WORDS[0]![1]],
  ["aim", "switch", GOAL_WORDS[1]![1]],
  ["aim", "first-job", /\bfirst job\b|\bpehli (?:job|naukri)\b|\bplacements?\b/],
  ["experience", "student", /\b(?:student|college|semester|final year|(?:1st|2nd|3rd|4th|first|second|third|fourth) year)\b/],
  ["companies", "campus", /\bcampus\b|\bservice (?:based )?compan/],
  ["companies", "startups", /\bstart ?-?ups?\b/],
  ["companies", "product", /\bproduct(?: ?-?based)? compan|\bfaang\b|\bmaang\b|\bbig tech\b/],
];
/** Company names that are also everyday words: only as they are written, and after "at", "in", "for" or "join". */
const EVERYDAY = new Set(["target", "visa", "block", "square", "apple", "meta", "oracle", "stripe", "slack", "zoom", "intuit", "discord", "box", "snap", "gap", "ola", "groww", "navi", "zeta", "media", "samsara"]);
const escaped = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Whether `words` holds `name` as a whole, whatever stands beside it. */
const names = (words: string, name: string): boolean => name.length >= 2 && new RegExp(`(?:^|[^\\p{L}\\p{N}])${escaped(name)}(?:$|[^\\p{L}\\p{N}])`, "u").test(words);

/** Where somebody works or worked is no company they aim at: "I work at Infosys", "from TCS to Google", "TCS me kaam karta hu". */
const HAS_BEEN_AT = /\b(?:(?:i )?work(?:s|ed|ing)?|interned|did|employed|(?:my|current) job|currently|joined|left|leaving|quit)(?: (?!to\b|want|wish|for\b|join|target|aim|interview|crack|prepar)[\w+-]+){0,4}? (?:at|in|with)(?: the)? $|\b(?:working|worked|i work) for $|\b(?:from|leave|left|quit|leaving) $/;
const WISHES = /\b(?:want|wish|hope|aim|dream|like|love|need|looking|target|prepar\w*|to) [^,.;]*$/;
const IS_AT = /^ (?:me|mein|mai) (?:abhi )?(?:hu|hoon|hun|kaam|job|naukri|working)\b(?![^,.;]*\b(?:chah\w*|karna|karni|milni|lagni|paana|pana)\b)|^ (?:employee|se (?:switch|nikal|resign)|chh?od)/;
function hasBeenAt(text: string, name: string): boolean {
  const found = [...text.matchAll(new RegExp(`(?<![\\p{L}\\p{N}])${escaped(name)}(?![\\p{L}\\p{N}])`, "gu"))];
  return found.length > 0 && found.every((m) => {
    const before = text.slice(Math.max(0, m.index - 80), m.index);
    const been = HAS_BEEN_AT.exec(before);
    return (been !== null && (/^(?:from|leave|leaving|left|quit)/.test(been[0]) || !WISHES.test(before.slice(0, been.index + 1)))) || IS_AT.test(text.slice(m.index + m[0].length));
  });
}

export function companiesIn(text: string, companies: PlanOptions["companies"]): readonly string[] {
  const said = text.normalize("NFKC").slice(0, 2_000);
  const all = plain(text);
  // "Not Google, only Amazon" names one.
  const small = wanted(all);
  return companies
    .filter((c) => {
      const name = c.name.trim();
      if (!names(small, name.toLowerCase()) || hasBeenAt(all, name.toLowerCase())) return false;
      if (EVERYDAY.has(name.toLowerCase())) return new RegExp(`\\b(?:at|in|for|join|joining|into|like|and|or|,) ${escaped(name)}(?:$|[^\\p{L}\\p{N}])`, "u").test(said);
      return true;
    })
    .slice(0, 10)
    .map((c) => c.slug);
}

/** Which of a subject's levels the words name; null when they name none, or the subject has no such level. */
function levelIn(text: string, subject: PlannerSetup["subjects"][number]): string | null {
  if (subject.levels.length === 1) return subject.levels[0]!.id;
  for (const l of LEVELS) {
    if (!l.said.test(text)) continue;
    const found = subject.levels.find((x) => l.level.test(x.id)) ?? subject.levels.find((x) => l.level.test(x.label.toLowerCase()));
    if (found !== undefined) return found.id;
  }
  return null;
}

/** Whether the words name a subject: its own name or id, or the words the built-in ones go by. */
const subjectSaid = (text: string, s: Pick<PlannerSubject, "id" | "name">): boolean => names(text, s.name.toLowerCase()) || names(text, s.id.replace(/-/g, " ")) || (Object.hasOwn(SUBJECT_WORDS, s.id) && SUBJECT_WORDS[s.id]!.test(text));

/**
 * The words without what they turn down: "I don't want SQL, only DSA" is "I , only DSA". "Not only" and "no experience"
 * turn nothing down. With `known`, what somebody does not know goes too (a language, the basics).
 */
export function wanted(text: string, known = false): string {
  return text
    .replace(/\b(?:don't|dont|do not|not) (?:want|like|need)\b.*?(?=,|;|\. |\bbut\b|\bonly\b|\bjust\b|$)/g, " ")
    .split(/(,|;|\. |\b(?:but|only|just|sirf|bas|and|aur|lekin|want|chahta|chahti)\b)/)
    .map((part, i) => {
      if (i % 2 === 1) return part;
      if (/\bnah(?:i|in)\b/.test(part) && (known || !/\bnah(?:i|in) (?:aa?t[aei]|pata|jaant)/.test(part)) && !/\bkuch nah/.test(part)) return " ";
      return part.replace(known ? /\b(?:not|don't|dont|do not|except|without|skip)\b(?! only\b)(?!$).*$/ : /\b(?:not|don't|dont|do not|except|without|skip)\b(?! (?:know|sure|only)\b)(?!$).*$/, " ");
    })
    .join("");
}

/** What the rules read in `input`. */
export function readByRules(input: string, options: PlanOptions): RulesReading {
  const perWeek = daysAWeek(input);
  // "hafte me 5 din" is how many days a week (`daysAWeek`), no date and no hours of a week.
  const text = plain(input).replace(new RegExp(`\\bhafte (?:me|mein) ${NUM} din\\b`, "g"), " ");
  const like = wanted(text);
  const known = wanted(text, true);
  const notes: PlanNote[] = [];

  const said = deadlineIn(text, options.today);
  const { deadline, note } = said === null ? { deadline: null, note: null } : "note" in said ? { deadline: null, note: said.note } : settleDate(said.day, options.today);
  if (note !== null) notes.push(note);

  // "Daily, 5 days a week": five days, and the page asks which.
  const said7 = offDaysIn(text);
  const offDays = said7?.length === 0 && perWeek !== null && perWeek < 7 ? null : said7;
  const time = minutesIn(text);
  // "10 hours a week" over the days said, else over seven, rounded to five minutes.
  const spread = time.weekly === null ? null : Math.round(time.weekly / (offDays === null ? (perWeek ?? 7) : 7 - offDays.length) / 5) * 5;
  let dailyMinutes = time.daily ?? (spread !== null && spread >= 15 && spread <= 720 ? spread : null);
  let weekendMinutes = time.weekend;
  // Only the weekend's time, for one who studies only then: it is the study day's.
  if (dailyMinutes === null && weekendMinutes !== null && offDays !== null && [1, 2, 3, 4, 5].every((d) => offDays.includes(d))) [dailyMinutes, weekendMinutes] = [weekendMinutes, null];
  if ((time.wrong || (spread !== null && dailyMinutes === null)) && dailyMinutes === null) notes.push("minutes_out_of_range");
  if (weekendMinutes === dailyMinutes) weekendMinutes = null;

  const goal = GOAL_WORDS.find(([id, words]) => words.test(like) && options.templates.some((t) => t.id === id))?.[0] ?? options.templates.find((t) => names(like, t.name.toLowerCase()))?.id ?? null;
  const answers: Record<string, string> = {};
  for (const [question, option, words] of ANSWER_WORDS) {
    if (answers[question] === undefined && words.test(like) && options.questions.some((q) => q.id === question && q.options.some((o) => o.id === option))) answers[question] = option;
  }

  const named = options.subjects.filter((s) => subjectSaid(like, s));
  // "I already know SQL, want DSA": what is known goes, when another is asked for.
  const toLearn = like.replace(/[^,;.]*?\b(?:already (?:know|did|done|learnt|learned|finished|completed)|(?:done|finished) with)\b.*?(?=,|;|\. |\bwant\b|\bneed\b|\band\b|\bbut\b|\bnow\b|$)|\bi know [\w+ ]{1,30} already\b|[^,;.]*\b(?:done|finished|completed|ho gay[ai])(?= *(?:,|;|\.|$))/g, " ");
  const left = named.filter((s) => subjectSaid(toLearn, s));
  let subjects = (left.length > 0 ? left : named).map((s) => ({ subject: s.id, level: levelIn(known, s) }));
  // Words of a level and no subject ("starting from zero"): the goal's subjects, or the one the site recommends first.
  if (subjects.length === 0 && LEVELS.some((l) => l.said.test(known))) {
    const of = options.templates.find((t) => t.id === goal)?.subjects.map((p) => p.subject) ?? options.subjects.filter((s) => s.recommended).slice(0, 1).map((s) => s.id);
    subjects = options.subjects.filter((s) => of.includes(s.id)).map((s) => ({ subject: s.id, level: levelIn(known, s) }));
  }

  const lang = (["cpp", "java", "python"] as const).filter((l) => options.codeLangs.includes(l) && { cpp: /\bc\+\+|\bcpp\b/, java: /\bjava\b/, python: /\bpython\b/ }[l].test(known));
  return {
    reading: { template: goal, deadline, dailyMinutes, weekendMinutes, offDays, subjects, codeLang: lang.length === 1 ? lang[0]! : null, companies: companiesIn(input, options.companies), answers },
    notes,
  };
}
