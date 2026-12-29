import { createHash, createHmac } from "node:crypto";
import { BEAT_EVERY_MS, LOCK_STALE_MS, examId as toExamId, orgId as toOrgId, type OrgId } from "@parikshaa/core";
import { openBytes, sealBytes, staffScope, type ContestLiveStore, type DataKeys, type DeviceClaim, type LiveContest, type OriginNote } from "@parikshaa/store";
import type { AttemptClaims } from "./auth.js";
import { ContestError } from "./contest-errors.js";
import type { ProctorService } from "./proctoring.js";
import type { AttemptSessionLock } from "./server.js";

/**
 * One contest attempt, one device at a time (docs/learn/CONTEST.md §5.9; lane C1b).
 *
 * Each contest tab makes a random device id and sends it with every attempt request (`x-parikshaa-device`); the
 * server keeps only its SHA-256. Entering claims the attempt for that device: another tab or device then gets 409
 * device_in_use, until it asks to take over (the old one is refused from then, 409 session_superseded) or the first
 * has gone silent for three beats. A disqualified registration is refused at once (403).
 *
 * What this stops, plainly: opening the contest by mistake, or on purpose, in a second tab or on a second device.
 * What it does not: the attempt token and the device id copied to another device together. That is only caught when
 * the copy runs from another address or browser, the same id going back and forth between two places within a beat
 * (device_cloned, for a person to look at); from the same Wi-Fi and the same browser version it is not seen at all.
 *
 * Every attempt that is not a contest's goes on at once (the exam's contest is looked up once a minute). Each process
 * keeps an attempt's active device, and the place the database last had it ask from, for {@link FACTS_KEEP_MS}: between
 * two processes a takeover, or a request from the other place, is seen within that.
 */

/** How long a process keeps an attempt's registration state and active device: a takeover elsewhere is seen within it. */
export const FACTS_KEEP_MS = 5_000;
/** How long a process keeps whether an exam is a contest's. */
const CONTEST_KEEP_MS = 60_000;
/** One device_cloned per attempt in this long: a copy running beside the original would record one at every request. */
const CLONED_EVERY_MS = 60_000;
/** The places a device ran from, kept sealed: the latest so many. */
const ORIGINS_KEPT = 20;

const DEVICE_ID = /^[A-Za-z0-9_-]{8,64}$/;

/** The device id as the server keeps it. */
export const deviceHash = (deviceId: string): string => createHash("sha256").update(deviceId).digest("hex");

/** A place a device ran from, as sealed under the attempt's key (§6.1): for a reviewer, erased with the attempt. */
export interface Origin {
  readonly ip: string;
  readonly userAgent: string;
  readonly at: string;
}

type Refusal = { readonly status: 403 | 409; readonly error: string; readonly message: string };

export interface SessionLockOptions {
  readonly live: ContestLiveStore;
  /** Where the lock's own observations go: session_takeover, device_changed, device_cloned, network_changed. */
  readonly proctoring: ProctorService;
  /** Opens each attempt's data key, to seal the address and browser under it. */
  readonly keys: DataKeys;
  /** The server's secret: the address is kept as an HMAC under a key derived from it, as ProxyService keeps it. */
  readonly secret: string;
  readonly now?: () => number;
}

export class SessionLock implements AttemptSessionLock {
  readonly #o: Required<SessionLockOptions>;
  readonly #ipKey: Buffer;
  readonly #contests = new Map<string, { readonly contest: LiveContest | null; readonly at: number }>();
  readonly #facts = new Map<
    string,
    { readonly registration: string | null; readonly activeHash: string | null; readonly devices: number; readonly released: readonly string[]; readonly at: number }
  >();
  /**
   * Where the database has each attempt's device asking from, as this process last read it (with the lock's facts) or
   * wrote it: a request from anywhere else is written, whichever process saw the one before (§5.9 step 4).
   */
  readonly #seen = new Map<string, string>();
  readonly #cloned = new Map<string, number>();

  constructor(options: SessionLockOptions) {
    this.#o = { now: () => Date.now(), ...options };
    this.#ipKey = createHmac("sha256", options.secret).update("parikshaa-origins").digest();
  }

