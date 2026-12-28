import { DEFAULT_VIDEO_HOSTS, problemExtrasProblems, readProblemExtras, type ProblemExtras } from "@parikshaa/core";
import type { ContentType } from "@parikshaa/store";
import type { DsaItem, SqlItem, WebItem } from "./content/types.js";

/**
 * A DSA or SQL problem's extras (migration 0100, TP1 lane L4a; @parikshaa/core problem-extras.ts): what publishing
 * projects onto the live row beside the statement (content-publish.ts), and the gate rules of content format v1.2
 * (content-rules.ts), from one reading of the item, so what passes the gates is what is published, whole.
 */

/** A DSA approach's name as Learn shows it: the format's three, in words. */
const APPROACH_NAMES: Readonly<Record<string, string>> = { brute: "Brute force", better: "Better", optimal: "Optimal" };

/**
 * The extras as core reads them, from an item in the language it is given in (a localized item gives its
 * translation's text): every hint rung, a DSA problem's approaches (an SQL problem's have no time and space, and its
 * editorial carries them), related slugs, topics, patterns, the companies it claims, and (v1.2) its `check` as the
 * predict question, doubts, follow-ups, facts and video.
 */
function extrasInput(item: DsaItem | SqlItem | WebItem): Record<string, unknown> {
  const check = item.check;
  return {
    hints: item.hints,
    approaches: "input_format" in item ? item.approaches.map((a) => ({ name: APPROACH_NAMES[a.name] ?? a.name, time: a.time, space: a.space, summary: a.summary })) : [],
    related: item.related ?? [],
    topics: item.tags.topics,
    patterns: item.tags.patterns ?? [],
    companies: (item.tags.companies ?? []).map((c) => ({ name: c.name, source: c.source })),
    predict: check === undefined ? null : { input: check.stem, options: check.options, answer: check.correct, why: check.explanation },
    doubts: item.doubts ?? [],
    followUps: (item.follow_ups ?? []).map((f) => ({ q: f.q, a: f.a ?? null })),
    facts: item.facts ?? [],
    video: item.video_url === undefined ? null : { url: item.video_url },
  };
}

/** A DSA or SQL problem's extras as its live row keeps them: what core would not take is left out (the gates refuse it first). */
export function extrasOf(item: DsaItem | SqlItem | WebItem): ProblemExtras {
  return readProblemExtras(extrasInput(item));
}

/** A video link's host, lower case; null for a link that is not https. */
export function videoHost(url: string): string | null {
  try {
    const u = new URL(url);
    return u.protocol === "https:" ? u.hostname.toLowerCase() : null;
  } catch {
    return null;
  }
}

/**
 * Gate 2's v1.2 rules for a DSA or SQL item's extras: what core refuses of them (each text's length, four different
 * options and an answer 0-3 for the predict question, its `why`, an https video), each an error; a video whose host
 * Learn does not play inside the page by default, a warning (it opens as a link).
 */
export function extrasRules(type: ContentType, item: unknown, r: { readonly errors: string[]; readonly warnings: string[] }): void {
  if (type !== "dsa-problem" && type !== "sql-problem" && type !== "web-problem") return;
  const problem = item as DsaItem | SqlItem | WebItem;
  for (const message of problemExtrasProblems(extrasInput(problem))) r.errors.push(`extras: ${message}`);
  const check = problem.check;
  if (check !== undefined) {
    if (check.options.length !== 4) r.errors.push(`check: ${check.options.length} options; a predict question has exactly 4`);
    if (!Number.isInteger(check.correct) || check.correct < 0 || check.correct >= check.options.length) r.errors.push("check: correct is past the last option");
    if (check.explanation.trim() === "") r.errors.push("check: the explanation (why) is empty");
  }
  if (problem.video_url !== undefined) {
    const host = videoHost(problem.video_url);
    if (host === null) r.errors.push("video_url: an https link");
    else if (!DEFAULT_VIDEO_HOSTS.includes(host)) r.warnings.push(`video_url: ${host} is not one Learn plays inside the page (${DEFAULT_VIDEO_HOSTS.join(", ")}): it opens as a link`);
  }
}
