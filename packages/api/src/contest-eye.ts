import { createHash, createHmac, randomInt } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import qrcode from "qrcode-generator";
import { PHONE_EVENTS, attemptId as toAttemptId, examId as toExamId, orgId as toOrgId, type AttemptId, type OrgId, type ProctoringPolicy, type Timestamp } from "@parikshaa/core";
import {
  candidateScope,
  staffScope,
  type ContestEyeStore,
  type EyeLinkRecord,
  type EyeLinkState,
  type LedgerStore,
  type PhonePhotoKind,
} from "@parikshaa/store";
import { ContestError } from "./contest-errors.js";
import type { CandidateAccess, ExamService } from "./service.js";

/**
 * The phone "third eye" of a Maximum contest (docs/learn/CONTEST.md §6.6, §5.2 #75-#79, #86, #87; lane C7).
 *
 * 1. In the lobby the laptop asks for a code: four characters of the organisation's public ID and ten random ones
 *    (Crockford's base 32, about 50 bits), for five minutes, once, for this attempt alone, with a QR of the phone's
 *    link. Only the code's keyed hash is kept.
 * 2. The phone opens `/eye/<code>` and claims it: the code is the proof. It gets a token of its own (audience
 *    `parikshaa-eye`) for this attempt's pairing, until an hour after the attempt's end.
 * 3. The laptop asks the candidate whether the phone it names ("Chrome on Android") is theirs. Yes: paired,
 *    third_eye_paired, and from then on the phone's photos are taken. No: the pairing is revoked; a new code may be
 *    made. Before the yes the server keeps no photo of the phone's (409 eye_pending: the phone holds it and asks the
 *    candidate to say yes first), so a code read off someone's screen pairs nothing, and leaves nothing, they did not
 *    agree to.
 * 4. The phone sends a photo of the desk at the contest's interval (and four of the room before the start), timed by
 *    the server, and three kinds of event about itself (its camera stopping or starting, going to the background). A
 *    desk photo the same, byte for byte, as the two before it is frozen_camera from the server: a picture sent again
 *    and again (a loop of different recorded pictures is not caught this way).
 * 5. The sweep (contest-sweep.ts, lane C1b, runs {@link EyeService.sweepHook} each tick) marks a paired phone lost when
 *    nothing came for a minute (two intervals, if longer), third_eye_lost from the server; its next photo brings it
 *    back, third_eye_back. A live contest's attempt with no phone paired is timed as lost too, once it has been in
 *    the contest {@link EYE_PAIR_GRACE_MS} (a late entrant goes through the lobby's steps first).
 *
 * None of this decides anything: what the phone saw and when it went quiet are observations a reviewer reads, as the
 * integrity rules (core integrity.ts, third_eye) bring them to one.
 */

/** Crockford's base 32: no I, L, O or U, so a code reads aloud and copies without mistakes. */
export const EYE_CODE_ALPHABET = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
/** How many random characters follow the organisation's four: 50 bits, past guessing in five minutes. */
export const EYE_CODE_RANDOM = 10;
/** A code lasts five minutes (0092 allows ten at most). */
export const EYE_CODE_TTL_MS = 5 * 60_000;
/** A phone silent this long (or two of its intervals, if longer) is lost (§6.6 step 5). */
export const EYE_LOST_AFTER_MS = 60_000;
/**
 * An attempt with no phone paired is timed as without one only once it is this old: someone who enters late (up to the
 * contest's late entry) goes through the lobby's steps, the phone's among them, after the start, and is not counted
 * for that. Someone in the lobby before the start had their time there.
 */
