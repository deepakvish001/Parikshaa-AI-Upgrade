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
    .replace(/[\u0000-\u001f\u007f]+/g, " , ")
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

type Said = { readonly day: string } | { readonly note: PlanNote } | null;

/** The date said, as a day; or why the one said is no date. */
function deadlineIn(text: string, today: string): Said {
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
  const spans = new RegExp(`(\\b(?:last|past|since|previous|pichle|every|har|for the last) )?\\b${NUM} ?-?(days?|din|weeks?|hafte|hafta|hafton|months?|mahine|mahina|mahino|years?|saal)\\b(.{0,24})`, "g");
  for (const m of text.matchAll(spans)) {
    const [, before, amount, unit, after] = m as unknown as [string, string | undefined, string, string, string];
    if (before !== undefined || /^'? ?(?:of )?(?:work )?(?:ka |ki )?(?:experience|exp\b|old\b|ago\b|pehle se\b|purana)/.test(after)) continue;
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
  const month = new RegExp(`\\b(by|before|till|until|in|end of|for) (?:the )?(?:end of |next )?${MONTH}\\b(?: (20\\d{2})\\b)?`).exec(text) ?? null;
  const hindi = month === null ? new RegExp(`\\b()${MONTH}(?: (20\\d{2}))? (?:tak|me|mein|se pehle)\\b`).exec(text) : null;
  const alone = month ?? hindi;
  if (alone !== null) {
    const at = monthOf(alone[2]!);
    const first = /^(?:by|before|till|until)$/.test(alone[1]!) && !alone[0].includes("end of");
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

const HOUR = "(?:hours?|hrs?|hr|h|ghante|ghanta|ghanton)";
const MINUTE = "(?:minutes?|mins?|min|m|minat)";
const WEEKEND = /\bweek ?ends?\b|\bsat(?:urday)?s?(?: ?(?:and|&|aur|-|\/) ?sun(?:day)?s?)\b|\bshani ?-?ravi/;

/** Minutes on a study day, and at the weekend when they differ. */
function minutesIn(text: string): { readonly daily: number | null; readonly weekend: number | null; readonly weekly: number | null; readonly wrong: boolean } {
  let daily: number | null = null;
  let weekend: number | null = null;
  let weekly: number | null = null;
  let wrong = false;
  const one = text
    // "2 to 3 hours" is the smaller one: a plan that asks for less than there is time for holds.
    .replace(new RegExp(`${NUM} ?(?:-|to|se) ?${NUM} ?(?=${HOUR}\\b|${MINUTE}\\b)`, "g"), "$1 ")
    .replace(new RegExp(`\\b${NUM} and (?:a )?half ${HOUR}\\b`, "g"), (_, n: string) => `${numberOf(n) + 0.5} hours`)
    .replace(/\bhalf an? hour\b/g, "30 minutes")
    .replace(new RegExp(`\\b${NUM} ?${HOUR},?(?: and| aur)? ${NUM} ?${MINUTE}\\b`, "g"), (_, h: string, m: string) => `${numberOf(h) * 60 + numberOf(m)} minutes`)
    .replace(/\b(\d{1,2})h ?(\d{1,2})m?\b/g, (_, h: string, m: string) => `${Number(h) * 60 + Number(m)} minutes`);
  for (const part of one.split(/[,;\n]|\. |\band\b|\baur\b|\bbut\b|\blekin\b|&/)) {
    const m = new RegExp(`\\b${NUM} ?-?(?:(${HOUR})|(${MINUTE}))\\b`).exec(part);
    if (m === null) continue;
    const minutes = Math.round(numberOf(m[1]!) * (m[2] === undefined ? 1 : 60));
    if (/\b(?:interview|exam|test|round|paper|contest|sleep|college|job|office|class(?:es)?)\b/.test(part) && !/\b(?:study|day|daily|roz|padh)/.test(part)) continue;
    const perWeek = new RegExp(`${HOUR} ?(?:a|per|every|each|in a|\\/) ?week\\b(?! ?(?:day|end))|\\bweekly\\b|\\bhafte me`).test(part);
    if (perWeek) {
      weekly ??= minutes;
      continue;
    }
    const ok = minutes >= 15 && minutes <= 720;
    if (!ok) wrong = true;
    else if (WEEKEND.test(part) && !/\bweek ?days?\b/.test(part)) weekend ??= minutes;
    else daily ??= minutes;
  }
  return { daily, weekend, weekly, wrong: wrong && daily === null };
}

/** The days kept free, or null when nothing says which. */
function offDaysIn(text: string): readonly number[] | null {
  const EVERY = [0, 1, 2, 3, 4, 5, 6];
  const only = /\b(?:only|just|sirf|bas) (?:on |at |the )*(?:week ?ends?)\b|\bweek ?ends? (?:only|hi|par hi)\b/.test(text);
  if (only) return [1, 2, 3, 4, 5];
  const OFF = "(?:off|free|chhutti|chutti|no study|rest|holiday|chhod|chhodkar|except|without|not on|leave out|skip)";
  const days = new RegExp(`\\b(?:${DAY})\\b`, "g");
  const named = [...text.matchAll(days)].map((m) => ({ day: dayOf(m[1] ?? m[2]!), at: m.index, end: m.index + m[0].length }));
  if (/\bweek ?ends? (?:are |is |ko )?(?:off|free|chhutti|chutti)\b|\b(?:no study|not) (?:on|at) (?:the )?week ?ends?\b|\bexcept (?:on |the )*week ?ends?\b|\bfree week ?ends?\b/.test(text)) return [0, 6];
  const off = new Set<number>();
  for (const d of named) {
    const before = text.slice(Math.max(0, d.at - 34), d.at);
    const after = text.slice(d.end, d.end + 30);
    if (new RegExp(`^(?:s)?(?:(?: ?(?:and|&|aur|,|or) ?| )(?:${DAY}))*,? (?:is |are |ko |ke |as |par )?(?:\\w+ )?${OFF}\\b`).test(after) || new RegExp(`\\b${OFF} (?:on |for |every )*(?:(?:${DAY})(?: ?(?:and|&|aur|,|or) ?| ))*$`).test(before)) off.add(d.day);
  }
  if (off.size > 0 && off.size < 7) return [...off].sort();
  if (/\bmon(?:day)? ?(?:to|-|se) ?fri(?:day)?\b|\b(?:only|just|sirf) (?:on )?week ?days\b|\bweek ?days only\b/.test(text)) return [0, 6];
  if (/\bmon(?:day)? ?(?:to|-|se) ?sat(?:urday)?\b/.test(text)) return [0];
  // Three or more named days, or "only on Tuesday and Thursday": those are the study days.
  const study = new Set(named.map((d) => d.day));
  if (study.size >= 3 || (study.size > 0 && /\b(?:only|just|sirf) (?:on )?(?:sun|mon|tue|wed|thu|fri|sat)/.test(text))) return study.size === 7 ? [] : EVERY.filter((d) => !study.has(d));
  const mentionsEnd = WEEKEND.test(text);
  if (/\bweek ?days?\b/.test(text) && !mentionsEnd) return [0, 6];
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

export function companiesIn(text: string, companies: PlanOptions["companies"]): readonly string[] {
  const said = text.normalize("NFKC").slice(0, 2_000);
  const small = plain(text);
  return companies
    .filter((c) => {
      const name = c.name.trim();
      if (EVERYDAY.has(name.toLowerCase())) return new RegExp(`\\b(?:at|in|for|join|joining|into|like|and|or|,) ${escaped(name)}(?:$|[^\\p{L}\\p{N}])`, "u").test(said);
      return names(small, name.toLowerCase());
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

/** What the rules read in `input`. */
export function readByRules(input: string, options: PlanOptions): RulesReading {
  const text = plain(input);
  const notes: PlanNote[] = [];

  const said = deadlineIn(text, options.today);
  const { deadline, note } = said === null ? { deadline: null, note: null } : "note" in said ? { deadline: null, note: said.note } : settleDate(said.day, options.today);
  if (note !== null) notes.push(note);

  const offDays = offDaysIn(text);
  const time = minutesIn(text);
  // "10 hours a week" over the days said, else over seven, rounded to five minutes.
  const spread = time.weekly === null ? null : Math.round(time.weekly / (offDays === null ? (daysAWeek(input) ?? 7) : 7 - offDays.length) / 5) * 5;
  let dailyMinutes = time.daily ?? (spread !== null && spread >= 15 && spread <= 720 ? spread : null);
  let weekendMinutes = time.weekend;
  // Only the weekend's time, for one who studies only then: it is the study day's.
  if (dailyMinutes === null && weekendMinutes !== null && offDays?.length === 5) [dailyMinutes, weekendMinutes] = [weekendMinutes, null];
  if ((time.wrong || (spread !== null && dailyMinutes === null)) && dailyMinutes === null) notes.push("minutes_out_of_range");
  if (weekendMinutes === dailyMinutes) weekendMinutes = null;

  const goal = GOAL_WORDS.find(([id, words]) => words.test(text) && options.templates.some((t) => t.id === id))?.[0] ?? options.templates.find((t) => names(text, t.name.toLowerCase()))?.id ?? null;
  const answers: Record<string, string> = {};
  for (const [question, option, words] of ANSWER_WORDS) {
    if (answers[question] === undefined && words.test(text) && options.questions.some((q) => q.id === question && q.options.some((o) => o.id === option))) answers[question] = option;
  }

  let subjects = options.subjects.filter((s) => subjectSaid(text, s)).map((s) => ({ subject: s.id, level: levelIn(text, s) }));
  // Words of a level and no subject ("starting from zero"): the goal's subjects, or the one the site recommends first.
  if (subjects.length === 0 && LEVELS.some((l) => l.said.test(text))) {
    const of = options.templates.find((t) => t.id === goal)?.subjects.map((p) => p.subject) ?? options.subjects.filter((s) => s.recommended).slice(0, 1).map((s) => s.id);
    subjects = options.subjects.filter((s) => of.includes(s.id)).map((s) => ({ subject: s.id, level: levelIn(text, s) }));
  }

  const lang = (["cpp", "java", "python"] as const).filter((l) => options.codeLangs.includes(l) && { cpp: /\bc\+\+|\bcpp\b/, java: /\bjava\b/, python: /\bpython\b/ }[l].test(text));
  return {
    reading: { template: goal, deadline, dailyMinutes, weekendMinutes, offDays, subjects, codeLang: lang.length === 1 ? lang[0]! : null, companies: companiesIn(input, options.companies), answers },
    notes,
  };
}
