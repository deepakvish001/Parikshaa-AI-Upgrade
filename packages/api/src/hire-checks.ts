import { examId as toExamId, orgId as toOrgId, type OrgId } from "@parikshaa/core";
import { CHECK_PURPOSES, type Alike, type HireIntegrityStore, type IdentityStore, type OutboxDraft, type OutboxItem, type OutboxStore } from "@parikshaa/store";
import type { ItemOutcome } from "./delivery.js";
import { HELD_FOR_MS, NOTICES_WITH_PHOTOS } from "./hire-apply.js";
import type { ProxyService } from "./proxy.js";
import type { ResultsService } from "./results.js";
import { SpendCapReached } from "./service.js";

/**
 * The checks made by themselves after an applicant hands their test in
 * (docs/HIRE-V2.md §10 P7, P15, F14, B37; H5b): the AI compares their photos,
 * and their code is compared with the job's other applicants'. Both end as
 * signs for a person ({@link HireIntegrity}), never as a finding.
 *
 * The photos go to the AI only under a notice that said so, and never for
 * someone who asked that no AI be used on their application (S8). They are
 * queued in the outbox, and done in a loop of their own: a mail waits for
 * none of them.
 */

const MINUTE = 60_000;
/** Code is compared this long after a test is handed in, once for all who hand theirs in meanwhile. */
const GATHER = 10 * MINUTE;
const AT_ONCE = 3;
const MAX_TRIES = 4;

export interface HireChecksOptions {
  readonly store: HireIntegrityStore;
  readonly outbox: OutboxStore;
  readonly identity: IdentityStore;
  readonly proxy: () => Pick<ProxyService, "checkAsSystem"> | null;
  readonly results: Pick<ResultsService, "attemptFacts" | "similarAttempts">;
  /** Told of each application a check said something new of. */
  readonly heard: (orgId: OrgId, applicationId: string) => Promise<void>;
  readonly now?: () => number;
}

export class HireChecks {
  readonly #o: HireChecksOptions;
  readonly #now: () => number;

  constructor(o: HireChecksOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
  }

  /** An application's test is over: ask for its checks. Asked again, for its marks, it changes nothing. */
  async ask(orgId: OrgId, applicationId: string): Promise<void> {
    const test = await this.#o.store.handedIn(orgId, applicationId);
    if (test === null) return;
    const now = this.#now();
    const drafts: OutboxDraft[] = [];
    if (!test.aiOptOut && test.noticeVersion !== null && NOTICES_WITH_PHOTOS.has(test.noticeVersion)) {
      drafts.push({ kind: "hire", purpose: "hire_face_check", subject: { applicationId, attemptId: test.attemptId }, id: `hire:${applicationId}:face:${test.attemptId}`, sendAfter: new Date(now) });
    }
    const at = (Math.floor(now / GATHER) + 1) * GATHER;
    drafts.push({ kind: "hire", purpose: "hire_similarity", subject: { jobId: test.jobId, examId: test.examId }, id: `hire:${test.jobId}:similar:${test.examId}:${at}`, sendAfter: new Date(at) });
    await this.#o.store.queue(orgId, drafts);
  }

  /** Make the checks that are due, a few at once. Returns how many were handled. */
  async tick(): Promise<number> {
    const items = await this.#o.outbox.claimDue(new Date(this.#now()), AT_ONCE, { only: CHECK_PURPOSES });
    await Promise.all(items.map((item) => this.#handle(item)));
    return items.length;
  }

  async #handle(item: OutboxItem): Promise<void> {
    const { outbox } = this.#o;
    try {
      const outcome = item.purpose === "hire_face_check" ? await this.#face(item) : await this.#similar(item);
      if (outcome === "sent") await outbox.sent(item.id, new Date(this.#now()));
      else if ("later" in outcome) await outbox.defer(item.id, outcome.later);
      else await outbox.skipped(item.id, outcome.skip);
    } catch (error) {
      if (error instanceof SpendCapReached) return outbox.skipped(item.id, "The month's spending limit is reached");
      const again = item.attempts >= MAX_TRIES ? null : new Date(this.#now() + 2 ** (item.attempts - 1) * MINUTE);
      await outbox.failed(item.id, error instanceof Error ? error.name : typeof error, again);
    }
  }

  async #face(item: OutboxItem): Promise<ItemOutcome> {
    const orgId = toOrgId(item.orgId);
    const org = await this.#o.identity.getOrganisation(orgId);
    if (org === null) return { skip: "The organisation is gone" };
    if (org.suspended !== null) return { later: new Date(this.#now() + HELD_FOR_MS) };
    const applicationId = String(item.subject["applicationId"] ?? "");
    const test = await this.#o.store.handedIn(orgId, applicationId);
    if (test === null || test.attemptId !== item.subject["attemptId"]) return { skip: "The application or its test is gone" };
    const [facts, proxy] = [await this.#o.results.attemptFacts(orgId, test.attemptId as never), this.#o.proxy()];
    // Nobody's faces are compared who was not told of the photos when the test began, or whom a person has looked at.
    if (facts === null || proxy === null || !facts.watches.identity || facts.identity !== "pending") return { skip: "There are no photos waiting to be compared" };
    if ((await proxy.checkAsSystem(orgId, { attemptId: test.attemptId, examId: facts.examId, policy: facts.policy })) === null) return { skip: "The photos were compared already, or gave no reading" };
    await this.#o.heard(orgId, applicationId);
    return "sent";
  }

  async #similar(item: OutboxItem): Promise<ItemOutcome> {
    const orgId = toOrgId(item.orgId);
    const examId = String(item.subject["examId"] ?? "");
    const attempts = await this.#o.store.attempts(orgId, String(item.subject["jobId"] ?? ""), examId);
    if (attempts.size < 2) return { skip: "There is nobody to compare with yet" };
    const report = await this.#o.results.similarAttempts(orgId, toExamId(examId), new Set(attempts.keys()));
    if (report === null || report.questions.length === 0) return { skip: "The test has no code" };
    const pairs: Alike[] = report.questions.flatMap((q) =>
      q.pairs.flatMap(({ a, b, similarity }) => {
        const [x, y] = [attempts.get(a.attemptId)!, attempts.get(b.attemptId)!];
        const percent = Math.round(similarity * 100);
        return [
          { applicationId: x, with: y, question: q.id, percent },
          { applicationId: y, with: x, question: q.id, percent },
        ];
      }),
    );
    for (const id of await this.#o.store.saveAlike(orgId, examId, [...new Set(attempts.values())], pairs)) await this.#o.heard(orgId, id);
    return "sent";
  }
}
