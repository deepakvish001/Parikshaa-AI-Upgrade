import { createHash, createHmac } from "node:crypto";
import type Anthropic from "@anthropic-ai/sdk";
import { zodOutputFormat } from "@anthropic-ai/sdk/helpers/zod";
import { examId as toExamId, type AttemptId, type OrgId, type ProctoringPolicy } from "@parikshaa/core";
import { staffScope, type ProctorStore, type ProxyStore } from "@parikshaa/store";
import { z } from "zod";
import { ContestError } from "./contest-errors.js";
import type { ProctorService } from "./proctoring.js";
import type { ResultsService } from "./results.js";
import { AttemptError, Forbidden, type ExamService } from "./service.js";
import { can, type Actor } from "./staff-auth.js";

/**
 * Catching a proxy (docs/PREP-TRACKER.md, V2-12 CO30): someone sitting the
 * test for someone else, or one person sitting it for several. Three signs,
 * each a reason for a person to look and never a finding:
 *
 * - The same identity photo, byte for byte, behind two attempts.
 * - Two candidates of the same exam opening it from the same network and the
 *   same browser (not counted for an exam held in a lab, where that is normal).
 * - The model comparing a candidate's selfie with their photo ID and with the
 *   photos taken while they answered: someone else, or another person there.
 */

/** Photos taken while answering that the model is shown, spread across the sitting. */
export const SNAPSHOTS_COMPARED = 6;

const SYSTEM = `You compare photos of an exam candidate for an Indian college or employer, to help an invigilator spot a proxy: someone sitting the test for someone else.
The first photo is the candidate's selfie taken before the test, the second their photo ID, and the rest webcam photos taken while they answered, in order.
Say whether the face on the ID is the person in the selfie, and for each webcam photo whether the person answering is the person in the selfie, and whether anyone else is visible. Answer "unclear" whenever lighting, angle or quality does not let you tell; never guess. You are not deciding anything: an invigilator looks at every photo you flag.`;

const Verdict = z.enum(["same", "different", "unclear"]);
const Reading = z.object({
  idMatchesSelfie: Verdict,
  snapshots: z.array(z.object({ photo: z.number().int(), person: z.enum(["same", "different", "no_face", "unclear"]), otherPeople: z.boolean() })),
  summary: z.string(),
});
export type IdentityReading = z.infer<typeof Reading> & { readonly flags: readonly string[]; readonly snapshotIds: readonly string[] };

export interface ProxyReport {
  readonly lab: boolean;
  readonly sharedOrigins: readonly { readonly candidates: readonly string[]; readonly attempts: number; readonly from: string; readonly to: string }[];
  readonly reusedPhotos: readonly { readonly candidates: readonly string[] }[];
  readonly checks: readonly { readonly attemptId: string; readonly ref: string; readonly flagged: boolean; readonly flags: readonly string[]; readonly summary: string; readonly checkedAt: string }[];
  /** Attempts with identity photos and no check yet. */
  readonly unchecked: number;
}

export class ProxyService {
  readonly #store: ProxyStore;
  readonly #proctor: ProctorService;
  readonly #photos: Pick<ProctorStore, "media" | "open"> | null;
  readonly #results: ResultsService;
  readonly #exams: ExamService;
  readonly #key: Buffer;
  readonly #labbed: (orgId: OrgId, examId: string) => Promise<boolean>;
  readonly #contestExam: (orgId: OrgId, examId: string) => Promise<boolean>;
  readonly #photosAgreed: (orgId: OrgId, attemptId: string) => Promise<boolean | null>;
  readonly #now: () => number;

  constructor(options: {
    readonly store: ProxyStore;
    readonly proctor: ProctorService;
    /** For the comparison no member of staff asked for ({@link checkAsSystem}). */
    readonly photos?: Pick<ProctorStore, "media" | "open">;
    readonly results: ResultsService;
    readonly exams: ExamService;
    readonly secret: string;
    /** Whether the exam is held in a lab, where one network for everyone is expected. */
    readonly labbed?: (orgId: OrgId, examId: string) => Promise<boolean>;
    /**
     * Whether the exam is a proctored contest's, whose photos never go to the model (docs/learn/CONTEST.md §7.3).
     * Without it, an attempt whose proctoring has a contest's settings is refused all the same ({@link contestShaped}).
     */
    readonly contestExam?: (orgId: OrgId, examId: string) => Promise<boolean>;
    /**
     * For a job's test: whether the notice its candidate agreed to said that an AI compares their photos (L5 D4). Null:
     * the attempt is no job's, or its round names no level, and the exam's own rule holds.
     */
    readonly photosAgreed?: (orgId: OrgId, attemptId: string) => Promise<boolean | null>;
    readonly now?: () => number;
  }) {
    this.#store = options.store;
    this.#proctor = options.proctor;
    this.#photos = options.photos ?? null;
    this.#results = options.results;
    this.#exams = options.exams;
    this.#key = createHmac("sha256", options.secret).update("parikshaa-origins").digest();
    this.#labbed = options.labbed ?? (async () => false);
    this.#contestExam = options.contestExam ?? (async () => false);
    this.#photosAgreed = options.photosAgreed ?? (async () => null);
    this.#now = options.now ?? (() => Date.now());
  }