export const EYE_PAIR_GRACE_MS = 5 * 60_000;
/** The phone's token lasts until this long after the attempt's end. */
export const EYE_TOKEN_GRACE_MS = 60 * 60_000;
/** A desk photo, and a room photo, at most (§5.3); and how many room photos. */
export const PHONE_PHOTO_BYTES = 250_000;
export const ROOM_PHOTO_BYTES = 400_000;
export const ROOM_PHOTOS = 8;
/** A photo the phone took this much before it arrived was held while it was offline: kept as `queued`. */
export const QUEUED_AFTER_MS = 45_000;
/** Most rows of each of the phone's kinds of event an attempt keeps; the counts go on past it (§5.3). */
export const PHONE_EVENT_CAP = 300;
/**
 * How long what an attempt's photos and events need of it (its policy, its end) is kept between photos: reading it
 * loads the attempt's whole ledger, and 2,000 phones send a photo every 30 s. An attempt that looks closed on what was
 * kept is asked again before the phone is refused, so an extension or a reopen is never missed; one closed since may
 * take a photo or two more, which is harmless.
 */
const CONTEXT_KEEP_MS = 60_000;
const POLICY_KEEP_MS = 60_000;

const CODE_BODY = new RegExp(`^[${EYE_CODE_ALPHABET}]{${4 + EYE_CODE_RANDOM}}$`);

/**
 * The phone's one-time codes: made with the organisation's four characters in front, read back however a person typed
 * them (case, dashes, spaces, an O for a zero or an I or L for a one), and kept only as an HMAC under a key derived
 * from the server's secret, so the table alone cannot be searched for one.
 */
export class EyeCodes {
  readonly #key: Buffer;

  constructor(secret: string) {
    if (secret.length < 32) throw new Error("The server secret must be at least 32 characters");
    this.#key = createHmac("sha256", secret).update("parikshaa-eye-codes").digest();
  }

  /** A new code for an organisation's prefix, as shown (`ABCD-EFGHJ-KMNPQ`). */
  make(prefix: string): string {
    let body = "";
    for (let i = 0; i < EYE_CODE_RANDOM; i += 1) body += EYE_CODE_ALPHABET[randomInt(EYE_CODE_ALPHABET.length)];
    return EyeCodes.display(`${prefix}${body}`);
  }

  /** The code as a person may have typed it, to its fourteen characters; null if it cannot be one. */
  static normalize(input: string): string | null {
    const plain = EyeCodes.#plain(input);
    return CODE_BODY.test(plain) ? plain : null;
  }

  /** The organisation's four characters as the code was typed, even one that cannot be a code: the claims' limit key. */
  static prefix(input: string): string {
    return EyeCodes.#plain(input).slice(0, 4);
  }

  static #plain(input: string): string {
    return input
      .toUpperCase()
      .replace(/[\s-]/g, "")
      .replace(/O/g, "0")
      .replace(/[IL]/g, "1");
  }

  /** As shown and typed: the organisation's four, then two groups of five. */
  static display(normalized: string): string {
    return `${normalized.slice(0, 4)}-${normalized.slice(4, 9)}-${normalized.slice(9)}`;
  }

  /** The key a normalized code is kept and found under (contest_eye_links.code_hash). */
  hash(normalized: string): string {
    return createHmac("sha256", this.#key).update(normalized).digest("hex");
  }
}

/** What a phone's token grants: one pairing of one attempt. */
export interface EyeClaims {
  readonly orgId: OrgId;
  readonly attemptId: AttemptId;
  readonly linkId: string;
}

const EYE_ISSUER = "parikshaa";
const EYE_AUDIENCE = "parikshaa-eye";

/** The phone's token: signed with a key of its own, for an audience no attempt or staff route accepts. */
export class EyeTokens {
  readonly #key: Uint8Array;
  readonly #now: () => Timestamp;

  /** `now`: the clock its expiry is set and read by (the service's). */
  constructor(secret: string, now: () => Timestamp = () => Date.now()) {
    if (secret.length < 32) throw new Error("The server secret must be at least 32 characters");
    this.#key = new Uint8Array(createHmac("sha256", secret).update("parikshaa-eye-tokens").digest());
    this.#now = now;
  }

