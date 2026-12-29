import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { orgId as toOrgId, type OrgId } from "@parikshaa/core";
import {
  openBytes,
  RECORDING_KEEP,
  sealBytes,
  type BlobStore,
  type CandidateAccount,
  type DataKeys,
  type HireStore,
  type IdentityStore,
  type Interview,
  type InterviewStore,
  type JobRecording,
  type LiveVideoStore,
  type PhoneRow,
  type RecordingRow,
} from "@parikshaa/store";
import { phoneLabel, qrModules } from "./contest-eye.js";
import { HireRefused } from "./hire.js";
import type { InterviewListener } from "./interviews.js";
import type { LiveVideo } from "./live-video-provider.js";
import { Forbidden } from "./service.js";
import { reached, type Managed } from "./interview-reach.js";
import { can, type Actor, type Permission } from "./staff-auth.js";

/**
 * A live interview's video in our own room (row 106; docs/HIRE-V2.md §10 M5,
 * B25; docs/hire/lanes/L6.md).
 *
 * Who enters: the applicant, signed in, on their own interview; their phone,
 * linked by them, which only shows; and the staff on the interview's panel.
 * Each gets a pass for that room and themselves that lasts minutes, and only
 * around the interview's time. Without a provider on the server there is no
 * room, and the interview's outside link is the call, as before.
 *
 * Nothing is recorded unless the company turned it on for the job, the
 * candidate said yes on a page that says what is kept, who sees it and for how
 * long, and someone on the panel begins it. What is recorded is fetched from
 * the provider, sealed in pieces under a key of its own, and the provider's
 * copy deleted. It goes on its day, when the candidate takes their yes back,
 * and with the application (S3): its key first, then its pieces.
 */

const MINUTE = 60_000;
const DAY = 86_400_000;
/** A pass is for joining: once in, a browser stays in without it. */
export const PASS_MS = 5 * MINUTE;
/** The room opens this long before the interview, the panel's side a little sooner, and stays open this long after its end. */
export const OPENS_BEFORE = { panel: 30 * MINUTE, applicant: 15 * MINUTE } as const;
export const OPEN_AFTER = 2 * 60 * MINUTE;
export const PHONE_LINK_MS = 5 * MINUTE;
/** An address to watch a recording by. */
export const WATCH_MS = 10 * MINUTE;
/** A recording is sealed and kept in pieces of this many bytes. */
export const PIECE_BYTES = 8 * 1024 * 1024;
/** One nobody could fetch by then is given up, and the provider's copy deleted. */
const SAVE_TRIES = 12;
/** One the provider never took is given up. */
const UNTAKEN_MS = 10 * MINUTE;

const APPLICANT = "applicant";
const PHONE = "applicant-phone";
const panelIdentity = (userId: string) => `panel-${userId}`;

export interface RecordingNotice {
  readonly version: string;
  readonly hash: string;
  readonly keepDays: number;
  readonly en: readonly string[];
  readonly hi: readonly string[];
}

/** What the candidate reads before they answer. Changed words are a new version: an answer names the one it was given to. */
export function recordingNotice(company: string, keepDays: number): RecordingNotice {
  const days = `${keepDays} ${keepDays === 1 ? "day" : "days"}`;
  const en = [
    `${company} would like to record this interview.`,
    "What is kept: the video and sound of everyone in the call, your phone camera and any screen you share. Your code and the panel's notes are kept apart from it, recorded or not.",
    `Who can see it: the interview's panel, and the people at ${company} who decide on your application. Each time someone opens it is written down. Parikshaa's own staff do not watch it.`,
    `How long: ${days} from the interview, then it is deleted. It goes sooner if you delete your account or your application is erased.`,
    "How: the call is carried by LiveKit, which makes the recording; it can pass through servers outside India. We then keep it encrypted, and LiveKit's copy is deleted.",
    "You can say no: the interview goes on just the same, without a recording. The company can see your answer. You can also say yes and change your mind, during the interview or after: the recording is then stopped and deleted.",
  ];
  const hi = [
    `${company} इस इंटरव्यू को रिकॉर्ड करना चाहती है।`,
    "क्या रखा जाएगा: कॉल में सबकी वीडियो और आवाज़, आपके फ़ोन का कैमरा, और अगर आप स्क्रीन दिखाएँ तो वह। आपका कोड और पैनल के नोट अलग रखे जाते हैं, रिकॉर्डिंग हो या न हो।",
    `कौन देख सकता है: इंटरव्यू का पैनल, और ${company} के वे लोग जो आपके आवेदन पर फ़ैसला करते हैं। जब भी कोई इसे खोलता है, वह लिखा जाता है। परीक्षा के अपने कर्मचारी इसे नहीं देखते।`,
    `कितने दिन: इंटरव्यू से ${keepDays} दिन, फिर हटा दी जाती है। आप अपना अकाउंट हटाएँ या आपका आवेदन मिटाया जाए, तो पहले ही।`,
    "कैसे: कॉल LiveKit के ज़रिए चलती है और रिकॉर्डिंग वही बनाता है; यह भारत के बाहर के सर्वर से गुज़र सकती है। फिर हम इसे एन्क्रिप्ट करके रखते हैं और LiveKit की कॉपी हटा दी जाती है।",
    "आप मना कर सकते हैं: इंटरव्यू वैसे ही चलेगा, बिना रिकॉर्डिंग के। कंपनी आपका जवाब देख सकती है। हाँ कहने के बाद भी आप मन बदल सकते हैं, इंटरव्यू के दौरान या बाद में: रिकॉर्डिंग तब रोककर हटा दी जाती है।",
  ];
  const version = "rec-1";
  return { version, keepDays, en, hi, hash: createHash("sha256").update(JSON.stringify([version, en, hi])).digest("hex") };
}