  /**
   * Whether an attempt's photos may go to the model. A contest's never. A job's test only where its candidate was told
   * so in the notice they agreed to, however it is watched: a level looks like a contest's settings, and what tells the
   * two apart is that agreement, kept with the attempt, never the settings. Anything else with a contest's settings is
   * refused, whether or not it was told which exams are contests.
   */
  async #may(orgId: OrgId, attempt: { readonly attemptId: string; readonly examId: string; readonly policy: ProctoringPolicy | null }): Promise<"yes" | "contest" | "not_agreed"> {
    if (await this.#contestExam(orgId, attempt.examId)) return "contest";
    const agreed = await this.#photosAgreed(orgId, attempt.attemptId);
    if (agreed !== null) return agreed ? "yes" : "not_agreed";
    return attempt.policy !== null && contestShaped(attempt.policy) ? "contest" : "yes";
  }

  /** Where an attempt was opened from, kept only as hashes. Never stops a candidate. */
  async recordOrigin(orgId: OrgId, examId: string, attemptId: string, ref: string, ip: string, userAgent: string): Promise<void> {
    const network = createHmac("sha256", this.#key).update(ip).digest("hex").slice(0, 16);
    const device = createHash("sha256").update(userAgent).digest("hex").slice(0, 16);
    await this.#store.recordOrigin(orgId, { attemptId, examId, candidateRef: ref, network, device, at: new Date(this.#now()) });
  }

  async report(actor: Actor, examId: string): Promise<ProxyReport> {
    if (!can(actor, "attempt:read")) throw new Forbidden("attempt:read");
    const [{ rows }, origins, reused, checks, lab] = await Promise.all([
      this.#results.results(actor, toExamId(examId)),
      this.#store.origins(actor.orgId, examId),
      this.#store.reusedPhotos(actor.orgId),
      this.#store.checks<IdentityReading>(actor.orgId, examId),
      this.#labbed(actor.orgId, examId),
    ]);
    const refOf = new Map(rows.map((r) => [r.attemptId, r.ref]));

    const byOrigin = new Map<string, typeof origins[number][]>();
    for (const o of origins) byOrigin.set(`${o.network}|${o.device}`, [...(byOrigin.get(`${o.network}|${o.device}`) ?? []), o]);
    const sharedOrigins = lab
      ? []
      : [...byOrigin.values()]
          .map((list) => ({ list, candidates: [...new Set(list.map((o) => o.candidateRef))].sort() }))
          .filter(({ candidates }) => candidates.length > 1)
          .map(({ list, candidates }) => ({
            candidates,
            attempts: new Set(list.map((o) => o.attemptId)).size,
            from: list.reduce((a, o) => (o.firstAt < a ? o.firstAt : a), list[0]!.firstAt),
            to: list.reduce((a, o) => (o.lastAt > a ? o.lastAt : a), list[0]!.lastAt),
          }));

    const reusedPhotos = reused
      .map((r) => ({ candidates: [...new Set(r.attempts.map((a) => refOf.get(a)).filter((ref): ref is string => ref !== undefined))].sort(), touches: r.attempts.some((a) => refOf.has(a)) }))
      .filter((r) => r.touches && r.candidates.length > 1)
      .map(({ candidates }) => ({ candidates }));

    const checked = new Set(checks.map((c) => c.attemptId));
    let unchecked = 0;
    for (const r of rows) {
      if (checked.has(r.attemptId)) continue;
      const view = await this.#proctor.view(actor, r.attemptId as AttemptId).catch(() => null);
      if (view?.identity.selfie !== null && view?.identity.selfie !== undefined) unchecked++;
    }
    return {
      lab,
      sharedOrigins,
      reusedPhotos,
      checks: checks
        .map((c) => ({ attemptId: c.attemptId, ref: refOf.get(c.attemptId) ?? "", flagged: c.flagged, flags: c.result.flags, summary: c.result.summary, checkedAt: c.checkedAt }))
        .sort((a, b) => Number(b.flagged) - Number(a.flagged) || a.ref.localeCompare(b.ref)),
      unchecked,
    };
  }

  /**
   * The model compares one attempt's photos. Counted against the month's spend cap; a person decides. Never a
   * proctored contest's: its candidates are told their photos go to no AI, and a person looks at their identity.
   */
  async check(actor: Actor, attemptId: string): Promise<{ readonly flagged: boolean; readonly flags: readonly string[]; readonly summary: string }> {
    if (!can(actor, "attempt:read")) throw new Forbidden("attempt:read");
    const view = await this.#proctor.view(actor, attemptId as AttemptId);
    const may = await this.#may(actor.orgId, { attemptId, examId: view.examId, policy: view.policy });
    if (may === "contest") throw notForContests();
    if (may === "not_agreed") throw new ContestError(409, "photos_not_agreed", "This candidate was told their photos go to no AI: look at them yourself");
    const { selfie, id } = view.identity;
    if (selfie === null) throw new AttemptError("invalid_state", "This attempt has no identity photos to compare");
    const result = await this.#compare(
      { selfie, id, snapshots: view.snapshots },
      (mediaId) => this.#proctor.photo(actor, attemptId as AttemptId, mediaId),
      (run) => this.#exams.authoring(actor, run, { permission: "attempt:read", route: "assess" }),
    );
    if (result === null) throw new AttemptError("invalid_state", "The photos could not be compared: look at them yourself");
    const flagged = result.flags.length > 0;
    await this.#store.saveCheck(actor.orgId, view.examId, { attemptId, result, flagged, checkedBy: actor.name, checkedAt: new Date(this.#now()).toISOString() });
    await this.#exams.recordAudit(actor, "attempt.identity_compared", attemptId, { flagged });
    return { flagged, flags: result.flags, summary: result.summary };
  }