  /** The address as kept: an HMAC (16 hex), as ProxyService.recordOrigin keeps it. */
  ipHmac(ip: string): string {
    return createHmac("sha256", this.#ipKey).update(ip).digest("hex").slice(0, 16);
  }

  /** The browser as kept: a hash of its User-Agent (16 hex). */
  uaHash(userAgent: string | undefined): string {
    return createHash("sha256")
      .update(userAgent ?? "")
      .digest("hex")
      .slice(0, 16);
  }

  /** The contest an exam is run for, kept a minute; null for any other exam. */
  async contestOf(orgId: string, examId: string): Promise<LiveContest | null> {
    const key = `${orgId}/${examId}`;
    const now = this.#o.now();
    const kept = this.#contests.get(key);
    if (kept !== undefined && now - kept.at < CONTEST_KEEP_MS) return kept.contest;
    const contest = await this.#o.live.contestOfExam(staffScope(toOrgId(orgId)), toExamId(examId));
    if (this.#contests.size > 10_000) this.#contests.clear();
    this.#contests.set(key, { contest, at: now });
    return contest;
  }

  /**
   * What a beat just read and wrote of an attempt in its own statement (§5.4): the registration, the device in use, and
   * the place it asked from, now the database's. The next request within a few seconds need not read them.
   */
  prime(attemptId: string, registration: string | null, activeHash: string, place: { readonly ipHmac: string; readonly uaHash: string }): void {
    this.#facts.set(attemptId, { registration, activeHash, devices: 1, released: [], at: this.#o.now() });
    this.#seen.set(attemptId, `${place.ipHmac}/${place.uaHash}`);
  }

  /** Drop what this process keeps of an attempt: a takeover, a disqualification, a void here. */
  forget(attemptId: string): void {
    this.#facts.delete(attemptId);
    this.#seen.delete(attemptId);
  }

  /**
   * Claim an attempt for this tab's device (§5.9 step 2): the lobby's enter, and a takeover. Another device in use (heard
   * from within three beats) is 409 device_in_use, with when it began, when it was last heard from and whether it is on
   * the same network, so the page can ask "bring it here?"; `takeover` then supersedes it (session_takeover). One that
   * had gone silent is replaced quietly (device_changed). The address and browser are sealed under the attempt's key.
   */
  async enter(orgId: OrgId, attemptId: string, deviceId: string, ip: string, userAgent: string | undefined, takeover: boolean): Promise<DeviceClaim & { readonly outcome: "ok" | "took_over" | "changed" }> {
    if (!DEVICE_ID.test(deviceId)) throw new ContestError(400, "invalid_device", "This tab's device id is 8 to 64 letters, digits, '-' or '_'");
    const claim = await this.#claim(orgId, attemptId, deviceHash(deviceId), ip, userAgent, takeover);
    if (claim.outcome === "in_use") {
      throw new ContestError(409, "device_in_use", "This contest is open on another device", { ...claim.other });
    }
    return claim;
  }

  /**
   * {@link enter} as the contest's own enter (C1a's ContestService `claimDevice` option) asks it: null when this
   * device has the attempt now; the other device's facts when it is in use, for the 409 device_in_use it answers.
   */
  async claim(
    orgId: OrgId,
    attemptId: string,
    device: { readonly deviceId: string; readonly ip: string; readonly userAgent: string },
    takeover: boolean,
  ): Promise<{ readonly since: string; readonly lastSeenAt: string; readonly sameNetwork: boolean } | null> {
    if (!DEVICE_ID.test(device.deviceId)) throw new ContestError(400, "invalid_device", "This tab's device id is 8 to 64 letters, digits, '-' or '_'");
    const claim = await this.#claim(orgId, attemptId, deviceHash(device.deviceId), device.ip, device.userAgent, takeover);
    return claim.outcome === "in_use" ? claim.other : null;
  }

  async #claim(orgId: OrgId, attemptId: string, hash: string, ip: string, userAgent: string | undefined, takeover: boolean): Promise<DeviceClaim> {
    const scope = staffScope(orgId);
    const at = this.#o.now();
    const ipHmac = this.ipHmac(ip);
    const uaHash = this.uaHash(userAgent);
    const sealed = await this.#withOrigin(orgId, attemptId, hash, { ip, userAgent: userAgent ?? "", at: new Date(at).toISOString() });
    const before = await this.#o.live.activeDevice(scope, attemptId);
    const claim = await this.#o.live.claimDevice(scope, attemptId, { hash, ipHmac, uaHash, at: new Date(at), ...(sealed === null ? {} : { originSealed: sealed }) }, takeover, LOCK_STALE_MS);
    if (claim.outcome === "in_use") return claim;
    this.forget(attemptId);
    this.#seen.set(attemptId, `${ipHmac}/${uaHash}`);
    if (claim.outcome === "took_over") {
      await this.#o.proctoring.serverEvent(orgId, attemptId, "session_takeover", { sameNetwork: before?.ipHmac === ipHmac, uaChanged: before !== null && before.uaHash !== uaHash });
    } else if (claim.outcome === "changed") {
      await this.#o.proctoring.serverEvent(orgId, attemptId, "device_changed", { sameNetwork: before === null ? null : before.ipHmac === ipHmac });
    }
    return claim;
  }

  /**
   * The hook on every attempt request (server.ts requireAttempt, §5.9 step 3): an exam that is not a contest's goes on;
   * a disqualified registration is 403; a request from a device that is not the attempt's is 409 session_superseded.
   * The first device to ask, when none ever claimed the attempt, takes it. Where the request came from is noted when it
   * is not where the database has the device (step 4), as read a few seconds ago or written since.
   */
  async check(claims: AttemptClaims, device: string | undefined, ip: string, userAgent: string | undefined): Promise<Refusal | null> {
    // A job's test at a stricter level says so in its token: it is held to one device as a contest is (docs/HIRE-V2.md §10 M4).
    if (claims.strict !== true && (await this.contestOf(claims.orgId, claims.examId)) === null) return null;
    const what = claims.strict === true ? "test" : "contest";
    const facts = await this.#factsOf(claims.orgId, claims.attemptId);
    if (facts.registration === "disqualified") return { status: 403, error: "disqualified", message: "This registration was disqualified: the contest is closed to it" };
    if (device === undefined || !DEVICE_ID.test(device)) return { status: 409, error: "session_superseded", message: `This ${what} runs on one device at a time: this tab has no device id` };
    const hash = deviceHash(device);
    if (facts.activeHash === null && facts.devices === 0) {
      const claim = await this.#claim(claims.orgId, claims.attemptId, hash, ip, userAgent, false);
      if (claim.outcome === "in_use") return { status: 409, error: "session_superseded", message: `This ${what} is open on another device` };
      return null;
    }
    // The attempt closed for good (a void): its own device may read where it stands, which the exam's routes tell.
    if (facts.activeHash === null && facts.released.includes(hash)) return null;
    if (facts.activeHash !== hash) return { status: 409, error: "session_superseded", message: `This ${what} is open on another device` };
    await this.#note(claims.orgId, claims.attemptId, hash, ip, userAgent);
    return null;
  }

  /** Whether this device had the attempt until it closed for good (a void): its page may read where the attempt stands. */
  async released(orgId: OrgId, attemptId: string, hash: string): Promise<boolean> {
    const facts = await this.#factsOf(orgId, attemptId);
    return facts.activeHash === null && facts.released.includes(hash);
  }

  async #factsOf(orgId: OrgId, attemptId: string) {
    const now = this.#o.now();
    const kept = this.#facts.get(attemptId);
    if (kept !== undefined && now - kept.at < FACTS_KEEP_MS) return kept;
    const facts = await this.#o.live.lockFacts(staffScope(orgId), attemptId);
    const fresh = { ...facts, at: now };
    if (this.#facts.size > 50_000) {
      this.#facts.clear();
      this.#seen.clear();
    }
    this.#facts.set(attemptId, fresh);
    // The database's place, which another process may have moved: what this request is compared with from now on.
    if (facts.activePlace === null) this.#seen.delete(attemptId);
    else this.#seen.set(attemptId, `${facts.activePlace.ipHmac}/${facts.activePlace.uaHash}`);
    return fresh;
  }

