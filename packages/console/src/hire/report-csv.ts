import type { JobReport, RejectReason, Source } from "./hire-api.ts";

/** The page's own words, given by it: this file is fetched only when someone exports, and brings none along. */
export interface ReportWords {
  readonly source: (source: Source, tag: string | null) => string;
  readonly within: (title: string) => string;
  readonly declined: Readonly<Record<string, string>>;
  readonly stopped: Readonly<Record<RejectReason, string>>;
}

/** A cell of the file. One that begins like a formula is made plain words: a link's tag is whatever its visitor's address said. */
const cell = (v: string | number | null): string => {
  const words = typeof v === "string" && /^[=+\-@\t\r]/.test(v) ? `'${v}` : String(v ?? "");
  return /[",\r\n]/.test(words) ? `"${words.replace(/"/g, '""')}"` : words;
};

/** A job's report as a spreadsheet reads it: the counts of the page, and nobody's name. */
export function reportCsv(title: string, r: JobReport, words: ReportWords): string {
  const rows: readonly (readonly (string | number | null)[])[] = [
    ["Job", title],
    ["Applied", r.applied],
    ["Hired", r.hired],
    ["Days from applying to hired, median", r.medianDaysToHire],
    ["Days from applying to live, median", r.medianDaysToLive],
    ["Applications with a sign", r.signs.cases],
    ["Of them, decided", r.signs.decided],
    [],
    ["Round", "Reached", "Moved on", "Waiting", "Stopped here", "Days in it, median"],
    ...r.rounds.map((x) => [x.title, x.reached, x.passed, x.waiting, x.rejected, x.medianDays]),
    [],
    ["Came from", "Applied", ...(r.farRound === null ? [] : [`Reached ${words.within(r.farRound)}`]), "Offered", "Hired"],
    ...r.sources.map((s) => [words.source(s.source, s.tag), s.applied, ...(r.farRound === null ? [] : [s.far]), s.offered, s.hired]),
    [],
    ...(r.skills.length === 0 ? [] : [["Part of the test", "Average percent", "Asked for", "People"], ...r.skills.map((s) => [s.title, s.percent, s.need, s.people]), []]),
    ["Offers", ""],
    ["Made", r.offers.made],
    ["Waiting", r.offers.waiting],
    ["Accepted", r.offers.accepted],
    ["Declined", r.offers.declined],
    ["Not answered", r.offers.expired],
    ["Joined", r.joined],
    ["Did not join", r.didNotJoin],
    ...Object.entries(r.offers.declineReasons).map(([why, n]) => [`Declined for: ${words.declined[why] ?? why}`, n]),
    [],
    ["Why people were stopped", ""],
    ...Object.entries(r.rejectReasons).map(([why, n]) => [words.stopped[why as RejectReason], n]),
  ];
  // The mark at the front has Excel read the rupee sign and Indian names as they are.
  return `\uFEFF${rows.map((row) => row.map(cell).join(",")).join("\r\n")}\r\n`;
}

export function saveBlob(blob: Blob, name: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
