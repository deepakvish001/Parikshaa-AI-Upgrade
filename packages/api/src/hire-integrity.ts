import { LARGE_PASTE, questionAiRule, type AttemptId, type OrgId, type TimelineOp } from "@parikshaa/core";
import {
  NoDataKey,
  staffScope,
  type CheckState,
  type HireIntegrityStore,
  type HirePipelineStore,
  type HireStore,
  type IdentityStore,
  type Integrity,
  type IntegrityFacts,
  type IntegrityLevel,
  type IntegrityReason,
  type ProctorStore,
} from "@parikshaa/store";
import { HireRefused } from "./hire.js";
import { MAX_TEXT, MIN_REASON } from "./hire-pipeline.js";
import { MAX_EVENT_ROWS } from "./proctoring.js";
import type { ResultsService } from "./results.js";
import { Forbidden } from "./service.js";
import { can, type Actor, type Permission } from "./staff-auth.js";

/**
 * Whether an applicant is who they say, and did their own work (docs/HIRE-V2.md
 * §6, §10 S14, P2, P9, F15, F18–F20, B34–B36; H5a).
 *
 * Signs are gathered from the application, the test's record and the
 * interviews, each with what was seen. Only what is certain (the same photo,
 * the same phone under another name) or what a person said can make the level
 * `high`; a pattern or the AI's word is at most a reason to look (S14). A
 * person may confirm a sign, and gives the verdict. Nothing here turns
 * anyone down: `high` only asks whoever moves them on to say why.
 *
 * `clear` is said only when the checks that matter have run (P2); otherwise
 * it is `not_checked`, which is no fault of the candidate's.
 */

const DAY = 86_400_000;
/** Someone with the same phone or resume counts for this long (P9). */
const TWIN_DAYS = 180;
/** A finish this much faster than others', with marks this high, is worth a look. */
const FAST_SHARE = 0.3;
const FAST_MARKS = 80;
/** With fewer who finished the same test, there is no usual time to compare with. */
const FAST_OTHERS = 5;
const WEAK_SECTION = 30;
/** In an AI interview: out of view this long in all, and written this fast, are worth a look (P8). */
const AWAY_MS = 30_000;
const FASTEST_TYPING = 15;
const COST = { info: 0, warn: 10, high: 30 } as const;

/**
 * What a browser or camera event says once there are more of it than `over` (F20). A kind not here is not a sign. All of
 * them are patterns: at most `warn`, until a person says one is so (S14). Named as the store counts them: the phone's own
 * events end in `.phone`, and what the server saw for itself of a kind the page sends too ends in `.server`.
 */