  async issue(claims: EyeClaims, expiresAt: Timestamp): Promise<string> {
    return new SignJWT({ orgId: claims.orgId, attemptId: claims.attemptId, linkId: claims.linkId })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuer(EYE_ISSUER)
      .setAudience(EYE_AUDIENCE)
      .setIssuedAt(Math.floor(this.#now() / 1000))
      .setExpirationTime(Math.floor(expiresAt / 1000))
      .sign(this.#key);
  }

  /** The pairing a token names; null for one this server did not issue, or past its time. */
  async verify(token: string): Promise<EyeClaims | null> {
    try {
      const { payload } = await jwtVerify(token, this.#key, { issuer: EYE_ISSUER, audience: EYE_AUDIENCE, currentDate: new Date(this.#now()) });
      const { orgId: o, attemptId: a, linkId: l } = payload;
      if (typeof o !== "string" || typeof a !== "string" || typeof l !== "string") return null;
      return { orgId: toOrgId(o), attemptId: toAttemptId(a), linkId: l };
    } catch {
      return null;
    }
  }
}

/** The phone's browser as a person reads it: "Chrome on Android", "Safari on iPhone". At most 80 characters. */
export function phoneLabel(userAgent: string | undefined): string {
  const ua = userAgent ?? "";
  const browser = /SamsungBrowser\//.test(ua)
    ? "Samsung Internet"
    : /EdgA?\/|EdgiOS\//.test(ua)
      ? "Edge"
      : /OPR\/|OPiOS\//.test(ua)
        ? "Opera"
        : /Firefox\/|FxiOS\//.test(ua)
          ? "Firefox"
          : /Chrome\/|CriOS\//.test(ua)
            ? "Chrome"
            : /Safari\//.test(ua)
              ? "Safari"
              : "A browser";
  const device = /iPhone/.test(ua)
    ? "iPhone"
    : /iPad/.test(ua)
      ? "iPad"
      : /Android/.test(ua)
        ? "Android"
        : /CrOS/.test(ua)
          ? "a Chromebook"
          : /Windows/.test(ua)
            ? "Windows"
            : /Macintosh|Mac OS X/.test(ua)
              ? "a Mac"
              : /Linux/.test(ua)
                ? "Linux"
                : "an unknown device";
  return `${browser} on ${device}`.slice(0, 80);
}

/**
 * Whether a phone's label names a phone or a tablet: a second tab on the laptop, paired as "the phone", would show the
 * laptop's own camera again, so its pairing says so for a reviewer.
 */
export const isHandheld = (label: string): boolean => / on (Android|iPhone|iPad)$/.test(label);

/** A QR code's rows, "1" dark and "0" light, for the laptop to draw (the web client takes no QR library). */
export function qrModules(text: string): { readonly size: number; readonly modules: readonly string[] } {
  const qr = qrcode(0, "M");
  qr.addData(text);
  qr.make();
  const size = qr.getModuleCount();
  const modules: string[] = [];
  for (let row = 0; row < size; row += 1) {
    let line = "";
    for (let column = 0; column < size; column += 1) line += qr.isDark(row, column) ? "1" : "0";
    modules.push(line);
  }
  return { size, modules };
}

const sha256 = (value: string) => createHash("sha256").update(value).digest("hex");

/** A photo the phone sent: a JPEG, of no more than its kind may weigh. */
function decodePhoto(base64: string, kind: PhonePhotoKind): Buffer {
  const image = Buffer.from(base64.replace(/^data:image\/jpeg;base64,/, ""), "base64");
  if (!(image.length > 3 && image[0] === 0xff && image[1] === 0xd8 && image[2] === 0xff)) {
    throw new ContestError(422, "invalid_photo", "That is not a JPEG photo");
  }
  const max = kind === "room" ? ROOM_PHOTO_BYTES : PHONE_PHOTO_BYTES;
  if (image.length > max) throw new ContestError(413, "photo_too_large", `A ${kind === "room" ? "room" : "desk"} photo may be at most ${Math.round(max / 1000)} KB`);
  return image;
}

/** Where the phone stands, as the laptop's beat and the attempt's view show it (contest-schemas eyeStatus). */
export interface EyeStatusView {
  readonly state: "none" | EyeLinkState;
  readonly phoneLabel: string | null;
  readonly lastPhotoAt: string | null;
}

/** What the laptop is told on `GET /attempts/me/eye` and after confirming (contest-schemas eyeStateResponse). */
export interface EyeStateView extends EyeStatusView {
  readonly required: boolean;
  readonly claimedAt: string | null;
  readonly confirmedAt: string | null;
  readonly expiresAt: string | null;
}

/** The phone as staff see it in a candidate's drawer (contest-schemas contestCandidateResponse.eye). */
export interface EyeStaffView {
  readonly state: "none" | EyeLinkState;
  readonly phoneLabel: string | null;
  readonly claimedAt: string | null;
  readonly confirmedAt: string | null;
  readonly lastPhotoAt: string | null;
}

export interface EyeLinkView {
  readonly code: string;
  readonly url: string;
  readonly expiresAt: string;
  readonly qr: { readonly size: number; readonly modules: readonly string[] };
}

export interface EyeClaimView {
  readonly eyeToken: string;
  readonly everySeconds: number;
  readonly endsAt: string;
  readonly title: string;
  /** For a job's test rather than a contest: the phone's page says so. */
  readonly test?: true;
}

/** What the phone's routes need of an attempt: its exam's title and proctoring, how long it lasts, where it stands. */
interface AttemptContext {
  readonly state: string;
  readonly expiresAt: Timestamp;
  readonly title: string;
  readonly durationMs: number;
  readonly policy: ProctoringPolicy | null;
  readonly test: boolean;
}

export interface EyeServiceOptions {
  /** Able to seal photos (ContestEyeStore.sealingWith). */
  readonly store: ContestEyeStore;
  readonly exams: ExamService;
  readonly ledger: LedgerStore;
  /** The server's secret: the codes' HMAC key and the phone's token key derive from it. */
  readonly secret: string;
  /** Where the web app is: the phone's link is `${publicUrl}/eye/<code>`. */
  readonly publicUrl: string;
  readonly now?: () => Timestamp;
  readonly newId?: () => string;
}

export class EyeService {
  readonly #store: ContestEyeStore;
  readonly #exams: ExamService;
  readonly #ledger: LedgerStore;
  readonly #codes: EyeCodes;
  readonly #tokens: EyeTokens;
  readonly #publicUrl: string;
  readonly #now: () => Timestamp;
  readonly #newId: () => string;
  readonly #contexts = new Map<string, { readonly at: number; readonly context: AttemptContext }>();
  readonly #policies = new Map<string, { readonly at: number; readonly policy: ProctoringPolicy | null }>();

  constructor(options: EyeServiceOptions) {
    this.#store = options.store;
    this.#exams = options.exams;
    this.#ledger = options.ledger;
    this.#now = options.now ?? (() => Date.now());
    this.#codes = new EyeCodes(options.secret);
    this.#tokens = new EyeTokens(options.secret, this.#now);
    this.#publicUrl = options.publicUrl.replace(/\/$/, "");
    this.#newId = options.newId ?? (() => crypto.randomUUID());
  }

  /** The attempt's exam and where it stands: asked afresh, or (for the phone's photos and events) kept a little while. */
  async #context(access: CandidateAccess, fresh: boolean): Promise<AttemptContext> {
    const key = `${access.orgId}/${access.attemptId}`;
    const now = this.#now();
    const kept = this.#contexts.get(key);
    if (!fresh && kept !== undefined && now - kept.at < CONTEXT_KEEP_MS) return kept.context;
    const state = await this.#exams.candidateState(access);
    const context: AttemptContext = {
      state: state.state,
      expiresAt: state.expiresAt,
      title: state.exam.title,
      durationMs: state.exam.durationMs,
      policy: state.exam.proctoring,
      test: state.exam.level !== undefined,
    };
    if (this.#contexts.size > 20_000) this.#contexts.clear();
    this.#contexts.set(key, { at: now, context });
    return context;
  }

  /** The attempt is open, and its contest has a phone camera: what the laptop's pairing routes ask first. */
  async #open(access: CandidateAccess, fresh = true): Promise<{ readonly context: AttemptContext; readonly everySeconds: number }> {
    const closed = (c: AttemptContext) => c.state !== "in_progress" || this.#now() > c.expiresAt;
    let context = await this.#context(access, fresh);
    const everySeconds = context.policy?.thirdEye?.everySeconds ?? null;
    if (everySeconds === null) throw new ContestError(409, "no_phone_camera", "This contest does not use a phone camera");
    // What was kept may be from before an extension or a reopen: the phone stops for good on this answer.
    if (!fresh && closed(context)) context = await this.#context(access, true);
    if (closed(context)) throw new ContestError(409, "attempt_closed", "This attempt has closed");
    return { context, everySeconds };
  }

  async #audit(orgId: OrgId, attemptId: AttemptId, action: string, detail: Record<string, unknown>): Promise<void> {
    await this.#ledger.appendAudit(staffScope(orgId), { actorKind: "system", actorId: null, action, target: attemptId, detail: { by: "candidate", ...detail } });
  }

  // --- the laptop (§5.2 #75, #76, #86, #87) ----------------------------------------------------------------------------

  /** A code for the phone, with its link and QR. 409 eye_in_use while a phone is claimed, paired or lost. */
  async createLink(access: CandidateAccess): Promise<EyeLinkView> {
    await this.#open(access);
    const prefix = await this.#store.organisationPrefix(access.orgId);
    if (prefix === null) throw new Error(`Organisation ${access.orgId} has no public ID for a phone's code`);
    const created = new Date(this.#now());
    for (let tries = 0; ; tries += 1) {
      const code = this.#codes.make(prefix);
      const normalized = EyeCodes.normalize(code)!;
      try {
        const made = await this.#store.createEyeLink(candidateScope(access.orgId, access.attemptId), {
          id: this.#newId(),
          attemptId: access.attemptId,
          codeHash: this.#codes.hash(normalized),
          createdAt: created,
          expiresAt: new Date(created.getTime() + EYE_CODE_TTL_MS),
        });
        if ("inUse" in made) {
          throw new ContestError(409, "eye_in_use", "A phone is already linked: say whether it is yours, or change phone first");
        }
        const url = `${this.#publicUrl}/eye/${code}`;
        return { code, url, expiresAt: made.link.expiresAt, qr: qrModules(url) };
      } catch (error) {
        // Two codes alike (one in 2^50): another one.
        if (tries < 3 && (error as { code?: string }).code === "23505") continue;
        throw error;
      }
    }
  }

  /** Where the phone stands, for the laptop's lobby. */
  async state(access: CandidateAccess): Promise<EyeStateView> {
    const context = await this.#context(access, false);
    const link = await this.#store.eyeState(candidateScope(access.orgId, access.attemptId), access.attemptId, new Date(this.#now()));
    return { ...stateView(link), required: (context.policy?.thirdEye ?? null) !== null };
  }

  /**
   * The candidate says whether the phone that claimed the code is theirs (§6.6 step 3). Yes: paired, its photos are
   * taken from now on, third_eye_paired; and if the attempt was being timed as without a phone, it is back (the store
   * writes both with the change). No: revoked. 409 no_phone_waiting when no phone claimed a code.
   */
  async confirm(access: CandidateAccess, yes: boolean): Promise<EyeStateView> {
    const { context } = await this.#open(access);
    const at = new Date(this.#now());
    const scope = staffScope(access.orgId);
    const done = await this.#store.confirmEye(scope, access.attemptId, yes, at, (link) => {
      const phone = link.phoneLabel ?? "";
      return { phone: phone.slice(0, 80), handheld: isHandheld(phone) };
    });
    if (done === null) throw new ContestError(409, "no_phone_waiting", "No phone is waiting to be confirmed: show the code to your phone first");
    const label = done.link.phoneLabel ?? "";
    await this.#audit(access.orgId, access.attemptId, yes ? "contest.eye_paired" : "contest.eye_refused", { linkId: done.link.id, phone: label, photosDeleted: done.photosDeleted });
    return { ...stateView(done.link), required: (context.policy?.thirdEye ?? null) !== null };
  }

