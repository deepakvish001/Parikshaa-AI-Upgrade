import { createHash } from "node:crypto";
import { applyCounterUpdate, counterUpdatesOf, type EventCount, type ProctorEventKindName, type ProctorEventSource } from "@parikshaa/core";
import type { BlobStore } from "./blobs.js";
import { lifecycleSql, withScope, type Scope } from "./ledger-store.js";
import { NoDataKey, type ProctorEventDetail } from "./proctor-store.js";
import { sealBytes, type DataKeys } from "./sealing.js";
import type { SqlExecutor } from "./sql.js";

/**
 * The phone "third eye" of a Maximum contest (docs/learn/CONTEST.md §6.6; contest_eye_links, migration 0092; lane C7):
 * a one-time code of five minutes the laptop shows, a phone that claims it, and the candidate's "yes, that is my phone"
 * on the laptop before any of the phone's photos count. The code itself is never kept: only its keyed hash, which the
 * service makes. The code begins with four characters of the organisation's public ID (`PKC-` and six, 0067), so a
 * claim, which has no token yet, finds the organisation to look in without reading every one's links.
 *
 * The phone's photos are proctor_media rows of kind `phone` and `room` that name their pairing (`eye_link_id`). They
 * are sealed exactly as ProctorStore seals a photo (under the attempt's data key, bound to the attempt and the photo's
 * id, in the bucket under `<org>/<attempt>/<photo>` when there is one), so ProctorStore.open, the photo route and the
 * exports open them as any other. A photo is taken only once the candidate said yes (its pairing's `confirmed_at`):
 * before that {@link ContestEyeStore.addPhoto} keeps nothing, and the phone holds its photo until it may send it. So
 * every phone photo in proctor_media is one that counts, whatever reads it (the wall, a case's evidence, an export),
 * and a stranger's phone that claimed a code read off a screen leaves nothing behind.
 *
 * The events the pairing makes (the phone's own three, kept as camera_off, camera_on and tab_hidden from the phone; the
 * server's third_eye_paired, third_eye_lost, third_eye_back, and frozen_camera for the same desk photo again and again)
 * are written here with the counts the integrity rules read (proctor_event_counts), each event's updates applied as
 * core's counterUpdatesOf and applyCounterUpdate say, in the staff scope (a candidate's scope may not write a count, nor
 * an event the server observed). Every change of where an attempt's phone stands (the yes, a change of phone, a photo,
 * the sweep's lost) takes the attempt's lock and writes its event in the same transaction, after looking again: so a
 * span of "no phone" is never opened against a phone that is watching, nor left open once one is.
 */

export type EyeLinkState = "waiting" | "claimed" | "paired" | "lost" | "revoked" | "expired";
/** The phone's two kinds of photo: of the desk, at the contest's interval; of the room, four before the start. */
export type PhonePhotoKind = "phone" | "room";