export interface RoomPerson {
  readonly identity: string;
  readonly name: string;
  readonly role: "applicant" | "phone" | "panel";
}

export interface PhoneView {
  readonly linked: boolean;
  readonly label: string | null;
}

/** The call, as whoever may be in it sees it. */
export interface VideoView {
  /** Null: no room of ours here. `outside.url` is then the call. */
  readonly provider: "livekit" | "fake" | null;
  readonly opensAt: string;
  readonly closesAt: string;
  readonly open: boolean;
  readonly people: readonly RoomPerson[];
  readonly phone: PhoneView;
  /** The interview's own link, and since when the call is there and not here. */
  readonly outside: { readonly url: string; readonly since: string | null };
  readonly recording: {
    /** Being recorded now. */
    readonly on: boolean;
    /** What the candidate is asked, when the job's interviews may be recorded; null: they are not. */
    readonly notice: RecordingNotice | null;
    readonly answer: "agreed" | "declined" | "withdrawn" | null;
  };
}

/** What a browser joins with. */
export interface Pass {
  readonly provider: "livekit" | "fake";
  readonly url: string;
  readonly pass: string;
  readonly identity: string;
  readonly expiresAt: string;
}

export interface PhoneLink {
  readonly url: string;
  readonly expiresAt: string;
  readonly qr: { readonly size: number; readonly modules: readonly string[] };
}

/** A recording as staff see it listed. */
export interface RecordingView {
  readonly id: string;
  readonly interviewId: string;
  readonly status: "going" | "saving" | "ready" | "failed";
  readonly startedAt: string;
  readonly keptUntil: string;
  readonly bytes: number;
}

/**
 * Short signed strings of ours, each for one purpose: a phone's link, the
 * phone's own way back in, an address to watch a recording by. What is in one
 * can be read by whoever holds it; it cannot be changed, used for another
 * purpose, or used after its time.
 */
class Tickets {
  readonly #key: Buffer;

  constructor(secret: string) {
    if (secret.length < 32) throw new Error("The server secret must be at least 32 characters");
    this.#key = createHmac("sha256", secret).update("parikshaa-live-video").digest();
  }

  #mac(purpose: string, body: string): string {
    return createHmac("sha256", this.#key).update(`${purpose}\u0000${body}`).digest("base64url").slice(0, 32);
  }

  make(purpose: string, parts: readonly string[], expiresAt: number): string {
    const body = Buffer.from(JSON.stringify([...parts, Math.floor(expiresAt / 1000)])).toString("base64url");
    return `${body}.${this.#mac(purpose, body)}`;
  }

  read(purpose: string, ticket: string, parts: number, now: number): readonly string[] | null {
    const [body, mac, ...rest] = ticket.split(".");
    if (body === undefined || mac === undefined || rest.length > 0) return null;
    const given = Buffer.from(mac);
    const expected = Buffer.from(this.#mac(purpose, body));
    if (given.length !== expected.length || !timingSafeEqual(given, expected)) return null;
    const read = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as unknown[];
    const until = read.pop();
    if (typeof until !== "number" || until * 1000 <= now || read.length !== parts || read.some((p) => typeof p !== "string")) return null;
    return read as string[];
  }
}

export interface LiveVideoOptions {
  readonly store: LiveVideoStore;
  /** Null: this server has no provider, and interviews keep their outside link. */
  readonly provider: LiveVideo | null;
  readonly interviews: Pick<InterviewStore, "get">;
  /** The applications of the jobs a hiring manager manages (B47). */
  readonly managed: Managed;
  /** The applicant's own interview, booked and still to be held; refuses in Hire's words. */
  readonly booked: (account: CandidateAccount, orgId: OrgId, applicationId: string) => Promise<Interview>;
  readonly jobs: Pick<HireStore, "job">;
  readonly identity: Pick<IdentityStore, "getOrganisation" | "listUsers">;
  /** Where sealed recordings are kept; null: none can be made. */
  readonly blobs: BlobStore | null;
  readonly keys: DataKeys;
  readonly secret: string;
  readonly publicUrl: string;
  readonly recordAudit: (actor: Actor, action: string, target: string, detail?: Record<string, unknown>) => Promise<void>;
  /** A step that failed, for the operator: what and which, never a person. */
  readonly warn?: (line: string) => void;
  readonly now?: () => number;
  readonly newId?: () => string;
}

const kindOf = (error: unknown) => (error instanceof Error ? `${error.name}: ${error.name === "LiveVideoError" ? error.message : ""}` : typeof error);
/** Where the provider puts it, until it is sealed. No name, no organisation in it. */
const dropKey = (id: string) => `interviews/${id}.mp4`;
const pieceKey = (orgId: string, id: string, n: number) => `interview-recordings/${orgId}/${id}/${n}`;
const pieceAad = (orgId: string, id: string, n: number) => `parikshaa-interview-recording/v1/${orgId}/${id}/${n}`;
/** The name its key is wrapped under, so that it never opens as an attempt's. */
const keyName = (id: string) => `interview-recording:${id}`;

export class LiveVideoService {
  readonly #o: LiveVideoOptions;
  readonly #now: () => number;
  readonly #newId: () => string;
  readonly #tickets: Tickets;
  readonly #rooms: Buffer;
  readonly #publicUrl: string;