  /**
   * "Change phone" (§5.2 #87): the phone in use is let go, so a new code pairs another. A phone that was watching goes
   * on the record as gone (third_eye_lost, `changed`, written by the store with the change) until another is paired.
   */
  async drop(access: CandidateAccess): Promise<void> {
    const at = new Date(this.#now());
    const dropped = await this.#store.revokeEye(staffScope(access.orgId), access.attemptId, at);
    if (dropped === null) return;
    await this.#audit(access.orgId, access.attemptId, "contest.eye_changed", { linkId: dropped.link.id, was: dropped.was, phone: dropped.link.phoneLabel, photosDeleted: dropped.photosDeleted });
  }

  // --- the phone (§5.2 #77-#79) ----------------------------------------------------------------------------------------

  /**
   * A phone claims a code (§6.6 step 2). A code that is wrong, used, late, or for an attempt that closed answers the
   * same 404 invalid_code, so a guess learns nothing. The phone's token, for this pairing, lasts until an hour after
   * the attempt's end. The same phone (its device id) claiming the same code again within its five minutes is given
   * its pairing back, with a new token: a phone on a poor connection that never heard the first answer asks again.
   */
  async claim(code: string, deviceId: string, userAgent: string | undefined): Promise<EyeClaimView> {
    const invalid = () => new ContestError(404, "invalid_code", "That code is not one to pair a phone with: ask the laptop for a new one");
    const normalized = EyeCodes.normalize(code);
    if (normalized === null) throw invalid();
    const hash = this.#codes.hash(normalized);
    const phoneHash = sha256(deviceId);
    const at = new Date(this.#now());
    for (const org of await this.#store.organisationsByPrefix(normalized.slice(0, 4))) {
      const orgId = toOrgId(org);
      const scope = staffScope(orgId);
      const found = await this.#store.waiting(scope, hash, at, phoneHash);
      if (found === null) continue;
      const access = { orgId, attemptId: toAttemptId(found.attemptId) };
      let open: { readonly context: AttemptContext; readonly everySeconds: number };
      try {
        open = await this.#open(access);
      } catch (error) {
        if (error instanceof ContestError) throw invalid();
        throw error;
      }
      const ua = userAgent ?? "";
      let link: EyeLinkRecord | null = found;
      if (found.state === "waiting") {
        link = await this.#store.claimEyeLink(scope, found.id, { hash: phoneHash, uaHash: sha256(ua).slice(0, 16), label: phoneLabel(ua) }, at);
        // Not won: another claim was first. If it was this phone's own (its retry crossed the first), it is the same.
        if (link === null) {
          const again = await this.#store.waiting(scope, hash, at, phoneHash);
          link = again !== null && again.state !== "waiting" ? again : null;
        }
      }
      if (link === null) throw invalid();
      const eyeToken = await this.#tokens.issue({ ...access, linkId: link.id }, open.context.expiresAt + EYE_TOKEN_GRACE_MS);
      return { eyeToken, everySeconds: open.everySeconds, endsAt: new Date(open.context.expiresAt).toISOString(), title: open.context.title, ...(open.context.test ? { test: true as const } : {}) };
    }
    throw invalid();
  }

  /** The pairing a phone's token names; null: not a token of ours (401). */
  verify(token: string): Promise<EyeClaims | null> {
    return this.#tokens.verify(token);
  }

  /**
   * A photo from the phone (§5.2 #78): of the desk at the contest's interval, or of the room (eight at most). Timed on
   * arrival by the server; a photo the phone held while offline is kept as `queued`, so its time is read as when it
   * came. Before the candidate's yes nothing is kept: 409 eye_pending, and the phone holds it (a room photo is taken
   * again once they have said yes). On a pairing that ended, 409 eye_unlinked. The store records what a photo shows
   * of where the phone stands: back after a gap, or the same picture again and again (frozen_camera).
   */
  async photo(claims: EyeClaims, body: { readonly image: string; readonly kind: PhonePhotoKind; readonly clientAt?: number | undefined }): Promise<void> {
    const access = { orgId: claims.orgId, attemptId: claims.attemptId };
    const { context, everySeconds } = await this.#open(access, false);
    const image = decodePhoto(body.image, body.kind);
    const now = this.#now();
    const queued = body.clientAt !== undefined && now - body.clientAt > QUEUED_AFTER_MS;
    const max = body.kind === "room" ? ROOM_PHOTOS : 2 * Math.ceil(context.durationMs / 1000 / everySeconds) + 10;
    const scope = staffScope(claims.orgId);
    const added = await this.#store.addPhoto(scope, {
      linkId: claims.linkId,
      attemptId: claims.attemptId,
      kind: body.kind,
      image,
      takenAt: new Date(now),
      trigger: body.kind === "room" ? "room_scan" : queued ? "queued" : "interval",
      max,
    });
    if (added.kind === "closed") throw new ContestError(409, "attempt_closed", "This attempt has closed");
    if (added.kind === "unlinked") throw new ContestError(409, "eye_unlinked", "This phone is no longer linked to the contest: pair it again from the laptop");
    if (added.kind === "pending") {
      throw new ContestError(409, "eye_pending", "On the laptop, say yes, this phone is yours: its photos are taken only after that");
    }
    // A third phone after two room scans skips the room, and goes on to watch the desk.
    if (added.kind === "limit" && body.kind === "room") throw new ContestError(409, "room_photos_full", "The room has been photographed as often as a contest keeps: carry on");
    if (added.kind === "limit") throw new ContestError(409, "too_many_photos", "This phone has sent all the photos this contest takes");
  }