export interface EyeLinkRecord {
  readonly id: string;
  readonly attemptId: string;
  /** As it stands at the time asked: a waiting code past its five minutes reads `expired`. */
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
  /** The code's keyed hash, 64 hex characters. */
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

export interface PhonePhotoDraft {
  readonly linkId: string;
  readonly attemptId: string;
  readonly kind: PhonePhotoKind;
  readonly image: Buffer;
  /** The server's time on arrival. */
  readonly takenAt: Date;
  /** 'interval', 'room_scan', or 'queued' (held by the phone while it was offline). */
  readonly trigger: string;
  /** The most photos of this kind the attempt may have. */
  readonly max: number;
}

export type PhonePhotoResult =
  | {
      readonly kind: "added";
      readonly id: string;
      readonly sha256: string;
      readonly link: EyeLinkRecord;
      /** The attempt's phone was being timed as gone (lost, changed, never paired): this photo ends it, third_eye_back. */
      readonly back: boolean;
      /** The same desk photo as the attempt's two before it, byte for byte: frozen_camera from the server. */
      readonly frozen: boolean;
    }
  | { readonly kind: "limit" }
  /** The pairing is not one a photo may come on (revoked, expired, never claimed). */
  | { readonly kind: "unlinked" }
  /** The candidate has not said the phone is theirs yet: nothing is kept, and the phone holds its photo. */
  | { readonly kind: "pending" }
  /** The attempt was submitted, graded or voided (and not reopened): the phone has nothing more to watch. */
  | { readonly kind: "closed" };

/** One of the phone's photos as kept, without the image. */
export interface PhonePhotoRecord {
  readonly id: string;
  readonly kind: PhonePhotoKind;
  readonly takenAt: string;
  readonly linkId: string;
  readonly trigger: string | null;
  readonly bytes: number | null;
}

export interface EyeEventOptions {
  readonly source: Exclude<ProctorEventSource, "page">;
  readonly detail?: ProctorEventDetail;
  /** Past this many rows of the kind from the source, no row; the count still goes up (§5.3). */
  readonly cap?: number;
}

/** A contest's exam and where it stands, for the sweep. */
export interface EyeContest {
  readonly examId: string;
  readonly state: string;
}

/** Rows of frozen_camera an attempt keeps for its phone; the count goes on past it (§5.3). */
const FROZEN_ROWS = 50;

const LINK_COLUMNS = ["id", "attempt_id", "state", "created_at", "expires_at", "claimed_at", "phone_label", "last_photo_at", "confirmed_at", "revoked_at"];
const COLUMNS = LINK_COLUMNS.join(", ");
const L_COLUMNS = LINK_COLUMNS.map((c) => `l.${c}`).join(", ");
const IN_USE = `('claimed', 'paired', 'lost')`;

interface LinkRow {
  readonly id: string;
  readonly attempt_id: string;
  readonly state: EyeLinkState;
  readonly created_at: string | Date;
  readonly expires_at: string | Date;
  readonly claimed_at: string | Date | null;
  readonly phone_label: string | null;
  readonly last_photo_at: string | Date | null;
  readonly confirmed_at: string | Date | null;
  readonly revoked_at: string | Date | null;
}

const iso = (value: string | Date): string => new Date(value).toISOString();
const isoOrNull = (value: string | Date | null): string | null => (value === null ? null : iso(value));

function toLink(row: LinkRow, at?: Date): EyeLinkRecord {
  const expired = row.state === "waiting" && at !== undefined && new Date(row.expires_at).getTime() <= at.getTime();
  return {
    id: row.id,
    attemptId: row.attempt_id,
    state: expired ? "expired" : row.state,
    createdAt: iso(row.created_at),
    expiresAt: iso(row.expires_at),
    claimedAt: isoOrNull(row.claimed_at),
    phoneLabel: row.phone_label,
    lastPhotoAt: isoOrNull(row.last_photo_at),
    confirmedAt: isoOrNull(row.confirmed_at),
    revokedAt: isoOrNull(row.revoked_at),
  };
}

const isUnique = (error: unknown) => (error as { code?: string }).code === "23505";

// As ProctorStore seals and files a photo, so that it opens there: the same additional data, the same object key.
const aadOf = (attemptId: string, mediaId: string) => `${attemptId}/media/${mediaId}`;
const objectKeyOf = (orgId: string, attemptId: string, mediaId: string) => `${orgId}/${attemptId}/${mediaId}`;

/** An attempt still open: no lifecycle event, or reopened since (ledger-store lifecycleState). */
const openAttempt = (org: string, attempt: string) => `coalesce(${lifecycleSql(org, attempt)}, 'attempt_reopened') = 'attempt_reopened'`;

/** Since when a paired phone has been quiet: its last photo, or the candidate's yes if that came later. */
const QUIET_SINCE = `greatest(l.last_photo_at, l.confirmed_at)`;

/**
 * One attempt's phone, one change at a time: the yes, a change of phone, a photo and the sweep each take this lock
 * before they look at where the phone stands and write what follows from it, in one transaction.
 */
const lockAttempt = (tx: SqlExecutor, orgId: string, attemptId: string) => tx.query(`SELECT pg_advisory_xact_lock(hashtext($1))`, [`contest-eye:${orgId}/${attemptId}`]);

/**
 * Whether a photo counts, for whatever reads proctor_media for staff (the live wall, a case's evidence, an export): a
 * phone's photo once the candidate said the phone is theirs (its pairing's `confirmed_at`), every other photo always.
 * `m` is proctor_media's alias in the query. The store keeps no phone photo before the yes, so this holds of every row
 * it writes; it stays as a second guard a reader may add.
 */
export const countedPhotoSql = (m: string): string =>
  `(${m}.eye_link_id IS NULL OR EXISTS (SELECT 1 FROM contest_eye_links el WHERE el.org_id = ${m}.org_id AND el.id = ${m}.eye_link_id AND el.confirmed_at IS NOT NULL))`;

/** The four characters of an organisation's public ID after its `PKC-`. */
const PREFIX_SQL = `left(regexp_replace(public_id, '^[A-Z]+-', ''), 4)`;

export class ContestEyeStore {
  readonly #sql: SqlExecutor;
  readonly #keys: DataKeys | null;
  readonly #blobs: BlobStore | null;
  readonly #newId: () => string;