  /**
   * Note where a request came from, when it is not where the database has the device (§5.9 step 4): the database's
   * place as read with the lock's facts (at most {@link FACTS_KEEP_MS} old) or written here since. A copy served by
   * another process than the original's is so seen within that: each process writes its own requests' place whenever
   * the other moved it.
   */
  async #note(orgId: OrgId, attemptId: string, hash: string, ip: string, userAgent: string | undefined): Promise<void> {
    const ipHmac = this.ipHmac(ip);
    const uaHash = this.uaHash(userAgent);
    const place = `${ipHmac}/${uaHash}`;
    if (this.#seen.get(attemptId) === place) return;
    const note = await this.#o.live.noteOrigin(staffScope(orgId), attemptId, hash, ipHmac, uaHash, new Date(this.#o.now()));
    this.#seen.set(attemptId, place);
    if (note !== null) await this.recordOrigin(orgId, attemptId, hash, note, ip, userAgent);
  }

  /**
   * What a change of place means (§5.9 step 4), for a request here or a beat: back to the place before within one beat
   * is device_cloned (the same id used from two places by turns; once a minute at most); any other change is
   * network_changed, a signal only (a phone's hotspot is common). The new place is kept sealed beside the old.
   */
  async recordOrigin(orgId: OrgId, attemptId: string, hash: string, note: OriginNote, ip: string, userAgent: string | undefined): Promise<void> {
    if (!note.switched) return;
    const now = this.#o.now();
    this.#seen.set(attemptId, `${this.ipHmac(ip)}/${this.uaHash(userAgent)}`);
    const quick = note.previousSwitchAt !== null && now - Date.parse(note.previousSwitchAt) <= BEAT_EVERY_MS;
    if (note.back && quick) {
      const last = this.#cloned.get(attemptId) ?? 0;
      if (now - last >= CLONED_EVERY_MS) {
        this.#cloned.set(attemptId, now);
        await this.#o.proctoring.serverEvent(orgId, attemptId, "device_cloned", { ip: note.ipChanged, ua: note.uaChanged, switches: note.switches });
      }
    } else {
      await this.#o.proctoring.serverEvent(orgId, attemptId, "network_changed", { ip: note.ipChanged, ua: note.uaChanged, switches: note.switches });
    }
    await this.#keepOrigin(orgId, attemptId, hash, { ip, userAgent: userAgent ?? "", at: new Date(now).toISOString() });
  }