  constructor(o: LiveVideoOptions) {
    this.#o = o;
    this.#now = o.now ?? (() => Date.now());
    this.#newId = o.newId ?? (() => crypto.randomUUID());
    this.#tickets = new Tickets(o.secret);
    this.#rooms = createHmac("sha256", o.secret).update("parikshaa-live-rooms").digest();
    this.#publicUrl = o.publicUrl.replace(/\/$/, "");
  }

  /** The room's name at the provider: the same for an interview however often it is moved, and it tells nothing. */
  room(orgId: string, interviewId: string): string {
    return `iv-${createHmac("sha256", this.#rooms).update(`${orgId}\u0000${interviewId}`).digest("base64url").slice(0, 32)}`;
  }

  get #canRecord(): boolean {
    return this.#o.provider?.records === true && this.#o.blobs !== null;
  }

  // --- the job's setting -----------------------------------------------------------------

  async #job(actor: Actor, jobId: string, permission: Permission): Promise<void> {
    if (!can(actor, permission)) throw new Forbidden(permission);
    const job = await this.#o.jobs.job(actor.orgId, jobId);
    if (job === null || (actor.kind === "user" && actor.role === "hiring_manager" && !job.managers.includes(actor.id))) throw new HireRefused("not_found", "There is no such job");
  }

  /** `available`: whether this server can record at all. */
  async jobSetting(actor: Actor, jobId: string): Promise<JobRecording & { readonly available: boolean }> {
    await this.#job(actor, jobId, "hire:review");
    return { ...(await this.#o.store.jobRecording(actor.orgId, jobId)), available: this.#canRecord };
  }

  async setJob(actor: Actor, jobId: string, to: JobRecording): Promise<JobRecording & { readonly available: boolean }> {
    await this.#job(actor, jobId, "hire:manage");
    if (!Number.isInteger(to.keepDays) || to.keepDays < RECORDING_KEEP.min || to.keepDays > RECORDING_KEEP.max) {
      throw new HireRefused("invalid", `Keep recordings between ${RECORDING_KEEP.min} and ${RECORDING_KEEP.max} days`, ["keep_days"]);
    }
    if (to.record && !this.#canRecord) throw new HireRefused("unavailable", "Recording is not set up on this server yet", ["recording_unavailable"]);
    await this.#o.store.setJobRecording(actor.orgId, jobId, to, actor.id, new Date(this.#now()));
    await this.#o.recordAudit(actor, "hire.recording_set", jobId, { record: to.record, keepDays: to.keepDays });
    return this.jobSetting(actor, jobId);
  }

  // --- the room --------------------------------------------------------------------------------

  /** The interview of an application, for someone on its panel. Anyone else: there is none. */
  async #panel(actor: Actor, interviewId: string): Promise<Interview> {
    const found = await this.#o.interviews.get(actor.orgId, interviewId);
    const [interview] = await reached(actor, found === null ? [] : [found], this.#o.managed);
    if (interview === undefined || interview.hireApplication === null) throw new HireRefused("not_found", "There is no such interview");
    if (actor.kind !== "user" || !interview.panel.includes(actor.id)) throw new HireRefused("conflict", "Only the interview's panel enters its room", ["not_on_panel"]);
    return interview;
  }

  #hours(i: Interview, side: "panel" | "applicant"): { readonly opensAt: number; readonly closesAt: number } {
    const at = Date.parse(i.scheduledAt);
    return { opensAt: at - OPENS_BEFORE[side], closesAt: at + i.minutes * MINUTE + OPEN_AFTER };
  }

  /** The people who may be in the room, by the names the call shows. */
  async #people(orgId: OrgId, i: Interview): Promise<readonly RoomPerson[]> {
    const names = new Map((await this.#o.identity.listUsers(orgId)).map((u) => [u.id, u.name]));
    return [
      { identity: APPLICANT, name: i.candidateName, role: "applicant" },
      { identity: PHONE, name: `${i.candidateName}'s phone`, role: "phone" },
      ...i.panel.map((id): RoomPerson => ({ identity: panelIdentity(id), name: names.get(id) ?? "Interviewer", role: "panel" })),
    ];
  }

  async #notice(orgId: OrgId, i: Interview): Promise<RecordingNotice | null> {
    if (!this.#canRecord) return null;
    const jobId = await this.#o.store.jobOf(orgId, i.hireApplication!);
    const setting = jobId === null ? null : await this.#o.store.jobRecording(orgId, jobId);
    if (setting === null || !setting.record) return null;
    return recordingNotice((await this.#o.identity.getOrganisation(orgId))?.name ?? "The company", setting.keepDays);
  }

  static #phone(p: PhoneRow | null): PhoneView {
    return p === null || p.claimedAt === null ? { linked: false, label: null } : { linked: true, label: p.label };
  }

  async #view(orgId: OrgId, i: Interview, side: "panel" | "applicant"): Promise<VideoView> {
    const { opensAt, closesAt } = this.#hours(i, side);
    const now = this.#now();
    const [people, phone, outside, notice, answer, going] = await Promise.all([
      this.#people(orgId, i),
      this.#o.store.phone(orgId, { interviewId: i.id }),
      this.#o.store.outside(orgId, i.id),
      this.#notice(orgId, i),
      this.#o.store.answer(orgId, i.id),
      this.#o.store.going(orgId, i.id),
    ]);
    return {
      provider: this.#o.provider?.name ?? null,
      opensAt: new Date(opensAt).toISOString(),
      closesAt: new Date(closesAt).toISOString(),
      open: i.status === "scheduled" && now >= opensAt && now < closesAt,
      people,
      phone: LiveVideoService.#phone(phone),
      outside: { url: i.meetingUrl, since: outside?.since ?? null },
      recording: { on: going !== null, notice, answer: answer?.answer ?? null },
    };
  }

  /** Whether one may join now, and the provider to join at. */
  #open(i: Interview, side: "panel" | "applicant"): LiveVideo {
    const provider = this.#o.provider;
    if (provider === null) throw new HireRefused("unavailable", "This interview's call is at its link", ["no_room"]);
    const { opensAt, closesAt } = this.#hours(i, side);
    if (i.status !== "scheduled" || this.#now() >= closesAt) throw new HireRefused("conflict", "This interview is over", ["over"]);
    if (this.#now() < opensAt) throw new HireRefused("conflict", "The room opens shortly before the interview", ["too_early"]);
    return provider;
  }

  async #pass(provider: LiveVideo, orgId: OrgId, i: Interview, identity: string, role: RoomPerson["role"]): Promise<Pass> {
    const room = this.room(orgId, i.id);
    try {
      await provider.openRoom(room);
    } catch (error) {
      this.#o.warn?.(`live video: the room of ${i.id} did not open (${kindOf(error)})`);
      throw new HireRefused("unavailable", "The video did not start: use the interview's link", ["provider_down"]);
    }
    const now = this.#now();
    const expiresAt = Math.min(now + PASS_MS, this.#hours(i, "panel").closesAt);
    return { provider: provider.name, url: provider.url, pass: await provider.pass(room, { identity, role }, now, expiresAt), identity, expiresAt: new Date(expiresAt).toISOString() };
  }

  // --- the panel ------------------------------------------------------------------------------------

  async panelView(actor: Actor, interviewId: string): Promise<VideoView> {
    return this.#view(actor.orgId, await this.#panel(actor, interviewId), "panel");
  }

  async panelPass(actor: Actor, interviewId: string): Promise<Pass> {
    const i = await this.#panel(actor, interviewId);
    return this.#pass(this.#open(i, "panel"), actor.orgId, i, panelIdentity(actor.id), "panel");
  }

  /** The call goes on at the interview's link, for everyone, or comes back here. */
  async panelOutside(actor: Actor, interviewId: string, outside: boolean): Promise<VideoView> {
    const i = await this.#panel(actor, interviewId);
    await this.#o.store.setOutside(actor.orgId, i.id, outside ? actor.id : null, new Date(this.#now()));
    return this.#view(actor.orgId, i, "panel");
  }

  /** Begin to record. Only where the job says so and the candidate has said yes. */
  async record(actor: Actor, interviewId: string): Promise<VideoView> {
    const i = await this.#panel(actor, interviewId);
    const provider = this.#open(i, "panel");
    const { orgId } = actor;
    const notice = await this.#notice(orgId, i);
    if (notice === null) throw new HireRefused("conflict", "This job's interviews are not recorded", ["recording_off"]);
    const answer = await this.#o.store.answer(orgId, i.id);
    if (answer?.answer !== "agreed") throw new HireRefused("conflict", answer === null ? "The candidate has not said yet whether they may be recorded" : "The candidate does not want to be recorded", ["not_agreed"]);
    const now = new Date(this.#now());
    const id = this.#newId();
    const row = await this.#o.store.begin(
      orgId,
      // As long as they were told, or as the job says now if that is less.
      { id, interviewId: i.id, applicationId: i.hireApplication!, by: actor.id, keepUntil: new Date(now.getTime() + Math.min(answer.keepDays, notice.keepDays) * DAY), wrappedKey: this.#o.keys.newWrapped(orgId, keyName(id)) },
      now,
    );
    if (row === null) throw new HireRefused("conflict", "It is being recorded already", ["recording_on"]);
    let job: string;
    try {
      job = await provider.startRecording(this.room(orgId, i.id), dropKey(id));
    } catch (error) {
      this.#o.warn?.(`live video: recording ${id} did not begin (${kindOf(error)})`);
      await this.#clear(orgId, await this.#o.store.discard(orgId, { id }));
      throw new HireRefused("unavailable", "The recording did not start. The interview can go on without it.", ["provider_down"]);
    }
    // The candidate took their yes back while it was starting.
    if (!(await this.#o.store.begun(orgId, id, job))) {
      await provider.stopRecording(job);
      throw new HireRefused("conflict", "The candidate does not want to be recorded", ["not_agreed"]);
    }
    await this.#o.recordAudit(actor, "hire.recording_started", i.hireApplication!, { interviewId: i.id, recordingId: id });
    return this.#view(orgId, i, "panel");
  }

  async stopRecording(actor: Actor, interviewId: string): Promise<VideoView> {
    const i = await this.#panel(actor, interviewId);
    const going = await this.#o.store.going(actor.orgId, i.id);
    if (going !== null) {
      try {
        await this.#stop(actor.orgId, going);
      } catch (error) {
        this.#o.warn?.(`live video: recording ${going.id} did not stop (${kindOf(error)})`);
        throw new HireRefused("unavailable", "The recording did not stop: try again. Leaving the room ends it too, once everyone has left.", ["provider_down"]);
      }
      await this.#o.recordAudit(actor, "hire.recording_stopped", i.hireApplication!, { interviewId: i.id, recordingId: going.id });
    }
    return this.#view(actor.orgId, i, "panel");
  }

  // --- the applicant ----------------------------------------------------------------------------------

  async myView(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<VideoView> {
    return this.#view(orgId, await this.#o.booked(account, orgId, applicationId), "applicant");
  }

  /** Their pass. Where the job's interviews may be recorded they answer that first, either way. */
  async myPass(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<Pass> {
    const i = await this.#o.booked(account, orgId, applicationId);
    const provider = this.#open(i, "applicant");
    if ((await this.#notice(orgId, i)) !== null && (await this.#o.store.answer(orgId, i.id)) === null) {
      throw new HireRefused("conflict", "Say first whether you may be recorded: either answer opens the room", ["recording_answer_needed"]);
    }
    return this.#pass(provider, orgId, i, APPLICANT, "applicant");
  }

  /** Whether they may be recorded, said to the notice they read. No, after yes, deletes what there is. */
  async answerRecording(account: CandidateAccount, orgId: OrgId, applicationId: string, said: { readonly agree: boolean; readonly noticeHash: string }): Promise<VideoView> {
    const i = await this.#o.booked(account, orgId, applicationId);
    const notice = await this.#notice(orgId, i);
    if (notice === null) throw new HireRefused("conflict", "This interview is not recorded", ["recording_off"]);
    if (said.noticeHash !== notice.hash) throw new HireRefused("conflict", "What is kept has changed: read it again", ["notice_changed"]);
    if (!said.agree) await this.#takeBack(orgId, applicationId);
    const before = await this.#o.store.answer(orgId, i.id);
    if (said.agree || before === null) {
      await this.#o.store.saveAnswer(orgId, { interviewId: i.id, applicationId }, { answer: said.agree ? "agreed" : "declined", noticeHash: notice.hash, keepDays: notice.keepDays }, new Date(this.#now()));
    }
    return this.#view(orgId, i, "applicant");
  }

  async #takeBack(orgId: OrgId, applicationId: string): Promise<boolean> {
    const had = await this.#o.store.withdraw(orgId, applicationId, new Date(this.#now()));
    const gone = await this.#o.store.discard(orgId, { applicationId });
    await this.#clear(orgId, gone);
    return had || gone.length > 0;
  }

  async myOutside(account: CandidateAccount, orgId: OrgId, applicationId: string, outside: boolean): Promise<VideoView> {
    const i = await this.#o.booked(account, orgId, applicationId);
    await this.#o.store.setOutside(orgId, i.id, outside ? APPLICANT : null, new Date(this.#now()));
    return this.#view(orgId, i, "applicant");
  }

  /** What is kept of them, after the interview too: until when, and whether they said yes. Whose application it is has been checked. */
  async myRecordings(orgId: OrgId, applicationId: string): Promise<{ readonly recordings: readonly { readonly startedAt: string; readonly keptUntil: string }[] }> {
    return {
      recordings: (await this.#o.store.recordings(orgId, applicationId)).filter((r) => r.status !== "failed").map((r) => ({ startedAt: r.startedAt, keptUntil: r.keepUntil })),
    };
  }

  /** The candidate takes their yes back: recording stops, and what there is is deleted. */
  async forgetMine(orgId: OrgId, applicationId: string): Promise<void> {
    if (!(await this.#takeBack(orgId, applicationId))) throw new HireRefused("conflict", "There is no recording of you here", ["no_recording"]);
  }

  // --- the applicant's phone -----------------------------------------------------------------------------

  /** A link for their phone, once, for five minutes. Asked again, the phone before is put out. */
  async linkPhone(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<PhoneLink> {
    const i = await this.#o.booked(account, orgId, applicationId);
    const provider = this.#open(i, "applicant");
    const now = this.#now();
    const id = this.#newId();
    const expiresAt = now + PHONE_LINK_MS;
    if ((await this.#o.store.phone(orgId, { interviewId: i.id }))?.claimedAt != null) await this.#putOut(provider, orgId, i.id, PHONE);
    await this.#o.store.linkPhone(orgId, { id, interviewId: i.id, applicationId, expiresAt: new Date(expiresAt) }, new Date(now));
    // After the #: a browser keeps that part to itself, so it is in no log and no Referer.
    const url = `${this.#publicUrl}/interview-phone#${this.#tickets.make("phone-link", [orgId, id], expiresAt)}`;
    return { url, expiresAt: new Date(expiresAt).toISOString(), qr: qrModules(url) };
  }

  async dropPhone(account: CandidateAccount, orgId: OrgId, applicationId: string): Promise<VideoView> {
    const i = await this.#o.booked(account, orgId, applicationId);
    if (await this.#o.store.revokePhone(orgId, i.id, new Date(this.#now()))) await this.#putOut(this.#o.provider, orgId, i.id, PHONE);
    return this.#view(orgId, i, "applicant");
  }

  async #putOut(provider: LiveVideo | null, orgId: OrgId, interviewId: string, identity: string): Promise<void> {
    // Its link is let go whatever the provider says: a pass still good is minutes old at most.
    await provider?.remove(this.room(orgId, interviewId), identity).catch((error: unknown) => this.#o.warn?.(`live video: ${identity} of ${interviewId} was not put out (${kindOf(error)})`));
  }

  /** A phone opens its link: it gets a way back in for as long as the room is open, and nothing of the interview but its title. */
  async claimPhone(link: string, deviceId: string, userAgent: string | undefined): Promise<{ readonly phone: string; readonly title: string; readonly endsAt: string }> {
    const now = this.#now();
    const read = this.#tickets.read("phone-link", link, 2, now);
    const wrong = () => new HireRefused("not_found", "This link is used or too old: ask your computer for a new one", ["link_used"]);
    if (read === null) throw wrong();
    const [org, id] = read as [string, string];
    const orgId = toOrgId(org);
    const row = await this.#o.store.claimPhone(orgId, id, { hash: createHash("sha256").update(deviceId).digest("hex"), label: phoneLabel(userAgent) }, new Date(now));
    const i = row === null ? null : await this.#o.interviews.get(orgId, row.interviewId);
    if (row === null || i === null || i.status !== "scheduled") throw wrong();
    const { closesAt } = this.#hours(i, "applicant");
    return { phone: this.#tickets.make("phone", [org, id], closesAt), title: i.title, endsAt: new Date(closesAt).toISOString() };
  }

  /** The phone joins, or joins again. */
  async phonePass(phone: string): Promise<Pass> {
    const read = this.#tickets.read("phone", phone, 2, this.#now());
    const gone = () => new HireRefused("not_found", "This phone is not linked any more", ["phone_gone"]);
    if (read === null) throw gone();
    const orgId = toOrgId(read[0]!);
    const row = await this.#o.store.phone(orgId, { id: read[1]! });
    if (row === null || row.claimedAt === null) throw gone();
    const i = await this.#o.interviews.get(orgId, row.interviewId);
    if (i === null || i.hireApplication !== row.applicationId) throw gone();
    const org = await this.#o.identity.getOrganisation(orgId);
    if (org === null || org.suspended !== null) throw gone();
    return this.#pass(this.#open(i, "applicant"), orgId, i, PHONE, "phone");
  }

  // --- recordings, for staff ----------------------------------------------------------------------------------

  /** Whether they may see an application's recordings: who decides on it (S22), or was on the panel of that interview. */
  async #maySee(actor: Actor, applicationId: string, interviewId: string | null): Promise<boolean> {
    if (can(actor, "hire:decide") && actor.kind === "user") {
      if (actor.role !== "hiring_manager") return true;
      const jobId = await this.#o.store.jobOf(actor.orgId, applicationId);
      const job = jobId === null ? null : await this.#o.jobs.job(actor.orgId, jobId);
      if (job?.managers.includes(actor.id) === true) return true;
    }
    if (interviewId === null || actor.kind !== "user" || !can(actor, "attempt:review")) return false;
    return (await this.#o.interviews.get(actor.orgId, interviewId))?.panel.includes(actor.id) === true;
  }

  async recordings(actor: Actor, applicationId: string): Promise<readonly RecordingView[]> {
    if (!can(actor, "hire:decide") && !can(actor, "attempt:review")) throw new Forbidden("hire:decide");
    const out: RecordingView[] = [];
    for (const r of await this.#o.store.recordings(actor.orgId, applicationId)) {
      if (await this.#maySee(actor, applicationId, r.interviewId)) out.push({ id: r.id, interviewId: r.interviewId, status: r.status as RecordingView["status"], startedAt: r.startedAt, keptUntil: r.keepUntil, bytes: r.bytes });
    }
    return out;
  }

  async #ready(actor: Actor, id: string): Promise<RecordingRow> {
    const r = await this.#o.store.recording(actor.orgId, id);
    if (r === null || r.status !== "ready" || Date.parse(r.keepUntil) <= this.#now() || !(await this.#maySee(actor, r.applicationId, r.interviewId))) throw new HireRefused("not_found", "There is no such recording");
    return r;
  }

  /** An address to watch it by, for them, for ten minutes; each is written down. */
  async watch(actor: Actor, id: string): Promise<{ readonly path: string; readonly expiresAt: string }> {
    const r = await this.#ready(actor, id);
    const expiresAt = this.#now() + WATCH_MS;
    await this.#o.recordAudit(actor, "hire.recording_watched", r.applicationId, { recordingId: id });
    return { path: `/hire/recordings/play?ticket=${this.#tickets.make("watch", [actor.orgId, id, actor.id], expiresAt)}`, expiresAt: new Date(expiresAt).toISOString() };
  }

  /**
   * A piece of a recording for a player that has such an address: from `from`
   * to the end of the piece it is in, or to `to`. Whoever it was given to is
   * looked at again: a role taken away, or their company suspended, stops it at the next piece.
   */
  async play(ticket: string, from: number, to: number | null): Promise<{ readonly bytes: Buffer; readonly from: number; readonly total: number } | null> {
    const read = this.#tickets.read("watch", ticket, 3, this.#now());
    if (read === null) return null;
    const [org, id, userId] = read as [string, string, string];
    const orgId = toOrgId(org);
    const company = await this.#o.identity.getOrganisation(orgId);
    if (company === null || company.suspended !== null) return null;
    const user = (await this.#o.identity.listUsers(orgId)).find((u) => u.id === userId);
    if (user === undefined || user.disabled) return null;
    let r: RecordingRow;
    try {
      r = await this.#ready({ kind: "user", id: user.id, name: user.name, orgId, role: user.role } as Actor, id);
    } catch (error) {
      if (error instanceof HireRefused) return null;
      throw error;
    }
    if (from < 0 || from >= r.bytes) return { bytes: Buffer.alloc(0), from: -1, total: r.bytes };
    const n = Math.floor(from / PIECE_BYTES);
    const sealed = await this.#o.blobs?.get(pieceKey(orgId, id, n));
    if (sealed == null || r.wrappedKey === null) return null;
    const plain = openBytes(this.#o.keys.unwrap(orgId, keyName(id), r.wrappedKey), sealed, pieceAad(orgId, id, n));
    const start = from - n * PIECE_BYTES;
    const end = to === null ? plain.length : Math.min(plain.length, to + 1 - n * PIECE_BYTES);
    return { bytes: plain.subarray(start, Math.max(start, end)), from, total: r.bytes };
  }

  /** Deleted before its day, by someone who decides on the application. */
  async erase(actor: Actor, id: string): Promise<void> {
    if (!can(actor, "hire:decide")) throw new Forbidden("hire:decide");
    const r = await this.#o.store.recording(actor.orgId, id);
    if (r === null || r.status === "gone" || !(await this.#maySee(actor, r.applicationId, null))) throw new HireRefused("not_found", "There is no such recording");
    await this.#clear(actor.orgId, await this.#o.store.discard(actor.orgId, { id }));
    await this.#o.recordAudit(actor, "hire.recording_deleted", r.applicationId, { recordingId: id });
  }

  // --- making, saving, deleting ---------------------------------------------------------------------------------------

  async #stop(orgId: OrgId, r: RecordingRow): Promise<void> {
    if (r.job !== null) await this.#o.provider?.stopRecording(r.job);
    await this.#o.store.stopped(orgId, r.id, new Date(this.#now()));
    await this.#work(orgId, (await this.#o.store.recording(orgId, r.id)) ?? r);
  }

  /** Told of every interview: once it is scored, called off or not come to, its call ends for everyone. */
  readonly onInterview: InterviewListener = async (orgId, interviewId) => {
    const i = await this.#o.interviews.get(orgId, interviewId);
    if (this.#o.provider === null || i === null || i.hireApplication === null || i.status === "scheduled") return;
    const going = await this.#o.store.going(orgId, interviewId);
    if (going !== null) await this.#stop(orgId, going);
    await this.#o.provider.closeRoom(this.room(orgId, interviewId));
  };

  /** Every minute: recordings that ended are saved, and those not wanted deleted. */
  async tick(): Promise<void> {
    for (const org of await this.#o.store.organisationsWaiting()) {
      const orgId = toOrgId(org);
      for (const r of await this.#o.store.waiting(orgId)) await this.#work(orgId, r);
    }
  }

  /** One step for one recording. A failure is said and left for the next minute. */
  async #work(orgId: OrgId, r: RecordingRow): Promise<void> {
    try {
      if (r.status === "gone") return await this.#delete(orgId, r);
      const provider = this.#o.provider;
      if (provider === null) return;
      const now = this.#now();
      if (r.job === null) {
        // The server stopped between making its row and asking the provider.
        if (now - Date.parse(r.startedAt) > UNTAKEN_MS) await this.#clear(orgId, await this.#o.store.discard(orgId, { id: r.id }));
        return;
      }
      const { state } = await provider.recording(r.job);
      if (state === "going") {
        // Nobody ended it, or the provider did not hear: it does not go on after the interview, nor the room's hours.
        const i = await this.#o.interviews.get(orgId, r.interviewId);
        if (i === null || i.status !== "scheduled" || now >= this.#hours(i, "panel").closesAt) {
          await provider.stopRecording(r.job);
          await provider.closeRoom(this.room(orgId, r.interviewId));
        }
        return;
      }
      if (r.status === "going") await this.#o.store.stopped(orgId, r.id, new Date(now));
      if (state === "failed") {
        await this.#o.store.failed(orgId, r.id);
        await provider.forget(dropKey(r.id));
        return;
      }
      await this.#save(orgId, r.id, provider);
    } catch (error) {
      this.#o.warn?.(`live video: recording ${r.id} waits (${kindOf(error)})`);
    }
  }

  async #save(orgId: OrgId, id: string, provider: LiveVideo): Promise<void> {
    const r = await this.#o.store.claim(orgId, id, new Date(this.#now()));
    if (r === null || r.wrappedKey === null) return;
    let pieces = 0;
    try {
      // Sealed before, and stopped before the provider's copy was deleted.
      if (r.bytes > 0) return await this.#sealed(orgId, id, provider);
      const source = await provider.recorded(dropKey(id));
      if (source === null) throw new Error("nothing was recorded");
      const key = this.#o.keys.unwrap(orgId, keyName(id), r.wrappedKey);
      let held: Buffer[] = [];
      let heldBytes = 0;
      let bytes = 0;
      const put = async (plain: Buffer): Promise<boolean> => {
        if (!(await this.#o.store.piece(orgId, id, pieces + 1))) return false;
        await this.#o.blobs!.put(pieceKey(orgId, id, pieces), sealBytes(key, plain, pieceAad(orgId, id, pieces)));
        pieces += 1;
        bytes += plain.length;
        return true;
      };
      for await (const chunk of source) {
        held.push(Buffer.from(chunk.buffer, chunk.byteOffset, chunk.length));
        heldBytes += chunk.length;
        if (heldBytes < PIECE_BYTES) continue;
        let all = Buffer.concat(held, heldBytes);
        for (; all.length >= PIECE_BYTES; all = all.subarray(PIECE_BYTES)) if (!(await put(all.subarray(0, PIECE_BYTES)))) return await this.#unwanted(orgId, id, pieces);
        held = [all];
        heldBytes = all.length;
      }
      if (heldBytes > 0 && !(await put(Buffer.concat(held, heldBytes)))) return await this.#unwanted(orgId, id, pieces);
      if (bytes === 0) throw new Error("nothing was recorded");
      if (!(await this.#o.store.sealed(orgId, id, bytes))) return await this.#unwanted(orgId, id, pieces);
      await this.#sealed(orgId, id, provider);
    } catch (error) {
      if (r.tries >= SAVE_TRIES) {
        await provider.forget(dropKey(id));
        await this.#clear(orgId, await this.#o.store.discard(orgId, { id }));
      } else await this.#o.store.unclaim(orgId, id);
      throw error;
    }
  }

  /** Ours is whole: the provider's copy goes, and only then is it "ready". */
  async #sealed(orgId: OrgId, id: string, provider: LiveVideo): Promise<void> {
    await provider.forget(dropKey(id));
    await this.#o.store.saved(orgId, id);
  }

  /** It was deleted while it was being saved: a piece put a moment after goes too. */
  async #unwanted(orgId: OrgId, id: string, pieces: number): Promise<void> {
    if (pieces > 0) await this.#o.blobs!.remove(Array.from({ length: pieces }, (_, n) => pieceKey(orgId, id, n)));
  }

  async #clear(orgId: OrgId, rows: readonly RecordingRow[]): Promise<void> {
    for (const r of rows) await this.#work(orgId, r);
  }

  /** Its key is gone already. Its pieces, and the provider's copy once the provider is done writing it; then its row. */
  async #delete(orgId: OrgId, r: RecordingRow): Promise<void> {
    if (r.pieces > 0) {
      if (this.#o.blobs === null) return;
      await this.#o.blobs.remove(Array.from({ length: r.pieces }, (_, n) => pieceKey(orgId, r.id, n)));
    }
    const provider = this.#o.provider;
    // With no provider any more, one that was not saved waits: its copy there may still be to delete.
    if (provider === null && r.bytes === 0) return;
    if (provider !== null) {
      if (r.job !== null && r.bytes === 0) {
        await provider.stopRecording(r.job);
        if ((await provider.recording(r.job)).state === "going") return;
      }
      await provider.forget(dropKey(r.id));
    }
    await this.#o.store.drop(orgId, r.id);
  }

  /** What is past its day, and what is left of applications erased and interviews removed (S3). Run with Hire's own erasing and its hourly sweep. */
  async eraseLeft(orgId: OrgId): Promise<void> {
    await this.#clear(orgId, await this.#o.store.left(orgId, new Date(this.#now())));
  }
}