  constructor(sql: SqlExecutor, options: { readonly keys?: DataKeys | null; readonly blobs?: BlobStore | null; readonly newId?: () => string } = {}) {
    this.#sql = sql;
    this.#keys = options.keys ?? null;
    this.#blobs = options.blobs ?? null;
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /**
   * The same store, able to seal the phone's photos: under the attempts' data keys, and into the bucket when there is
   * one (as ProctorStore is given them). contest-wiring.ts makes the store from the database alone; the phone's service
   * asks for this one.
   */
  sealingWith(keys: DataKeys, blobs: BlobStore | null, newId?: () => string): ContestEyeStore {
    return new ContestEyeStore(this.#sql, { keys, blobs, newId: newId ?? this.#newId });
  }

  // --- the code ------------------------------------------------------------------------------------------------------

  /** The four characters of an organisation's public ID a phone's code begins with; null if there is no such one. */
  async organisationPrefix(orgId: string): Promise<string | null> {
    const rows = await this.#sql.query<{ prefix: string | null }>(`SELECT ${PREFIX_SQL} AS prefix FROM organisations WHERE id = $1`, [orgId]);
    const prefix = rows[0]?.prefix ?? null;
    return prefix === null || prefix.length !== 4 ? null : prefix;
  }

  /** The organisations whose public ID's four characters these are: one, nearly always (20 bits of a random ID). */
  async organisationsByPrefix(prefix: string): Promise<readonly string[]> {
    const rows = await this.#sql.query<{ id: string }>(`SELECT id FROM organisations WHERE ${PREFIX_SQL} = $1 ORDER BY id LIMIT 8`, [prefix]);
    return rows.map((r) => r.id);
  }

  /**
   * A new code for the attempt; a code still waiting from before expires with it (§5.2 #75). While a phone is claimed,
   * paired or lost the attempt has it in use, and no new code is made: `inUse` says which.
   */
  async createEyeLink(scope: Scope, draft: EyeLinkDraft): Promise<{ readonly link: EyeLinkRecord } | { readonly inUse: EyeLinkRecord }> {
    return withScope(this.#sql, scope, async (tx) => {
      const using = await tx.query<LinkRow>(`SELECT ${COLUMNS} FROM contest_eye_links WHERE org_id = $1 AND attempt_id = $2 AND state IN ${IN_USE}`, [
        scope.orgId,
        draft.attemptId,
      ]);
      if (using[0] !== undefined) return { inUse: toLink(using[0], draft.createdAt) };
      await tx.query(`UPDATE contest_eye_links SET state = 'expired' WHERE org_id = $1 AND attempt_id = $2 AND state = 'waiting'`, [scope.orgId, draft.attemptId]);
      const rows = await tx.query<LinkRow>(
        `INSERT INTO contest_eye_links (org_id, id, attempt_id, code_hash, created_at, expires_at, state)
         VALUES ($1, $2, $3, $4, $5, $6, 'waiting') RETURNING ${COLUMNS}`,
        [scope.orgId, draft.id, draft.attemptId, draft.codeHash, draft.createdAt.toISOString(), draft.expiresAt.toISOString()],
      );
      return { link: toLink(rows[0]!, draft.createdAt) };
    });
  }

  /**
   * The code that is waiting, unexpired, under this hash: null when it is not one (used, refused, late, wrong). Given
   * the phone's hash, also the code this same phone claimed already, within the code's five minutes and while its
   * pairing is in use (claimed, paired or lost): a phone that never heard the answer to its claim asks again, and is
   * given its pairing back. Only that phone can: its device id is random and only its SHA-256 is kept.
   */
  async waiting(scope: Scope, codeHash: string, at: Date, phoneHash?: string): Promise<EyeLinkRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<LinkRow>(
        `SELECT ${COLUMNS} FROM contest_eye_links
          WHERE org_id = $1 AND code_hash = $2 AND expires_at > $3
            AND (state = 'waiting' OR ($4::text IS NOT NULL AND state IN ${IN_USE} AND phone_hash = $4))`,
        [scope.orgId, codeHash, at.toISOString(), phoneHash ?? null],
      );
      return rows[0] === undefined ? null : toLink(rows[0], at);
    });
  }

  /**
   * A phone claims a waiting, unexpired code, once: null when it no longer is one (another phone was first, it expired,
   * or the attempt has a phone in use already).
   */
  async claimEyeLink(scope: Scope, linkId: string, phone: PhoneSeen, at: Date): Promise<EyeLinkRecord | null> {
    try {
      return await withScope(this.#sql, scope, async (tx) => {
        const rows = await tx.query<LinkRow>(
          `UPDATE contest_eye_links SET state = 'claimed', claimed_at = $3, phone_hash = $4, phone_ua_hash = $5, phone_label = $6
            WHERE org_id = $1 AND id = $2 AND state = 'waiting' AND expires_at > $3
          RETURNING ${COLUMNS}`,
          [scope.orgId, linkId, at.toISOString(), phone.hash, phone.uaHash, phone.label.slice(0, 80)],
        );
        return rows[0] === undefined ? null : toLink(rows[0], at);
      });
    } catch (error) {
      // contest_eye_links_one: the attempt has a phone in use already.
      if (isUnique(error)) return null;
      throw error;
    }
  }

  async link(scope: Scope, linkId: string, at?: Date): Promise<EyeLinkRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<LinkRow>(`SELECT ${COLUMNS} FROM contest_eye_links WHERE org_id = $1 AND id = $2`, [scope.orgId, linkId]);
      return rows[0] === undefined ? null : toLink(rows[0], at);
    });
  }

  /**
   * The attempt's phone in use (claimed, paired or lost), or else its latest code, for the laptop; null: none ever.
   * Given `at`, a waiting code past its five minutes reads `expired`.
   */
  async eyeState(scope: Scope, attemptId: string, at?: Date): Promise<EyeLinkRecord | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<LinkRow>(
        `SELECT ${COLUMNS} FROM contest_eye_links WHERE org_id = $1 AND attempt_id = $2
          ORDER BY (state IN ${IN_USE}) DESC, created_at DESC, id DESC LIMIT 1`,
        [scope.orgId, attemptId],
      );
      return rows[0] === undefined ? null : toLink(rows[0], at);
    });
  }

  /**
   * The candidate on the laptop says whether the phone that claimed the code is theirs. Yes: paired, third_eye_paired
   * (with `paired`'s detail), and if the attempt was being timed as without a phone, third_eye_back: its photos may come
   * now. No: revoked (and anything it left goes). Null when no phone is waiting for an answer. Staff scope.
   */
  async confirmEye(
    scope: Scope,
    attemptId: string,
    yes: boolean,
    at: Date,
    paired?: (link: EyeLinkRecord) => ProctorEventDetail,
  ): Promise<{ readonly link: EyeLinkRecord; readonly photosDeleted: number; readonly back: boolean } | null> {
    return withScope(this.#sql, scope, async (tx) => {
      await lockAttempt(tx, scope.orgId, attemptId);
      const rows = await tx.query<LinkRow>(
        yes
          ? `UPDATE contest_eye_links SET state = 'paired', confirmed_at = $3
              WHERE org_id = $1 AND attempt_id = $2 AND state = 'claimed' RETURNING ${COLUMNS}`
          : `UPDATE contest_eye_links SET state = 'revoked', revoked_at = $3
              WHERE org_id = $1 AND attempt_id = $2 AND state = 'claimed' RETURNING ${COLUMNS}`,
        [scope.orgId, attemptId, at.toISOString()],
      );
      const row = rows[0];
      if (row === undefined) return null;
      const link = toLink(row, at);
      if (!yes) return { link, photosDeleted: await this.#dropPhotos(tx, scope, attemptId, row.id), back: false };
      await this.#record(tx, scope, attemptId, "third_eye_paired", at, { source: "server", detail: paired?.(link) ?? {} });
      const back = await this.#lostOpen(tx, scope, attemptId);
      if (back) await this.#record(tx, scope, attemptId, "third_eye_back", at, { source: "server", detail: { how: "paired" } });
      return { link, photosDeleted: 0, back };
    });
  }

  /**
   * "Change phone": the phone in use is let go (revoked) and a code still waiting expires, so a new code can pair
   * another. A phone that was watching goes on the record as gone (third_eye_lost, `changed`), timed until another is
   * paired; one lost already is being timed. A confirmed phone's photos stay. Null when there was none in use.
   * Staff scope.
   */
  async revokeEye(scope: Scope, attemptId: string, at: Date): Promise<{ readonly link: EyeLinkRecord; readonly was: EyeLinkState; readonly photosDeleted: number } | null> {
    return withScope(this.#sql, scope, async (tx) => {
      await lockAttempt(tx, scope.orgId, attemptId);
      await tx.query(`UPDATE contest_eye_links SET state = 'expired' WHERE org_id = $1 AND attempt_id = $2 AND state = 'waiting'`, [scope.orgId, attemptId]);
      const rows = await tx.query<LinkRow & { was: EyeLinkState }>(
        `UPDATE contest_eye_links l SET state = 'revoked', revoked_at = $3
           FROM (SELECT id, state AS was FROM contest_eye_links WHERE org_id = $1 AND attempt_id = $2 AND state IN ${IN_USE} FOR UPDATE) p
          WHERE l.org_id = $1 AND l.id = p.id
          RETURNING p.was, ${L_COLUMNS}`,
        [scope.orgId, attemptId, at.toISOString()],
      );
      const row = rows[0];
      if (row === undefined) return null;
      const photosDeleted = row.confirmed_at === null ? await this.#dropPhotos(tx, scope, attemptId, row.id) : 0;
      if (row.was === "paired") await this.#record(tx, scope, attemptId, "third_eye_lost", at, { source: "server", detail: { reason: "changed" } });
      return { link: toLink(row, at), was: row.was, photosDeleted };
    });
  }

  /** A pairing's photos deleted, their objects (if in the bucket) to the trash the retention sweep empties. */
  async #dropPhotos(tx: SqlExecutor, scope: Scope, attemptId: string, linkId: string): Promise<number> {
    const gone = await tx.query<{ object_key: string | null }>(`DELETE FROM proctor_media WHERE org_id = $1 AND attempt_id = $2 AND eye_link_id = $3 RETURNING object_key`, [
      scope.orgId,
      attemptId,
      linkId,
    ]);
    const keys = gone.map((g) => g.object_key).filter((k): k is string => k !== null);
    if (keys.length > 0) {
      await tx.query(`INSERT INTO media_trash (org_id, object_key) SELECT $1, unnest($2::text[]) ON CONFLICT DO NOTHING`, [scope.orgId, keys]);
    }
    return gone.length;
  }

  // --- the phone's photos ---------------------------------------------------------------------------------------------

  /**
   * Seal and keep one of the phone's photos, on a pairing the candidate said yes to that is paired, or lost (which it
   * brings back), of an attempt still open by its ledger (the service checks its time). Before the yes nothing is kept
   * (`pending`). Its time is the server's. A photo that comes while the attempt is timed as without a phone ends that
   * span (third_eye_back), whatever began it; a desk photo the same, byte for byte, as the attempt's two before it is
   * frozen_camera from the server (a real camera's noise never repeats a frame exactly; a picture sent again and again,
   * or a camera that stopped on one frame, does). Staff scope: the cap counts photos a candidate cannot read. Throws
   * NoDataKey once the attempt is erased.
   */
  async addPhoto(scope: Scope, photo: PhonePhotoDraft): Promise<PhonePhotoResult> {
    const keys = this.#keys;
    if (keys === null) throw new Error("ContestEyeStore: no data keys to seal the phone's photos with (sealingWith)");
    const ready = await withScope(this.#sql, scope, async (tx) => {
      const link = await tx.query<{ state: EyeLinkState; confirmed_at: string | Date | null }>(
        `SELECT state, confirmed_at FROM contest_eye_links WHERE org_id = $1 AND id = $2 AND attempt_id = $3 AND state IN ${IN_USE}`,
        [scope.orgId, photo.linkId, photo.attemptId],
      );
      if (link[0] === undefined) return "unlinked" as const;
      if (link[0].confirmed_at === null) return "pending" as const;
      const open = await tx.query<{ open: boolean }>(`SELECT ${openAttempt("$1::text", "$2::text")} AS open`, [scope.orgId, photo.attemptId]);
      if (open[0]?.open !== true) return "closed" as const;
      const counted = await tx.query<{ n: number | string }>(`SELECT count(*) AS n FROM proctor_media WHERE org_id = $1 AND attempt_id = $2 AND kind = $3`, [
        scope.orgId,
        photo.attemptId,
        photo.kind,
      ]);
      if (Number(counted[0]?.n ?? 0) >= photo.max) return "limit" as const;
      const wrapped = await tx.query<{ wrapped_key: string | null }>(`SELECT wrapped_key FROM attempt_keys WHERE org_id = $1 AND attempt_id = $2`, [scope.orgId, photo.attemptId]);
      const key = wrapped[0]?.wrapped_key;
      if (key === undefined || key === null) throw new NoDataKey();
      return keys.unwrap(scope.orgId, photo.attemptId, key);
    });
    if (ready === "unlinked" || ready === "pending" || ready === "limit" || ready === "closed") return { kind: ready };

    const id = this.#newId();
    const sha256 = createHash("sha256").update(photo.image).digest("hex");
    const sealed = sealBytes(ready, photo.image, aadOf(photo.attemptId, id));
    const blobs = this.#blobs;
    // The upload happens outside a transaction, so no connection waits on the bucket; the object is in place before
    // the row that names it, and goes to the trash if the pairing ended meanwhile.
    const objectKey = blobs === null ? null : objectKeyOf(scope.orgId, photo.attemptId, id);
    if (blobs !== null && objectKey !== null) await blobs.put(objectKey, sealed);
    return withScope(this.#sql, scope, async (tx): Promise<PhonePhotoResult> => {
      await lockAttempt(tx, scope.orgId, photo.attemptId);
      // Only a pairing the candidate said yes to (paired, or lost and back with this photo); one let go meanwhile takes none.
      const rows = await tx.query<LinkRow & { was: EyeLinkState }>(
        `UPDATE contest_eye_links l
            SET last_photo_at = greatest(l.last_photo_at, $4::timestamptz), state = 'paired'
           FROM (SELECT id, state AS was FROM contest_eye_links WHERE org_id = $1 AND id = $2 AND attempt_id = $3 AND state IN ('paired', 'lost') FOR UPDATE) p
          WHERE l.org_id = $1 AND l.id = p.id
          RETURNING p.was, ${L_COLUMNS}`,
        [scope.orgId, photo.linkId, photo.attemptId, photo.takenAt.toISOString()],
      );
      const row = rows[0];
      if (row === undefined) {
        if (objectKey !== null) await tx.query(`INSERT INTO media_trash (org_id, object_key) VALUES ($1, $2) ON CONFLICT DO NOTHING`, [scope.orgId, objectKey]);
        return { kind: "unlinked" };
      }
      const before =
        photo.kind === "phone"
          ? await tx.query<{ sha256: string }>(`SELECT sha256 FROM proctor_media WHERE org_id = $1 AND attempt_id = $2 AND kind = 'phone' ORDER BY taken_at DESC, id DESC LIMIT 2`, [
              scope.orgId,
              photo.attemptId,
            ])
          : [];
      const frozen = before.length === 2 && before.every((b) => b.sha256.trim() === sha256);
      await tx.query(
        `INSERT INTO proctor_media (org_id, attempt_id, id, kind, taken_at, sha256, sealed, object_key, trigger, bytes, eye_link_id)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
        [scope.orgId, photo.attemptId, id, photo.kind, photo.takenAt.toISOString(), sha256, objectKey === null ? sealed : null, objectKey, photo.trigger, photo.image.length, photo.linkId],
      );
      // Lost, or timed as gone by anything else (changed, never paired, a sweep that looked just before the yes): a
      // photo the candidate's phone sent is the phone watching, so that span ends here.
      const back = row.was === "lost" || (await this.#lostOpen(tx, scope, photo.attemptId));
      if (back) await this.#record(tx, scope, photo.attemptId, "third_eye_back", photo.takenAt, { source: "server", detail: { how: "photo" } });
      if (frozen) {
        await this.#record(tx, scope, photo.attemptId, "frozen_camera", photo.takenAt, {
          source: "server",
          detail: { camera: "phone", photoId: id },
          cap: FROZEN_ROWS,
        });
      }
      return { kind: "added", id, sha256, link: toLink(row, photo.takenAt), back, frozen };
    });
  }

  /** An attempt's phone photos, oldest first, without the images: all its pairings', or one's. Staff scope. */
  async photos(scope: Scope, attemptId: string, linkId?: string): Promise<readonly PhonePhotoRecord[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ id: string; kind: PhonePhotoKind; taken_at: string | Date; eye_link_id: string; trigger: string | null; bytes: number | null }>(
        `SELECT id, kind, taken_at, eye_link_id, trigger, bytes FROM proctor_media
          WHERE org_id = $1 AND attempt_id = $2 AND kind IN ('phone', 'room') AND ($3::text IS NULL OR eye_link_id = $3)
          ORDER BY taken_at, id`,
        [scope.orgId, attemptId, linkId ?? null],
      );
      return rows.map((r) => ({ id: r.id, kind: r.kind, takenAt: iso(r.taken_at), linkId: r.eye_link_id, trigger: r.trigger, bytes: r.bytes }));
    });
  }

  // --- events and the counts the rules read ----------------------------------------------------------------------------

  /**
   * One event of the pairing, from the phone or the server, at the server's time, with its counts (core
   * counterUpdatesOf, applyCounterUpdate). Past `cap` rows of its kind from its source the row is not written, but the
   * counts still are. Returns the event's id, or null when no row was written. Staff scope. (The server's events about
   * where the phone stands are written by the change they follow, in its transaction: confirmEye, revokeEye, addPhoto,
   * markLost, markUnpaired.)
   */
  async recordEvent(scope: Scope, attemptId: string, kind: ProctorEventKindName, at: Date, options: EyeEventOptions): Promise<string | null> {
    return withScope(this.#sql, scope, (tx) => this.#record(tx, scope, attemptId, kind, at, options));
  }

  async #record(tx: SqlExecutor, scope: Scope, attemptId: string, kind: ProctorEventKindName, at: Date, options: EyeEventOptions): Promise<string | null> {
    const id = this.#newId();
    const detail = options.detail === undefined ? null : JSON.stringify(options.detail);
    const rows = await tx.query<{ id: string }>(
      `INSERT INTO proctor_events (org_id, attempt_id, id, kind, at, detail, source)
       SELECT $1, $2, $3, $4, $5, $6::jsonb, $7
        WHERE (SELECT count(*) FROM proctor_events WHERE org_id = $1 AND attempt_id = $2 AND kind = $4 AND source = $7) < $8
       RETURNING id`,
      [scope.orgId, attemptId, id, kind, at.toISOString(), detail, options.source, options.cap ?? 1000],
    );
    const ms = at.getTime();
    for (const update of counterUpdatesOf({ kind, source: options.source, detail: options.detail ?? null })) {
      await tx.query(
        `INSERT INTO proctor_event_counts (org_id, attempt_id, kind, n, away_ms, open_since, first_at, last_at)
         VALUES ($1, $2, $3, 0, 0, NULL, $4, $4) ON CONFLICT (org_id, attempt_id, kind) DO NOTHING`,
        [scope.orgId, attemptId, update.key, at.toISOString()],
      );
      const held = await tx.query<{ n: number; away_ms: string | number; open_since: string | Date | null }>(
        `SELECT n, away_ms, open_since FROM proctor_event_counts WHERE org_id = $1 AND attempt_id = $2 AND kind = $3 FOR UPDATE`,
        [scope.orgId, attemptId, update.key],
      );
      const row = held[0]!;
      const before: EventCount = { n: Number(row.n), awayMs: Number(row.away_ms), openSince: row.open_since === null ? null : new Date(row.open_since).getTime() };
      const after = applyCounterUpdate(before, update, ms);
      await tx.query(
        `UPDATE proctor_event_counts SET n = $4, away_ms = $5, open_since = $6, last_at = greatest(last_at, $7::timestamptz)
          WHERE org_id = $1 AND attempt_id = $2 AND kind = $3`,
        [scope.orgId, attemptId, update.key, after.n, after.awayMs, after.openSince === null ? null : new Date(after.openSince).toISOString(), at.toISOString()],
      );
    }
    return rows[0]?.id ?? null;
  }

  /** Whether a span the rules time is open on this count's key (a phone lost and not back). */
  async spanOpen(scope: Scope, attemptId: string, key: string): Promise<boolean> {
    return withScope(this.#sql, scope, (tx) => this.#spanOpen(tx, scope, attemptId, key));
  }

  async #spanOpen(tx: SqlExecutor, scope: Scope, attemptId: string, key: string): Promise<boolean> {
    const rows = await tx.query<{ open: boolean }>(`SELECT open_since IS NOT NULL AS open FROM proctor_event_counts WHERE org_id = $1 AND attempt_id = $2 AND kind = $3`, [
      scope.orgId,
      attemptId,
      key,
    ]);
    return rows[0]?.open === true;
  }

  /** The attempt is being timed as without a phone (third_eye_lost's span is open). */
  #lostOpen(tx: SqlExecutor, scope: Scope, attemptId: string): Promise<boolean> {
    return this.#spanOpen(tx, scope, attemptId, "third_eye_lost");
  }

  // --- the sweep (§6.6 step 5) ----------------------------------------------------------------------------------------

  async contestOf(scope: Scope, contestId: string): Promise<EyeContest | null> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ exam_id: string; state: string }>(`SELECT exam_id, state FROM exam_contests WHERE org_id = $1 AND id = $2`, [scope.orgId, contestId]);
      return rows[0] === undefined ? null : { examId: rows[0].exam_id, state: rows[0].state };
    });
  }

  /**
   * Paired phones of a contest's open attempts (registered, not withdrawn or disqualified) that sent nothing since
   * `before`: since their last photo, or the candidate's yes if that came later. The sweep marks them lost.
   */
  async silent(scope: Scope, contestId: string, before: Date): Promise<readonly EyeLinkRecord[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<LinkRow>(
        `SELECT ${L_COLUMNS}
           FROM contest_eye_links l
           JOIN contest_registrations r ON r.org_id = l.org_id AND r.attempt_id = l.attempt_id
          WHERE l.org_id = $1 AND r.contest_id = $2 AND r.state = 'registered' AND l.state = 'paired'
            AND ${QUIET_SINCE} < $3
            AND ${openAttempt("l.org_id", "l.attempt_id")}
          ORDER BY l.attempt_id`,
        [scope.orgId, contestId, before.toISOString()],
      );
      return rows.map((r) => toLink(r));
    });
  }

  /**
   * A contest's open attempts with no phone paired (none ever, one claimed and not yet confirmed, or one let go) whose
   * absence is not already being timed: the sweep starts timing it (markUnpaired), so a Maximum contest taken without a
   * phone is seen, and not only one whose phone went quiet. Given `enteredBefore`, only attempts begun (entered, so made)
   * before it: someone who came in late is still going through the lobby's steps, the phone among them, and is not
   * timed for that.
   */
  async unpaired(scope: Scope, contestId: string, enteredBefore?: Date): Promise<readonly string[]> {
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ attempt_id: string }>(
        `SELECT r.attempt_id FROM contest_registrations r
           JOIN attempts a ON a.org_id = r.org_id AND a.id = r.attempt_id
          WHERE r.org_id = $1 AND r.contest_id = $2 AND r.state = 'registered'
            AND ($3::timestamptz IS NULL OR a.created_at < $3)
            AND ${openAttempt("r.org_id", "r.attempt_id")}
            AND NOT EXISTS (SELECT 1 FROM contest_eye_links l WHERE l.org_id = r.org_id AND l.attempt_id = r.attempt_id AND l.state IN ('paired', 'lost'))
            AND NOT EXISTS (SELECT 1 FROM proctor_event_counts c WHERE c.org_id = r.org_id AND c.attempt_id = r.attempt_id
                              AND c.kind = 'third_eye_lost' AND c.open_since IS NOT NULL)
          ORDER BY r.attempt_id`,
        [scope.orgId, contestId, enteredBefore?.toISOString() ?? null],
      );
      return rows.map((r) => r.attempt_id);
    });
  }

  /** As {@link silent}, of these attempts: a job's tests watched at Maximum, which are no contest's (hire-proctoring.ts). */
  async silentOf(scope: Scope, attemptIds: readonly string[], before: Date): Promise<readonly EyeLinkRecord[]> {
    if (attemptIds.length === 0) return [];
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<LinkRow>(
        `SELECT ${L_COLUMNS} FROM contest_eye_links l
          WHERE l.org_id = $1 AND l.attempt_id = ANY($2::text[]) AND l.state = 'paired' AND ${QUIET_SINCE} < $3 ORDER BY l.attempt_id`,
        [scope.orgId, attemptIds, before.toISOString()],
      );
      return rows.map((r) => toLink(r));
    });
  }

  /** As {@link unpaired}, of these attempts, begun before `startedBefore`. */
  async unpairedOf(scope: Scope, attemptIds: readonly string[], startedBefore: Date): Promise<readonly string[]> {
    if (attemptIds.length === 0) return [];
    return withScope(this.#sql, scope, async (tx) => {
      const rows = await tx.query<{ attempt_id: string }>(
        `SELECT h.attempt_id FROM hire_attempt_rules h
          WHERE h.org_id = $1 AND h.attempt_id = ANY($2::text[]) AND h.created_at < $3
            AND NOT EXISTS (SELECT 1 FROM contest_eye_links l WHERE l.org_id = h.org_id AND l.attempt_id = h.attempt_id AND l.state IN ('paired', 'lost'))
            AND NOT EXISTS (SELECT 1 FROM proctor_event_counts c WHERE c.org_id = h.org_id AND c.attempt_id = h.attempt_id
                              AND c.kind = 'third_eye_lost' AND c.open_since IS NOT NULL)
          ORDER BY h.attempt_id`,
        [scope.orgId, attemptIds, startedBefore.toISOString()],
      );
      return rows.map((r) => r.attempt_id);
    });
  }

  /**
   * A paired phone that went quiet since `before` becomes lost, with third_eye_lost from the server at `at`, timed
   * from when it went quiet (its last photo, or the yes if later). False if it no longer is one: a photo came, or it
   * was let go, since the sweep looked.
   */
  async markLost(scope: Scope, linkId: string, before: Date, at: Date): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      const of = await tx.query<{ attempt_id: string }>(`SELECT attempt_id FROM contest_eye_links WHERE org_id = $1 AND id = $2`, [scope.orgId, linkId]);
      const attemptId = of[0]?.attempt_id;
      if (attemptId === undefined) return false;
      await lockAttempt(tx, scope.orgId, attemptId);
      const rows = await tx.query<{ quiet_since: string | Date }>(
        `UPDATE contest_eye_links l SET state = 'lost' WHERE l.org_id = $1 AND l.id = $2 AND l.state = 'paired' AND ${QUIET_SINCE} < $3
          RETURNING ${QUIET_SINCE} AS quiet_since`,
        [scope.orgId, linkId, before.toISOString()],
      );
      const quiet = rows[0];
      if (quiet === undefined) return false;
      const gapMs = Math.max(0, at.getTime() - new Date(quiet.quiet_since).getTime());
      await this.#record(tx, scope, attemptId, "third_eye_lost", at, { source: "server", detail: { gapMs, reason: "silent" } });
      return true;
    });
  }

  /**
   * Start timing an attempt as without a phone (third_eye_lost from the server, `none`), if it still is one when
   * looked at again under its lock: open, no phone paired or lost, not already timed. False otherwise (the candidate
   * said yes since the sweep looked, or the attempt closed).
   */
  async markUnpaired(scope: Scope, attemptId: string, at: Date): Promise<boolean> {
    return withScope(this.#sql, scope, async (tx) => {
      await lockAttempt(tx, scope.orgId, attemptId);
      const still = await tx.query<{ yes: boolean }>(
        `SELECT ${openAttempt("$1::text", "$2::text")}
                AND NOT EXISTS (SELECT 1 FROM contest_eye_links l WHERE l.org_id = $1 AND l.attempt_id = $2 AND l.state IN ('paired', 'lost')) AS yes`,
        [scope.orgId, attemptId],
      );
      if (still[0]?.yes !== true || (await this.#lostOpen(tx, scope, attemptId))) return false;
      await this.#record(tx, scope, attemptId, "third_eye_lost", at, { source: "server", detail: { reason: "none" } });
      return true;
    });
  }
}