  /**
   * What the phone saw happen to itself (§5.2 #79): kept as camera_off, camera_on and tab_hidden from the phone,
   * counted under their own keys. Only once the candidate said the phone is theirs: before that they are not recorded.
   */
  async events(claims: EyeClaims, kinds: readonly (keyof typeof PHONE_EVENTS)[]): Promise<void> {
    await this.#open({ orgId: claims.orgId, attemptId: claims.attemptId }, false);
    const scope = staffScope(claims.orgId);
    const at = new Date(this.#now());
    const link = await this.#store.link(scope, claims.linkId, at);
    if (link === null || link.attemptId !== claims.attemptId || (link.state !== "paired" && link.state !== "lost" && link.state !== "claimed")) {
      throw new ContestError(409, "eye_unlinked", "This phone is no longer linked to the contest: pair it again from the laptop");
    }
    if (link.confirmedAt === null) return;
    for (const kind of kinds) await this.#store.recordEvent(scope, claims.attemptId, PHONE_EVENTS[kind], at, { source: "phone", cap: PHONE_EVENT_CAP });
  }

  // --- for the beat, the attempt's view and the console (lanes C1a, C1b) --------------------------------------------------

  /** Where an attempt's phone stands, for the laptop's beat and the attempt's view. */
  async status(orgId: OrgId, attemptId: AttemptId): Promise<EyeStatusView> {
    const { state, phoneLabel: label, lastPhotoAt } = stateView(await this.#store.eyeState(staffScope(orgId), attemptId, new Date(this.#now())));
    return { state, phoneLabel: label, lastPhotoAt };
  }

  /** An attempt's phone as a candidate's drawer shows it; null: none was ever linked. */
  async staffView(orgId: OrgId, attemptId: AttemptId): Promise<EyeStaffView | null> {
    const link = await this.#store.eyeState(staffScope(orgId), attemptId, new Date(this.#now()));
    if (link === null) return null;
    return { state: link.state, phoneLabel: link.phoneLabel, claimedAt: link.claimedAt, confirmedAt: link.confirmedAt, lastPhotoAt: link.lastPhotoAt };
  }

  // --- the sweep (§6.6 step 5; contest-sweep.ts calls it for each live contest) ----------------------------------------------

  /**
   * One pass over a live contest whose policy has a phone camera, at `at` (the sweep's tick; the service's clock if
   * not given): each paired phone quiet for a minute (or two of its intervals) is marked lost, third_eye_lost from the
   * server with how long it had been quiet (since its last photo, or the yes if later); each open attempt with no
   * phone paired, in the contest {@link EYE_PAIR_GRACE_MS} or more, starts being timed the same way. Each is looked at
   * again under the attempt's lock as it is written, so a yes or a photo that came meanwhile wins. Returns how many of
   * each.
   */
  async sweep(orgId: OrgId, contestId: string, at?: Timestamp): Promise<{ readonly lost: number; readonly unpaired: number }> {
    const scope = staffScope(orgId);
    const contest = await this.#store.contestOf(scope, contestId);
    if (contest === null || contest.state !== "live") return { lost: 0, unpaired: 0 };
    const everySeconds = (await this.#policy(orgId, contest.examId))?.thirdEye?.everySeconds ?? null;
    if (everySeconds === null) return { lost: 0, unpaired: 0 };
    const now = at ?? this.#now();
    const before = new Date(now - Math.max(EYE_LOST_AFTER_MS, 2 * everySeconds * 1000));
    let lost = 0;
    for (const link of await this.#store.silent(scope, contestId, before)) {
      if (await this.#store.markLost(scope, link.id, before, new Date(now))) lost += 1;
    }
    let unpaired = 0;
    for (const attempt of await this.#store.unpaired(scope, contestId, new Date(now - EYE_PAIR_GRACE_MS))) {
      if (await this.#store.markUnpaired(scope, attempt, new Date(now))) unpaired += 1;
    }
    return { lost, unpaired };
  }

  /**
   * {@link sweep}'s pass over a job's tests watched at Maximum (hire-proctoring.ts), which are no contest's: the same
   * silence and the same grace. `still`: asked before one is written of, so a test whose time is up is left alone.
   */
  async sweepAttempts(orgId: OrgId, attemptIds: readonly string[], everySeconds: number, now: Timestamp, still: (attemptId: string) => Promise<boolean>): Promise<number> {
    const scope = staffScope(orgId);
    const before = new Date(now - Math.max(EYE_LOST_AFTER_MS, 2 * everySeconds * 1000));
    let marked = 0;
    for (const link of await this.#store.silentOf(scope, attemptIds, before)) {
      if ((await still(link.attemptId)) && (await this.#store.markLost(scope, link.id, before, new Date(now)))) marked += 1;
    }
    for (const attempt of await this.#store.unpairedOf(scope, attemptIds, new Date(now - EYE_PAIR_GRACE_MS))) {
      if ((await still(attempt)) && (await this.#store.markUnpaired(scope, attempt, new Date(now)))) marked += 1;
    }
    return marked;
  }

  /**
   * The phone's part of the contest sweep's tick, in the shape of C1b's SweepHook.live (contest-sweep.ts): registered
   * with `sweep.use(eye.sweepHook())` where the sweep is built (contest-wiring.ts), it looks at each live contest's
   * phones every tick, at the tick's time.
   */
  sweepHook(): {
    readonly name: string;
    live(orgId: OrgId, contest: { readonly id: string }, attemptIds?: readonly string[], now?: Timestamp): Promise<void>;
  } {
    return {
      name: "third_eye",
      live: async (orgId, contest, _attemptIds, now) => {
        await this.sweep(orgId, contest.id, now);
      },
    };
  }

  async #policy(orgId: OrgId, examId: string): Promise<ProctoringPolicy | null> {
    const key = `${orgId}/${examId}`;
    const now = this.#now();
    const kept = this.#policies.get(key);
    if (kept !== undefined && now - kept.at < POLICY_KEEP_MS) return kept.policy;
    const exam = await this.#ledger.loadExam(staffScope(orgId), toExamId(examId));
    const policy = exam?.policy.proctoring ?? null;
    if (this.#policies.size > 5_000) this.#policies.clear();
    this.#policies.set(key, { at: now, policy });
    return policy;
  }
}

function stateView(link: EyeLinkRecord | null): Omit<EyeStateView, "required"> {
  if (link === null) return { state: "none", phoneLabel: null, lastPhotoAt: null, claimedAt: null, confirmedAt: null, expiresAt: null };
  return {
    state: link.state,
    phoneLabel: link.phoneLabel,
    lastPhotoAt: link.lastPhotoAt,
    claimedAt: link.claimedAt,
    confirmedAt: link.confirmedAt,
    expiresAt: link.state === "waiting" || link.state === "expired" ? link.expiresAt : null,
  };
}
