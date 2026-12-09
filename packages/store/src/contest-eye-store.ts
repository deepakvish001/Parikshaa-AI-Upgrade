import type { Scope } from "./ledger-store.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The phone "third eye" of a Maximum contest (docs/learn/CONTEST.md §6.6; contest_eye_links, migration 0092): a
 * one-time code of five minutes the laptop shows, a phone that claims it, and the candidate's "yes, that is my phone"
 * on the laptop before any of the phone's photos count. The code is kept only as its SHA-256; the code itself names
 * the organisation and the link (as an invitation code does), so the claim runs in that organisation's scope.
 *
 * The contract of lane C0a; lane C7 builds it. Until then every method throws.
 */

const notBuilt = (method: string): never => {
  throw new Error(`ContestEyeStore.${method} is not built yet (docs/learn/CONTEST.md §8.2, lane C7)`);
};

export type EyeLinkState = "waiting" | "claimed" | "paired" | "lost" | "revoked" | "expired";

export interface EyeLinkRecord {
  readonly id: string;
  readonly attemptId: string;
  readonly state: EyeLinkState;
  readonly createdAt: string;
  readonly expiresAt: string;
  readonly claimedAt: string | null;
  /** The phone's browser as a person reads it ("Chrome on Android"), for "is this your phone?". */
  readonly phoneLabel: string | null;
  readonly lastPhotoAt: string | null;
  readonly confirmedAt: string | null;
  readonly revokedAt: string | null;
}

export interface EyeLinkDraft {
  readonly id: string;
  readonly attemptId: string;
  /** SHA-256 of the code. */
  readonly codeHash: string;
  readonly createdAt: Date;
  /** At most 10 minutes after it is made (0092); the design gives 5. */
  readonly expiresAt: Date;
}

/** The phone that claims a code: its device id's SHA-256, its browser's hash, and the browser as a person reads it. */
export interface PhoneSeen {
  readonly hash: string;
  readonly uaHash: string;
  readonly label: string;
}

export class ContestEyeStore {
  readonly #sql: SqlExecutor;

  constructor(sql: SqlExecutor) {
    this.#sql = sql;
  }

  /** A new code for the attempt; a code still waiting from before expires with it (§5.2 #75). */
  createEyeLink(scope: Scope, draft: EyeLinkDraft): Promise<EyeLinkRecord> {
    return notBuilt("createEyeLink");
  }

  /** A phone claims a waiting, unexpired code once: null when it is not one (the same answer whatever was wrong). */
  claimEyeLink(scope: Scope, linkId: string, codeHash: string, phone: PhoneSeen, at: Date): Promise<EyeLinkRecord | null> {
    return notBuilt("claimEyeLink");
  }

  /** The attempt's link in use (claimed, paired or lost), or its latest, for the laptop's beat. */
  eyeState(scope: Scope, attemptId: string): Promise<EyeLinkRecord | null> {
    return notBuilt("eyeState");
  }

  /** The candidate on the laptop: yes (paired, its photos count from its claim on) or no (revoked; its photos go). */
  confirmEye(scope: Scope, attemptId: string, linkId: string, yes: boolean, at: Date): Promise<EyeLinkRecord | null> {
    return notBuilt("confirmEye");
  }

  /** "Change phone": the link in use is revoked, so a new code can pair another. */
  revokeEye(scope: Scope, attemptId: string, at: Date): Promise<EyeLinkRecord | null> {
    return notBuilt("revokeEye");
  }

  /** A photo came from the phone: lost becomes paired again. */
  touchEye(scope: Scope, linkId: string, at: Date): Promise<EyeLinkRecord | null> {
    return notBuilt("touchEye");
  }

  /** Paired links of a contest whose phone sent nothing since `before`: the sweep marks them lost (§6.6 step 5). */
  silent(scope: Scope, contestId: string, before: Date): Promise<readonly EyeLinkRecord[]> {
    return notBuilt("silent");
  }

  markLost(scope: Scope, linkId: string, at: Date): Promise<boolean> {
    return notBuilt("markLost");
  }
}