  /**
   * The same comparison with no member of staff behind it (docs/HIRE-V2.md §10 P7, F14): an applicant's test, once it
   * is handed in. Within the month's spend cap ({@link SpendCapReached}), and never a contest's. `null`: there is
   * nothing to compare, it has been compared, or the model gave no reading.
   */
  async checkAsSystem(orgId: OrgId, attempt: { readonly attemptId: string; readonly examId: string; readonly policy: ProctoringPolicy | null }): Promise<{ readonly flagged: boolean } | null> {
    const photos = this.#photos;
    if (photos === null || attempt.policy === null || (await this.#may(orgId, attempt)) !== "yes") return null;
    if ((await this.#store.checks(orgId, attempt.examId)).some((c) => c.attemptId === attempt.attemptId)) return null;
    const scope = staffScope(orgId);
    const media = await photos.media(scope, attempt.attemptId);
    const latest = (kind: string) => media.filter((m) => m.kind === kind).at(-1) ?? null;
    const selfie = latest("selfie");
    if (selfie === null) return null;
    const open = async (id: string) => {
      const found = await photos.open(scope, attempt.attemptId, id);
      // As ProctorService.photo: a photo that is not the one that was stored is not looked at.
      if (found === null || createHash("sha256").update(found.image).digest("hex") !== found.record.sha256) throw new AttemptError("invalid_state", "A photo is gone, or is not the one that was stored");
      return { image: found.image, type: found.image[0] === 0x89 ? "image/png" : "image/jpeg" };
    };
    const result = await this.#compare({ selfie, id: latest("id"), snapshots: media.filter((m) => m.kind === "snapshot") }, open, (run) => this.#exams.modelCall(orgId, "assess", run));
    if (result === null) return null;
    const flagged = result.flags.length > 0;
    await this.#store.saveCheck(orgId, attempt.examId, { attemptId: attempt.attemptId, result, flagged, checkedBy: "Parikshaa (automatic)", checkedAt: new Date(this.#now()).toISOString() });
    return { flagged };
  }

  /** Show the model the selfie, the ID and a spread of the webcam's photos. Null when it gives no reading. */
  async #compare(
    seen: { readonly selfie: { readonly id: string }; readonly id: { readonly id: string } | null; readonly snapshots: readonly { readonly id: string }[] },
    open: (mediaId: string) => Promise<{ readonly image: Buffer; readonly type: string }>,
    pay: (run: (client: Anthropic, model: string) => Promise<{ readonly result: z.infer<typeof Reading> | null; readonly usage: Anthropic.Usage }>) => Promise<z.infer<typeof Reading> | null>,
  ): Promise<IdentityReading | null> {
    const { selfie, id, snapshots } = seen;
    const spread = snapshots.length <= SNAPSHOTS_COMPARED ? snapshots : Array.from({ length: SNAPSHOTS_COMPARED }, (_, i) => snapshots[Math.floor((i * snapshots.length) / SNAPSHOTS_COMPARED)]!);
    const photos = await Promise.all([selfie, ...(id === null ? [] : [id]), ...spread].map((m) => open(m.id)));
    const reading = await pay(async (client, model) => {
      const response = await client.messages.parse({
        model,
        max_tokens: 2048,
        output_config: { effort: "low", format: zodOutputFormat(Reading) },
        system: [{ type: "text", text: SYSTEM, cache_control: { type: "ephemeral" } }],
        messages: [
          {
            role: "user",
            content: [
              { type: "text", text: `Selfie, then ${id === null ? "no ID photo (none was taken)" : "the photo ID"}, then ${spread.length} webcam photos numbered 1 to ${spread.length}.` },
              ...photos.map((p) => ({ type: "image" as const, source: { type: "base64" as const, media_type: p.type as "image/jpeg" | "image/png", data: p.image.toString("base64") } })),
            ],
          },
        ],
      });
      return { result: response.stop_reason === "refusal" ? null : (response.parsed_output ?? null), usage: response.usage };
    });
    if (reading === null) return null;
    const flags = [
      ...(id !== null && reading.idMatchesSelfie === "different" ? ["The ID photo does not look like the selfie"] : []),
      ...reading.snapshots.filter((s) => s.person === "different").map((s) => `Someone else answering in photo ${s.photo}`),
      ...reading.snapshots.filter((s) => s.otherPeople).map((s) => `Another person in photo ${s.photo}`),
    ];
    return { ...reading, summary: reading.summary.slice(0, 1000), flags, snapshotIds: spread.map((s) => s.id) };
  }

  /** Compare every attempt of the exam with identity photos and no check yet, up to a limit. */
  async checkAll(actor: Actor, examId: string, limit: number): Promise<{ readonly checked: number; readonly flagged: number }> {
    if (!can(actor, "attempt:read")) throw new Forbidden("attempt:read");
    await this.#refuseContest(actor.orgId, examId);
    const [{ rows }, checks] = await Promise.all([this.#results.results(actor, toExamId(examId)), this.#store.checks(actor.orgId, examId)]);
    const done = new Set(checks.map((c) => c.attemptId));
    let checked = 0;
    let flagged = 0;
    for (const r of rows) {
      if (checked >= limit || done.has(r.attemptId)) continue;
      const view = await this.#proctor.view(actor, r.attemptId as AttemptId).catch(() => null);
      if (view === null || view.identity.selfie === null) continue;
      if ((await this.#may(actor.orgId, { attemptId: r.attemptId, examId, policy: view.policy })) === "not_agreed") continue;
      const outcome = await this.check(actor, r.attemptId);
      checked++;
      if (outcome.flagged) flagged++;
    }
    return { checked, flagged };
  }

  async #refuseContest(orgId: OrgId, examId: string): Promise<void> {
    if (await this.#contestExam(orgId, examId)) throw notForContests();
  }
}

const notForContests = () => new ContestError(409, "not_for_contests", "A proctored contest's photos are not compared by AI: a person reviews its identities");

/**
 * Whether a proctoring policy has any of the settings only a proctored contest's has (core domain.ts, "a proctored
 * contest's": full screen, the clipboard, blocked keys, developer tools, the face check, screen pictures, one screen,
 * one device, the phone). Every contest preset sets several, as the stricter levels of a job's test do; an exam's own never
 * does. The AI photo comparison refuses such an attempt, unless it is a job's test whose candidate agreed to it.
 */
export function contestShaped(policy: ProctoringPolicy): boolean {
  return (
    policy.fullscreen !== undefined ||
    policy.clipboard !== undefined ||
    policy.blockKeys !== undefined ||
    policy.devtools !== undefined ||
    policy.faceCheck !== undefined ||
    (policy.screenSnapshotEverySeconds ?? null) !== null ||
    policy.singleScreen !== undefined ||
    policy.singleDevice !== undefined ||
    (policy.thirdEye ?? null) !== null
  );
}