  async #keepOrigin(orgId: OrgId, attemptId: string, hash: string, origin: Origin): Promise<void> {
    const sealed = await this.#withOrigin(orgId, attemptId, hash, origin);
    if (sealed !== null) await this.#o.live.sealOrigins(staffScope(orgId), attemptId, hash, sealed);
  }

  /** A device's places so far with one more, sealed (the latest {@link ORIGINS_KEPT}); null once the attempt is erased. */
  async #withOrigin(orgId: OrgId, attemptId: string, hash: string, origin: Origin): Promise<string | null> {
    const key = await this.#key(orgId, attemptId);
    if (key === null) return null;
    const stored = (await this.#o.live.sealedOrigins(staffScope(orgId), attemptId)).find((o) => o.hash === hash);
    const before = stored === undefined || stored.sealed === null ? [] : openOrigins(key, attemptId, hash, stored.sealed);
    return sealBytes(key, Buffer.from(JSON.stringify([...before, origin].slice(-ORIGINS_KEPT)), "utf8"), originAad(attemptId, hash)).toString("base64");
  }

  /** Every place an attempt's devices ran from, opened: for attempt:review only (the service asks). Null once erased. */
  async origins(orgId: OrgId, attemptId: string): Promise<readonly Origin[] | null> {
    const key = await this.#key(orgId, attemptId);
    if (key === null) return null;
    const out: Origin[] = [];
    for (const d of await this.#o.live.sealedOrigins(staffScope(orgId), attemptId)) {
      if (d.sealed === null) continue;
      out.push(...openOrigins(key, attemptId, d.hash, d.sealed));
    }
    return out.sort((a, b) => a.at.localeCompare(b.at));
  }

  /**
   * {@link origins} as the candidate drawer and the exports show them (C5a's ExportWiring `origins`): each place with
   * when it was first seen there. For attempt:review and contest:export_evidence only; null once erased.
   */
  async places(orgId: OrgId, attemptId: string): Promise<readonly { readonly ip: string; readonly userAgent: string; readonly firstSeenAt: string }[] | null> {
    const origins = await this.origins(orgId, attemptId);
    return origins === null ? null : origins.map((o) => ({ ip: o.ip, userAgent: o.userAgent, firstSeenAt: o.at }));
  }

  async #key(orgId: OrgId, attemptId: string): Promise<Buffer | null> {
    const wrapped = await this.#o.live.wrappedKey(staffScope(orgId), attemptId);
    return wrapped === null ? null : this.#o.keys.unwrap(orgId, attemptId, wrapped);
  }
}

const originAad = (attemptId: string, hash: string) => `${attemptId}/origin/${hash}`;

function openOrigins(key: Buffer, attemptId: string, hash: string, sealed: string): readonly Origin[] {
  try {
    const parsed: unknown = JSON.parse(openBytes(key, Buffer.from(sealed, "base64"), originAad(attemptId, hash)).toString("utf8"));
    return Array.isArray(parsed) ? (parsed as Origin[]) : [];
  } catch {
    return [];
  }
}