export const EVENT_REASONS: Readonly<Partial<Record<string, { readonly code: string; readonly over: number; readonly says: (n: number) => string }>>> = {
  tab_hidden: { code: "left_tab", over: 5, says: (n) => `Left the test's tab ${n} times` },
  fullscreen_exit: { code: "left_full_screen", over: 3, says: (n) => `Left full screen ${n} times` },
  paste: { code: "pasted", over: 3, says: (n) => `Pasted ${n} times` },
  screen_share_off: { code: "stopped_sharing", over: 0, says: (n) => `Stopped sharing the screen${n > 1 ? ` ${n} times` : ""}` },
  second_screen: { code: "second_screen", over: 0, says: () => "A second screen was connected" },
  camera_off: { code: "camera_off", over: 0, says: (n) => `The camera went off${n > 1 ? ` ${n} times` : ""}` },
  voice: { code: "voice", over: 2, says: (n) => `Speech was heard ${n} times` },
  no_face: { code: "no_face", over: 2, says: (n) => `Nobody was in view ${n} times` },
  many_faces: { code: "many_faces", over: 0, says: (n) => `More than one face was in view${n > 1 ? ` ${n} times` : ""}` },
  virtual_camera: { code: "virtual_camera", over: 0, says: () => "The camera is one made by software" },
  devtools: { code: "devtools", over: 0, says: () => "The browser's developer tools were opened" },
  device_changed: { code: "device_changed", over: 0, says: () => "Went on with the test on another device" },
  third_eye_lost: { code: "phone_lost", over: 1, says: (n) => `The phone camera dropped ${n} times` },
  typing_burst: { code: "typing_burst", over: 0, says: () => "Code appeared faster than anyone types" },
  // The stricter levels' (M4; docs/learn/CONTEST.md §6.2).
  auto_submit: { code: "handed_in_by_rule", over: 0, says: () => "The test was handed in by itself, at the limit of leaving full screen" },
  paste_blocked: { code: "paste_refused", over: 2, says: (n) => `Tried ${n} times to paste something copied outside the test` },
  drop_blocked: { code: "drop_refused", over: 2, says: (n) => `Tried ${n} times to drag something into the test` },
  devtools_key: { code: "devtools_keys", over: 2, says: (n) => `Pressed the developer tools' keys ${n} times` },
  print_screen: { code: "print_screen", over: 1, says: (n) => `Pressed the screenshot key ${n} times` },
  face_turned: { code: "face_turned", over: 5, says: (n) => `Looked away from the screen for a while, ${n} times` },
  camera_blocked: { code: "camera_covered", over: 0, says: (n) => `The camera's picture went dark${n > 1 ? ` ${n} times` : ""}` },
  frozen_camera: { code: "frozen_camera", over: 0, says: () => "A camera sent the very same picture again and again" },
  "camera_off.server": { code: "photos_stopped", over: 0, says: (n) => `Photos from the camera stopped coming${n > 1 ? `, ${n} times` : ""}` },
  screen_missing: { code: "screen_missing", over: 0, says: (n) => `Pictures of the screen stopped coming${n > 1 ? `, ${n} times` : ""}` },
  "face_check_unavailable.server": { code: "face_check_silent", over: 1, says: (n) => `The page said nothing of the face check for minutes, ${n} times` },
  "offline.server": { code: "went_offline", over: 2, says: (n) => `Lost contact with the test ${n} times` },
  session_takeover: { code: "two_devices", over: 0, says: (n) => `Moved the test to another device or tab while it was open${n > 1 ? `, ${n} times` : ""}` },
  device_cloned: { code: "device_cloned", over: 0, says: () => "The test was used from two places by turns" },
  "camera_off.phone": { code: "phone_covered", over: 1, says: (n) => `The phone's camera stopped ${n} times` },
  "tab_hidden.phone": { code: "phone_used", over: 1, says: (n) => `The phone showed something else ${n} times` },
};
const BROWSER = new Set(["left_tab", "left_full_screen", "pasted", "stopped_sharing", "second_screen", "devtools", "device_changed", "handed_in_by_rule", "paste_refused", "drop_refused", "devtools_keys", "print_screen", "two_devices", "device_cloned"]);
/** An event's kind as {@link EVENT_REASONS} names it, by who saw it. */
const countedAs = (kind: string, source: string | undefined): string =>
  source === "phone" ? `${kind}.phone` : source === "server" && ["camera_off", "offline", "face_check_unavailable"].includes(kind) ? `${kind}.server` : kind;
/** What the phone camera says, where there is one. */
const PHONE = ["phone_lost", "phone_covered", "phone_used"];
/** What one watches the screen for: the rest of the browser's come from the page. */
const SCREEN = ["stopped_sharing", "second_screen", "screen_missing", "left_full_screen", "handed_in_by_rule", "print_screen"];
const CAMERA = ["camera_off", "no_face", "many_faces", "virtual_camera", "face_turned", "camera_covered", "frozen_camera", "photos_stopped", "face_check_silent"];

/** What the test's own ledger and typing add to the store's facts. */
export interface TestRecord {
  readonly identity: "not_taken" | "pending" | "verified" | "rejected";
  readonly watches: { readonly identity: boolean; readonly snapshots: boolean; readonly browser: boolean; /** Absent: no. */ readonly faces?: boolean; readonly phone?: boolean };
  readonly percent: number | null;
  readonly sections: readonly { readonly title: string; readonly percent: number | null }[];
  readonly viva: { readonly asked: number; readonly replied: number; readonly verdicts: Readonly<Record<string, number>> };
  /** Characters of each paste into the code editor as long as LARGE_PASTE or longer, but for questions that allow AI (M3). */
  readonly largePastes: readonly number[];
}

const median = (values: readonly number[]): number => {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = sorted.length >> 1;
  return sorted.length % 2 === 1 ? sorted[mid]! : (sorted[mid - 1]! + sorted[mid]!) / 2;
};
const people = (n: number) => (n === 1 ? "another applicant" : `${n} other applicants`);

export interface Assessment {
  readonly reasons: readonly IntegrityReason[];
  readonly coverage: Readonly<Record<string, CheckState>>;
}

/** Every sign in the records, and which checks ran. */
export function signsOf(facts: IntegrityFacts, record: TestRecord | null): Assessment {
  const reasons: IntegrityReason[] = [];
  const add = (code: string, severity: IntegrityReason["severity"], source: IntegrityReason["source"], detail: string) => reasons.push({ code, severity, source, detail });
  const has = (...codes: string[]) => reasons.some((r) => codes.includes(r.code));
  const coverage: Record<string, CheckState> = {};
  const check = (name: string, ran: boolean, ...codes: string[]) => (coverage[name] = !ran ? "not_run" : has(...codes) ? "flagged" : "passed");

  // The application itself.
  const phones = facts.twins.filter((t) => t.same === "phone").length;
  const resumes = facts.twins.filter((t) => t.same === "resume").length;
  if (phones > 0) add("same_phone", "high", "record", `The same phone number is on the application of ${people(phones)} here, under another address`);
  if (resumes > 0) add("same_resume", "high", "record", `The very same resume file came from ${people(resumes)} here, under another address`);
  check("duplicates", true, "same_phone", "same_resume");
  for (const s of facts.screening?.signs ?? []) add(s.code, "warn", "pattern", s.detail);
  check("resume", facts.screening !== null, "resume_injection", "keyword_stuffing");

  // The test.
  const t = facts.test;
  if (t !== null) {
    if (t.samePhoto > 0) add("same_photo", "high", "record", `An identity photo is byte for byte the same as in ${t.samePhoto === 1 ? "another person's test" : `${t.samePhoto} other people's tests`}`);
    if (t.sameDevice > 0) add("same_device", "warn", "pattern", `Took the test from the same network and browser as ${people(t.sameDevice)} of this job`);
    else if (t.sameNetwork > 0) add("same_network", "info", "pattern", `Took the test from the same network as ${people(t.sameNetwork)} of this job, as in a hostel or an office`);
    for (const [kind, n] of Object.entries(t.events)) {
      const rule = EVENT_REASONS[kind];
      if (rule !== undefined && n > rule.over) add(rule.code, "warn", "pattern", rule.says(n));
    }
    if (t.similar != null) add("similar_code", "warn", "pattern", `Code ${Math.round(t.similar.percent)}% alike with ${people(t.similar.people)}'s of this job`);
    if (t.faceCheck?.flagged === true) add("face_check", "warn", "ai", `The AI compared the photos: ${t.faceCheck.flags.slice(0, 3).join("; ")}`);
  }
  if (t !== null && record !== null) {
    if (record.identity === "rejected") add("identity_rejected", "high", "person", "A person looked at the identity photos and rejected them");
    if (record.watches.identity && record.identity === "not_taken") add("no_identity_photo", "warn", "record", "No identity photo was taken");
    if (record.watches.phone === true && t.events["third_eye_paired"] === undefined) add("no_phone_camera", "warn", "record", "The phone camera this test asks for was never linked");
    if (record.largePastes.length > 0) add("code_large_paste", "warn", "pattern", `Pasted ${Math.max(...record.largePastes).toLocaleString("en-IN")} characters into the code at once${record.largePastes.length > 1 ? `, and ${record.largePastes.length - 1} more long pastes` : ""}`);
    if (t.durationMs !== null && t.others.length >= FAST_OTHERS && record.percent !== null && record.percent >= FAST_MARKS && t.durationMs < FAST_SHARE * median(t.others)) {
      add("very_fast", "warn", "pattern", `Finished in ${Math.max(1, Math.round(t.durationMs / 60_000))} minutes with ${Math.round(record.percent)}%, where others took ${Math.round(median(t.others) / 60_000)}`);
    }
    const inconsistent = record.viva.verdicts["inconsistent"] ?? 0;
    const shallow = record.viva.verdicts["shallow"] ?? 0;
    if (inconsistent > 0) add("viva_inconsistent", "warn", "ai", `The AI found ${inconsistent === 1 ? "an answer" : `${inconsistent} answers`} about their own work that does not fit it`);
    if (shallow > 0) add("viva_shallow", "warn", "ai", `The AI found ${shallow === 1 ? "an answer" : `${shallow} answers`} about their own work thin`);
    if (record.viva.asked > record.viva.replied) add("viva_unanswered", "warn", "record", `${record.viva.asked - record.viva.replied} of ${record.viva.asked} questions about their own work not answered`);
    for (const skill of facts.screening?.skills ?? []) {
      if (!skill.must || skill.level !== "strong") continue;
      const section = record.sections.find((s) => s.percent !== null && s.percent < WEAK_SECTION && s.title.toLowerCase().split(/[^a-z0-9+#.]+/).includes(skill.skill.toLowerCase()));
      if (section !== undefined) add("claim_not_shown", "warn", "pattern", `The resume says ${skill.skill} is strong; the test's ${section.title} part came to ${Math.round(section.percent!)}%`);
    }
  }
  const sat = t !== null && record !== null;
  check("identity", sat && record.identity !== "not_taken", "identity_rejected");
  check("same_photo", sat && record.identity !== "not_taken", "same_photo");
  check("face", t?.faceCheck != null, "face_check");
  check("browser", sat && record.watches.browser, ...BROWSER);
  // Only for a test that asks for them: another test's list of checks is as it was.
  if (sat && record.watches.faces === true) check("camera", true, ...CAMERA);
  if (sat && record.watches.phone === true) check("phone", t.events["third_eye_paired"] !== undefined, ...PHONE);
  check("network", sat, "same_device");
  check("typing", sat, "code_large_paste", "typing_burst", "very_fast");
  check("similar_code", t?.similar !== undefined, "similar_code");
  check("viva", sat && record.viva.asked > 0, "viva_inconsistent", "viva_shallow", "viva_unanswered");

  // The interviews.
  for (const concern of facts.aiConcerns.slice(0, 3)) add("ai_interview_concern", "warn", "ai", concern);
  const room = facts.room;
  if (room !== null) {
    if (room.pastedChars >= LARGE_PASTE) add("ai_paste", "warn", "pattern", `Pasted ${room.pastedChars.toLocaleString("en-IN")} characters into answers of the AI interview`);
    if (room.awayMs >= AWAY_MS) add("ai_away", "warn", "pattern", `Away from the AI interview's page for ${Math.round(room.awayMs / 1000)} seconds in all`);
    if (room.fastest > FASTEST_TYPING) add("ai_fast", "warn", "pattern", `An answer in the AI interview was written at ${Math.round(room.fastest)} characters a second, faster than people type`);
  }
  check("ai_room", room !== null, "ai_paste", "ai_away", "ai_fast");
  check("ai_interview", facts.results.some((r) => r.kind === "ai_interview" && r.status === "done"), "ai_interview_concern");
  const seen = facts.results.map((r) => r.detail["samePerson"]).filter((v) => typeof v === "string");
  if (seen.includes("no")) add("not_same_person", "high", "person", "An interviewer said this is not the person who sat the test");
  else if (seen.includes("unsure")) add("not_sure_same_person", "warn", "person", "An interviewer was not sure this is the person who sat the test");
  check("met", seen.length > 0, "not_same_person", "not_sure_same_person");

  return { reasons, coverage };
}

/** The level and the score from the signs and the checks. A sign a person confirmed counts as `high` (F18). */
export function levelOf(reasons: readonly IntegrityReason[], coverage: Readonly<Record<string, CheckState>>, identity: TestRecord["identity"] | null, watched: boolean): { readonly level: IntegrityLevel; readonly score: number | null } {
  const weight = (r: IntegrityReason) => (r.confirmedBy === undefined ? r.severity : "high");
  // Someone the interviewer knew from the test's photos, or whose photos a person or the AI has compared.
  const known = coverage["met"] === "passed" || identity === "verified" || coverage["face"] === "passed";
  const checked = watched && known;
  const score = Math.max(0, 100 - reasons.reduce((sum, r) => sum + COST[weight(r)], 0));
  if (reasons.some((r) => weight(r) === "high")) return { level: "high", score };
  if (reasons.some((r) => weight(r) === "warn")) return { level: "review", score };
  return checked ? { level: "clear", score } : { level: "not_checked", score: null };
}

/** What identifies a sign from one reading to the next: two concerns of one interview are two signs. */
const same = (a: IntegrityReason, b: IntegrityReason) => a.code === b.code && (a.code !== "ai_interview_concern" || a.detail === b.detail);

export interface HireIntegrityOptions {
  readonly store: HireIntegrityStore;
  readonly jobs: HireStore;
  readonly pipeline: Pick<HirePipelineStore, "jobOf">;
  readonly results: Pick<ResultsService, "attemptFacts">;
  readonly proctor: Pick<ProctorStore, "timeline" | "media" | "events">;
  readonly identity: IdentityStore;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>;
  /** A reading that failed, for the operator: its kind only, never its message, which can quote a row. */
  readonly warn?: (message: string) => void;
  readonly now?: () => number;
}

/** Most of an attempt's photos and moments that one reading gives. */
const MAX_PHOTOS = 3_000;
const MAX_MOMENTS = 500;

export type SeenBy = "camera" | "screen" | "phone" | "page";
/** The test as it was seen, on one line of time (docs/hire/mock-v1 `c-case`): photos by their ids, and when what lies behind the signs happened. */
export interface TestTimeline {
  readonly attemptId: string;
  readonly startedAt: string;
  readonly endedAt: string;
  readonly photos: Readonly<Record<Exclude<SeenBy, "page">, readonly { readonly id: string; readonly at: string }[]>>;
  /** Only of kinds that made a sign, by its code: the rest is in the test's own record. */
  readonly moments: readonly { readonly at: string; readonly code: string; readonly seenBy: SeenBy; readonly seconds: number | null }[];
  /** Moments left out, past the most one reading gives. */
  readonly more: number;
}

export interface IntegrityView extends Omit<Integrity, "reasons"> {
  readonly reasons: readonly (IntegrityReason & { readonly counts: boolean })[];
}

export class HireIntegrity {
  readonly #o: HireIntegrityOptions;
  readonly #now: () => number;

  constructor(o: HireIntegrityOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  /** Refuses whoever may not see this application, or do this with it. */
  async allowed(actor: Actor, applicationId: string, permission: Permission): Promise<void> {
    if (!can(actor, permission)) throw new Forbidden(permission);
    const jobId = await this.#o.pipeline.jobOf(actor.orgId, applicationId);
    const job = jobId === null ? null : await this.#o.jobs.job(actor.orgId, jobId);
    if (job === null || (actor.kind === "user" && actor.role === "hiring_manager" && !job.managers.includes(actor.id))) throw new HireRefused("not_found", "There is no such application");
  }

  async #record(orgId: OrgId, attemptId: AttemptId): Promise<TestRecord | null> {
    const facts = await this.#o.results.attemptFacts(orgId, attemptId);
    if (facts === null) return null;
    // Where AI is allowed, an answer pasted in is what the question said they may do.
    const allowed = new Set(facts.questions.filter((q) => questionAiRule(q, facts.round?.aiRule) === "allowed").map((q) => q.id as string));
    let largePastes: number[] = [];
    try {
      const batches = await this.#o.proctor.timeline(staffScope(orgId), attemptId);
      largePastes = batches.filter((b) => !allowed.has(b.questionId)).flatMap(({ batch }) => (JSON.parse(batch) as TimelineOp[]).filter((o) => o.paste === true && o.ins.length >= LARGE_PASTE).map((o) => o.ins.length));
    } catch (error) {
      // Erased since: there is no typing left to read.
      if (!(error instanceof NoDataKey)) throw error;
    }
    const { result } = facts;
    return {
      identity: facts.identity,
      watches: { ...facts.watches, faces: facts.policy?.faceCheck === true, phone: (facts.policy?.thirdEye ?? null) !== null },
      percent: result.percent,
      sections: result.sections.map((s) => ({ title: s.title, percent: s.percent })),
      viva: { asked: result.probes.asked, replied: result.probes.replied, verdicts: { ...result.probes.verdicts } },
      largePastes,
    };
  }

  /**
   * Read the records again, and keep what they say. What a person confirmed
   * stays confirmed; their verdict stays too, unless something certain has
   * come up that they had not seen. Whoever turns out to share a phone or a
   * resume with this applicant is read again too: it is a sign on both.
   */
  async refresh(orgId: OrgId, applicationId: string, spread = true): Promise<Integrity | null> {
    const now = this.#now();
    const facts = await this.#o.store.facts(orgId, applicationId, new Date(now - TWIN_DAYS * DAY));
    if (facts === null) return null;
    const record = facts.test === null ? null : await this.#record(orgId, facts.test.attemptId as AttemptId);
    const { reasons: found, coverage } = signsOf(facts, record);
    const watched = record !== null && record.watches.identity && record.watches.snapshots && record.watches.browser && facts.test!.snapshots > 0;
    if (spread) for (const id of new Set(facts.twins.map((t) => t.applicationId))) await this.refresh(orgId, id, false);
    return this.#o.store.change(orgId, applicationId, new Date(now), (before) => {
      const reasons = found.map((r) => {
        const was = before?.reasons.find((b) => same(b, r) && b.confirmedBy !== undefined);
        return was === undefined ? r : { ...r, confirmedBy: was.confirmedBy, confirmedAt: was.confirmedAt, note: was.note };
      });
      const unseen = reasons.some((r) => r.severity === "high" && before?.reasons.some((b) => same(b, r)) !== true);
      const verdict = before?.verdict == null || unseen ? { verdict: null, reviewedBy: null, reviewedAt: null, note: null } : { verdict: before.verdict, reviewedBy: before.reviewedBy, reviewedAt: before.reviewedAt, note: before.note };
      return { reasons, coverage, ...levelOf(reasons, coverage, record?.identity ?? null, watched), ...verdict };
    });
  }

  /**
   * Something about an application changed: read its records again. A failure
   * stops nothing that called it, a test handed in or an application made;
   * it is said to the operator, and "Refresh" reads them again.
   */
  readonly heard = async (orgId: OrgId, applicationId: string): Promise<void> => {
    try {
      await this.refresh(orgId, applicationId);
    } catch (error) {
      this.#o.warn?.(`hire integrity: application ${applicationId} of ${orgId} could not be read (${error instanceof Error ? error.name : typeof error})`);
    }
  };

  // --- the company ---------------------------------------------------------------------------------

  async #view(actor: Actor, i: Integrity | null): Promise<IntegrityView | null> {
    if (i === null) return null;
    const names = new Map((await this.#o.identity.listUsers(actor.orgId)).map((u) => [u.id, u.name]));
    const who = (id: string) => names.get(id) ?? "A former member of staff";
    return {
      ...i,
      reviewedBy: i.reviewedBy === null ? null : who(i.reviewedBy),
      reasons: i.reasons.map((r) => ({ ...r, ...(r.confirmedBy === undefined ? {} : { confirmedBy: who(r.confirmedBy) }), counts: r.confirmedBy !== undefined || r.severity !== "info" })),
    };
  }

  /** The signs, the checks and the verdict, for those who decide on the application. */
  async read(actor: Actor, applicationId: string, again: boolean): Promise<IntegrityView> {
    await this.allowed(actor, applicationId, "hire:decide");
    const kept = again ? null : await this.#o.store.get(actor.orgId, applicationId);
    const view = await this.#view(actor, kept ?? (await this.refresh(actor.orgId, applicationId)));
    if (view === null) throw new HireRefused("not_found", "There is no such application");
    return view;
  }

  /**
   * When what the signs speak of was seen, beside the photos of that moment. Null if they have handed in no test, or its
   * record is gone. The photos themselves are opened one by one, as the attempt's are.
   */
  async timeline(actor: Actor, applicationId: string): Promise<TestTimeline | null> {
    await this.allowed(actor, applicationId, "hire:decide");
    if (!can(actor, "attempt:review")) throw new Forbidden("attempt:review");
    const handed = await this.#o.store.handedIn(actor.orgId, applicationId);
    if (handed === null) return null;
    const attemptId = handed.attemptId as AttemptId;
    const scope = staffScope(actor.orgId);
    const [facts, media, events, kept] = await Promise.all([
      this.#o.results.attemptFacts(actor.orgId, attemptId),
      this.#o.proctor.media(scope, attemptId, undefined, MAX_PHOTOS),
      this.#o.proctor.events(scope, attemptId, MAX_EVENT_ROWS * 2),
      this.#o.store.get(actor.orgId, applicationId),
    ]);
    if (facts === null || facts.result.submittedAt === null) return null;
    const signs = new Set((kept?.reasons ?? []).map((r) => r.code));
    const moments = events.flatMap((e) => {
      // As the store counts them (facts): the phone's and the server's own are apart, and an exit the page caused is none.
      if (e.kind === "fullscreen_exit" && String(e.detail?.["expected"] ?? "") === "true") return [];
      const code = EVENT_REASONS[countedAs(e.kind, e.source)]?.code;
      if (code === undefined || !signs.has(code)) return [];
      const ms = e.detail?.["awayMs"] ?? e.detail?.["gapMs"];
      const seenBy: SeenBy = CAMERA.includes(code) ? "camera" : PHONE.includes(code) ? "phone" : SCREEN.includes(code) ? "screen" : "page";
      return [{ at: e.at, code, seenBy, seconds: typeof ms === "number" && ms >= 1000 ? Math.round(ms / 1000) : null }];
    });
    const photos = (...kinds: string[]) => media.filter((m) => kinds.includes(m.kind)).map((m) => ({ id: m.id, at: m.takenAt })).reverse();
    return {
      attemptId,
      startedAt: new Date(facts.result.startedAt).toISOString(),
      endedAt: new Date(facts.result.submittedAt).toISOString(),
      photos: { camera: photos("snapshot"), screen: photos("screen"), phone: photos("phone", "room") },
      moments: moments.slice(0, MAX_MOMENTS),
      more: Math.max(0, moments.length - MAX_MOMENTS),
    };
  }

  static #note(value: string): string {
    const note = value.trim();
    if (note.length < MIN_REASON) throw new HireRefused("invalid", `Say what you saw, in at least ${MIN_REASON} characters`, ["note"]);
    if (note.length > MAX_TEXT) throw new HireRefused("invalid", `Keep it under ${MAX_TEXT} characters`, ["note"]);
    return note;
  }

  /** A person's verdict (§6), kept for the company and in the timeline. It turns nobody down. */
  async review(actor: Actor, applicationId: string, verdict: "genuine" | "not_genuine", note: string): Promise<IntegrityView> {
    await this.allowed(actor, applicationId, "hire:decide");
    const text = HireIntegrity.#note(note);
    if ((await this.#o.store.get(actor.orgId, applicationId)) === null) await this.refresh(actor.orgId, applicationId);
    const now = new Date(this.#now());
    const after = await this.#o.store.change(actor.orgId, applicationId, now, (before) =>
      before === null ? null : { ...before, verdict, reviewedBy: actor.id, reviewedAt: now.toISOString(), note: text, event: { by: actor.id } },
    );
    if (after === null) throw new HireRefused("not_found", "There is no such application");
    await this.#o.recordAudit(actor, "hire.integrity_reviewed", applicationId, { verdict });
    return (await this.#view(actor, after))!;
  }

  /** Someone looked at a sign and says it is so (F18): from then on it counts as `high`. */
  async confirm(actor: Actor, applicationId: string, code: string, note: string): Promise<IntegrityView> {
    await this.allowed(actor, applicationId, "hire:decide");
    const text = HireIntegrity.#note(note);
    const now = new Date(this.#now());
    let found = false;
    const after = await this.#o.store.change(actor.orgId, applicationId, now, (before) => {
      found = before?.reasons.some((r) => r.code === code) === true;
      if (before === null || !found) return null;
      const reasons = before.reasons.map((r) => (r.code === code && r.confirmedBy === undefined ? { ...r, confirmedBy: actor.id, confirmedAt: now.toISOString(), note: text } : r));
      // A confirmed sign is `high` whatever else there is.
      const score = Math.max(0, 100 - reasons.reduce((sum, r) => sum + COST[r.confirmedBy === undefined ? r.severity : "high"], 0));
      return { ...before, reasons, level: "high", score };
    });
    if (after === null || !found) throw new HireRefused("not_found", "There is no such sign on this application", ["no_such_sign"]);
    await this.#o.recordAudit(actor, "hire.reason_confirmed", applicationId, { code });
    return (await this.#view(actor, after))!;
  }
}
