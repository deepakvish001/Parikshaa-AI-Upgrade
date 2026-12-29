import { createHash } from "node:crypto";
import { canonicalize, testLevelOf, TEST_LEVEL_POLICIES, type OrgId, type ProctoringPolicy, type TestLevel, type Timestamp } from "@parikshaa/core";
import { staffScope, type ContestLiveStore, type HirePrivacyStore, type LedgerStore, type Organisation, type PrivacySettings, type PrivacyStore, type ProctorStore } from "@parikshaa/store";
import type { z } from "zod";
import type { AttemptClaims } from "./auth.js";
import { ContestError } from "./contest-errors.js";
import type { EyeService } from "./contest-eye.js";
import { deviceHash, type SessionLock } from "./contest-lock.js";
import type * as C from "./contest-schemas.js";
import { observe, type SweepHook } from "./contest-sweep.js";
import type { HireContact } from "./hire-apply.js";
import { hireKeepDays } from "./hire-privacy.js";
import { AUDIO, BLOCKED, FACE_CHECK, noticeOf, type Lines, type Notice } from "./privacy.js";
import type { ProctorService } from "./proctoring.js";
import type { ExamService } from "./service.js";

/**
 * A company's test watched as a proctored contest is (docs/HIRE-V2.md §10 M4, F20; docs/hire/lanes/L5.md; tracker row
 * 194). A job's round names a level (core test-levels.ts); this is what the level needs beyond the contest's own code:
 * what the candidate is told, the page's beat, and the server's own observations. The device lock, the phone, the
 * photos and the events are the contest's (contest-lock.ts, contest-eye.ts, proctoring.ts), not a second copy.
 *
 * Everything here is an observation for a person. The two things that happen by themselves (submitted at so many exits
 * from full screen, not begun with a second screen) are said so before the candidate begins.
 */

// --- what the candidate is told -------------------------------------------------------------------------------------------

/** The version of the lines below: hashed with them, so agreeing is to the words that were shown. */
export const TEST_NOTICE_VERSION = 1;
const HEADING = { en: "In this test, these things happen by themselves:", hi: "इस टेस्ट में ये चीज़ें अपने आप होती हैं:" } as const;

/** A test's notice: the company's, and a line for each thing its level does, English and Hindi. */
export interface TestNotice extends Notice {
  readonly test: { readonly lines: readonly string[]; readonly automatic: readonly string[]; readonly hi: { readonly lines: readonly string[]; readonly automatic: readonly string[] } };
}

const often = (seconds: number): Lines => {
  if (seconds === 30) return { en: "every half minute", hi: "हर आधे मिनट में" };
  if (seconds === 60) return { en: "every minute", hi: "हर मिनट" };
  if (seconds % 60 === 0) return { en: `every ${seconds / 60} minutes`, hi: `हर ${seconds / 60} मिनट में` };
  return { en: `every ${seconds} seconds`, hi: `हर ${seconds} सेकंड में` };
};

/**
 * Everything a test's settings do, a line each. A setting that does something and says nothing here is a mistake: the
 * test beside this file turns each on alone and looks for its line.
 */
export function testLines(policy: ProctoringPolicy, aiPhotos: boolean): { readonly lines: readonly Lines[]; readonly automatic: readonly Lines[] } {
  const lines: Lines[] = [];
  const automatic: Lines[] = [];
  const pictures = policy.screenShare === true ? (policy.screenSnapshotEverySeconds ?? null) : null;
  if (policy.identity) {
    lines.push({
      en: "Before the questions: a photo of you and a photo of your photo ID, for a person to compare.",
      hi: "सवालों से पहले: आपकी एक फ़ोटो और आपके फ़ोटो पहचान-पत्र की एक फ़ोटो, ताकि एक व्यक्ति दोनों को मिला सके।",
    });
  }
  if (policy.snapshotEverySeconds !== null) {
    const every = often(policy.snapshotEverySeconds);
    lines.push({ en: `Your camera, while you answer: a photo ${every.en}.`, hi: `उत्तर देते समय आपका कैमरा: ${every.hi} एक फ़ोटो।` });
  }
  if (policy.faceCheck === true) lines.push(FACE_CHECK);
  if (policy.identity || policy.snapshotEverySeconds !== null) {
    lines.push(
      aiPhotos
        ? {
            en: "An AI model (Claude, made by Anthropic in the United States) compares the photos from your camera with each other and with your photo ID, so they leave India for this. They are not used to train it. Pictures of your screen and from your phone are never sent to it. A person looks at whatever it points out.",
            hi: "एक AI मॉडल (Claude, अमेरिका की Anthropic का) आपके कैमरे की फ़ोटो को आपस में और आपके फ़ोटो पहचान-पत्र से मिलाता है, इसलिए ये इसके लिए भारत से बाहर जाती हैं। इनसे उसे प्रशिक्षित नहीं किया जाता। आपकी स्क्रीन और फ़ोन की तस्वीरें उसे कभी नहीं भेजी जातीं। वह जो भी बताए, उसे एक व्यक्ति देखता है।",
          }
        : {
            en: "Your photos are looked at by people only. None is sent to an AI.",
            hi: "आपकी फ़ोटो सिर्फ़ लोग देखते हैं। कोई भी फ़ोटो किसी AI को नहीं भेजी जाती।",
          },
    );
  }
  if (policy.screenShare === true) {
    if (pictures === null) {
      lines.push({
        en: "Your whole screen, shared for the whole test. No picture of it is kept: only when sharing stopped or started, and whether a second screen was connected.",
        hi: "पूरे टेस्ट के दौरान आपकी पूरी स्क्रीन साझा होगी। उसकी कोई तस्वीर नहीं रखी जाती: सिर्फ़ यह कि साझा करना कब रुका या शुरू हुआ, और क्या दूसरी स्क्रीन जुड़ी थी।",
      });
    } else {
      const every = often(pictures);
      lines.push({
        en: `Your whole screen, shared for the whole test. A picture of it is taken ${every.en}, and when you leave this page, connect a second screen or open developer tools. When sharing stopped or started is recorded too. Close anything personal before you start.`,
        hi: `पूरे टेस्ट के दौरान आपकी पूरी स्क्रीन साझा होगी। ${every.hi}, और जब आप यह पेज छोड़ें, दूसरी स्क्रीन जोड़ें या डेवलपर टूल खोलें, उसकी एक तस्वीर ली जाती है। साझा करना कब रुका या शुरू हुआ, यह भी दर्ज होता है। शुरू करने से पहले निजी चीज़ें बंद कर दें।`,
      });
    }
  }
  if (policy.audio === true) lines.push(AUDIO);
  if (policy.browserEvents) {
    lines.push({
      en: "Each time you leave this tab or window, and each copy and paste, with the time.",
      hi: "हर बार जब आप यह टैब या विंडो छोड़ें, और हर कॉपी और पेस्ट, समय के साथ।",
    });
  }
  if (policy.fullscreen?.enforce === true) {
    lines.push({
      en: "The test is taken in full screen. Each time you leave it is counted, and the questions are covered until you come back.",
      hi: "टेस्ट फ़ुल स्क्रीन में दिया जाता है। हर बार बाहर निकलना गिना जाता है, और वापस आने तक सवाल ढके रहते हैं।",
    });
  }
  if (policy.blockKeys === true || policy.clipboard === "block_outside" || policy.devtools === true) lines.push(BLOCKED);
  const eye = policy.thirdEye ?? null;
  if (eye !== null) {
    const every = often(eye.everySeconds);
    lines.push({
      en: `A second camera: your phone, placed to see your desk, screen and hands. It takes a photo ${every.en}, and four photos of the room before the questions. When it stops sending is recorded.`,
      hi: `एक दूसरा कैमरा: आपका फ़ोन, जो आपकी मेज़, स्क्रीन और हाथ देख सके। यह ${every.hi} एक फ़ोटो लेता है, और सवालों से पहले कमरे की चार फ़ोटो। यह कब फ़ोटो भेजना बंद करे, यह दर्ज होता है।`,
    });
  }
  if (policy.singleDevice === true) {
    lines.push({
      en: "The test runs on one device at a time. Your network address and your browser's name are kept locked with your test, and a change of either, or of device, is recorded.",
      hi: "टेस्ट एक समय में एक ही डिवाइस पर चलता है। आपके नेटवर्क का पता और ब्राउज़र का नाम आपके टेस्ट के साथ ताले में रखा जाता है, और इनमें से कुछ भी, या डिवाइस, बदले तो वह दर्ज होता है।",
    });
  } else {
    lines.push({
      en: "Which network and browser you open the test from, kept only as a code, to see whether two applicants took it from one place.",
      hi: "आप टेस्ट किस नेटवर्क और ब्राउज़र से खोलते हैं, सिर्फ़ एक कोड के रूप में, यह देखने के लिए कि क्या दो आवेदकों ने इसे एक ही जगह से दिया।",
    });
  }
  lines.push({
    en: "How your code is typed: a large amount appearing at once is shown to a reviewer.",
    hi: "आपका कोड कैसे टाइप होता है: एक साथ बहुत सारा कोड आ जाए तो समीक्षक को दिखाया जाता है।",
  });
  lines.push({
    en: "People who decide on your application see all of this. It is kept with your application and erased with it. None of it turns you down by itself.",
    hi: "यह सब वे लोग देखते हैं जो आपके आवेदन पर फ़ैसला करते हैं। इसे आपके आवेदन के साथ रखा और उसी के साथ मिटाया जाता है। इनमें से कोई भी चीज़ अपने आप आपको अस्वीकार नहीं करती।",
  });
  const exits = policy.fullscreen?.autoSubmitAfter ?? null;
  if (exits !== null) {
    automatic.push({
      en: `Automatic: if you leave full screen ${exits} times, your test is handed in as it stands. The company can let you sit it again.`,
      hi: `अपने आप: अगर आप ${exits} बार फ़ुल स्क्रीन छोड़ते हैं, तो आपका टेस्ट जैसा है वैसा ही जमा हो जाता है। कंपनी आपको दोबारा टेस्ट देने दे सकती है।`,
    });
  }
  const switches = policy.tabSwitchAutoSubmitAfter ?? null;
  if (switches !== null) {
    automatic.push({
      en: `Automatic: if you go to another tab or window ${switches} times, your test is handed in as it stands. The company can let you sit it again.`,
      hi: `अपने आप: अगर आप ${switches} बार किसी दूसरे टैब या विंडो पर जाते हैं, तो आपका टेस्ट जैसा है वैसा ही जमा हो जाता है। कंपनी आपको दोबारा टेस्ट देने दे सकती है।`,
    });
  }
  if (policy.singleScreen === "require") {
    automatic.push({
      en: "Automatic: the test does not begin, and its questions are covered, while a second screen is connected; nor does it begin with a camera made by software.",
      hi: "अपने आप: दूसरी स्क्रीन जुड़ी हो तो टेस्ट शुरू नहीं होता और सवाल ढके रहते हैं; सॉफ़्टवेयर से बने कैमरे के साथ भी टेस्ट शुरू नहीं होता।",
    });
  }
  return { lines, automatic };
}

/** The notice for a test at a level: what the candidate agrees to, by its hash, before anything starts. */
export function testNoticeOf(settings: PrivacySettings, policy: ProctoringPolicy, aiPhotos: boolean): TestNotice {
  const { hash: _, ...base } = noticeOf(settings);
  const { lines, automatic } = testLines(policy, aiPhotos);
  const test = { lines: lines.map((l) => l.en), automatic: automatic.map((l) => l.en), hi: { lines: lines.map((l) => l.hi), automatic: automatic.map((l) => l.hi) } };
  const hash = createHash("sha256").update(canonicalize({ ...base, test: { ...test, version: TEST_NOTICE_VERSION, heading: HEADING } })).digest("hex");
  return { ...base, test, hash };
}

/**
 * The privacy settings a watched test's notice is written from: the company's; or, where it has set none, its name with
 * Parikshaa's grievance officer, as its application pages have (B8). Null: neither, so no such test may be sent.
 */
export async function testPrivacy(org: Organisation, deps: { readonly privacy: Pick<PrivacyStore, "get">; readonly retention: Pick<HirePrivacyStore, "keepDays">; readonly grievance: HireContact | null }): Promise<PrivacySettings | null> {
  const own = await deps.privacy.get(staffScope(org.id));
  if (own !== null) return own;
  if (deps.grievance === null) return null;
  return {
    controllerName: org.name,
    grievanceName: deps.grievance.name,
    grievanceEmail: deps.grievance.email,
    purpose: `To take ${org.name}'s test for the job you applied to.`,
    retentionDays: await hireKeepDays(org.id, deps.retention, deps.privacy),
    noticeVersion: 1,
    updatedAt: new Date(0).toISOString(),
  };
}

/** What a level asks for now; what a candidate agreed to is kept with their attempt. */
export const levelPolicy = (level: unknown): { readonly level: TestLevel; readonly policy: ProctoringPolicy } | null => {
  const named = testLevelOf(level);
  return named === null ? null : { level: named, policy: TEST_LEVEL_POLICIES[named] };
};

/** A company reads this when it asks for both (safe-browser.ts, hire-tests.ts). */
export const NOT_WITH_SAFE_BROWSER = "Strict and Maximum take pictures of the candidate's shared screen, and Safe Exam Browser does not let the screen be shared";

/**
 * A level as it is inside Safe Exam Browser (row 108; docs/hire/lanes/L6.md), where a page cannot count on being given
 * the screen: not on Windows, and on a Mac only by a setting. Secure asks for the screen only to know that nothing
 * else is on it, and keeps no picture: SEB sees to that itself, so nothing is asked. Null: the level cannot do without.
 */
export const inSafeBrowser = (asked: { readonly level: TestLevel; readonly policy: ProctoringPolicy }): { readonly level: TestLevel; readonly policy: ProctoringPolicy } | null => {
  if (asked.level !== "secure") return null;
  const { screenShare: _, ...policy } = asked.policy;
  return { level: asked.level, policy };
};

// --- while the test runs ----------------------------------------------------------------------------------------------------

/** No attempt lasts longer than this from its start, extensions and all: older ones are not looked at by the sweep. */
const LOOK_BACK_MS = 7 * 86_400_000;

export interface StrictTestsOptions {
  readonly live: ContestLiveStore;
  readonly ledger: LedgerStore;
  readonly proctor: ProctorStore;
  readonly proctoring: ProctorService;
  readonly exams: Pick<ExamService, "heartbeat" | "closeIfExpired">;
  readonly lock: SessionLock;
  readonly eye: Pick<EyeService, "sweepAttempts">;
  readonly organisations: () => Promise<readonly OrgId[]>;
  readonly warn: (line: string) => void;
  readonly now?: () => Timestamp;
}

/** A job's tests at the stricter levels while they run: the page's beat, and what the server sees for itself. */
export class StrictTests {
  readonly #o: StrictTestsOptions;
  readonly #now: () => Timestamp;

  constructor(options: StrictTestsOptions) {
    this.#o = options;
    this.#now = options.now ?? (() => Date.now());
  }

  /**
   * The page's beat, in the contest's own shape (contest-live.ts beat), so that one page client serves both: the
   * device's time and what the page sees; back, the clock and the phone. A job's test has no pause, warning or board.
   */
  async beat(claims: AttemptClaims, body: z.infer<typeof C.beatBody>, ip: string, userAgent: string | undefined): Promise<z.infer<typeof C.beatResponse>> {
    const now = this.#now();
    const { lock } = this.#o;
    const { deviceId, face, letter, ...seen } = body;
    const hash = deviceHash(deviceId);
    const place = { ipHmac: lock.ipHmac(ip), uaHash: lock.uaHash(userAgent) };
    const facts = await this.#o.live.beat(staffScope(claims.orgId), {
      attemptId: claims.attemptId,
      contestId: "",
      deviceHash: hash,
      status: { ...seen, ...(face === null ? {} : { face }), ...(letter == null ? {} : { letter }) },
      ...place,
      at: new Date(now),
    });
    if (!facts.active) throw new ContestError(409, "session_superseded", "This test is open on another device");
    lock.prime(claims.attemptId, null, hash, place);
    if (facts.origin?.switched === true) await lock.recordOrigin(claims.orgId, claims.attemptId, hash, facts.origin, ip, userAgent);
    if (facts.offlineSince !== null) {
      await this.#o.proctoring.serverEvent(claims.orgId, claims.attemptId, "online", { gapMs: Math.max(0, now - Date.parse(facts.offlineSince)) }, { when: { key: "offline.server", open: true } });
    }
    const attempt = await this.#o.exams.heartbeat(claims);
    return {
      state: attempt.state,
      now: new Date(now).toISOString(),
      endsAt: new Date(attempt.expiresAt).toISOString(),
      revealAt: new Date(now).toISOString(),
      paused: false,
      warnings: [],
      announcements: 0,
      clarifications: 0,
      eye: facts.eye === null ? null : { state: facts.eye.state as "waiting", phoneLabel: facts.eye.phoneLabel, lastPhotoAt: facts.eye.lastPhotoAt },
      boardVersion: "",
    };
  }

  /** A picture of the shared screen, as a contest takes one (§6.5). */
  screenSnapshot(claims: AttemptClaims, image: string, trigger: string, eventId?: string): Promise<void> {
    return this.#o.proctoring.screenSnapshot(claims, image, trigger, eventId);
  }

  /** What the server sees of the tests running now, every tick of the contest's sweep and by its thresholds. */
  async sweep(now: Timestamp = this.#now()): Promise<number> {
    let recorded = 0;
    for (const orgId of await this.#o.organisations()) {
      try {
        recorded += await this.#org(orgId, now);
      } catch (error) {
        this.#o.warn(`strict tests: ${orgId}: ${error instanceof Error ? error.name : typeof error}`);
      }
    }
    return recorded;
  }

  async #org(orgId: OrgId, now: Timestamp): Promise<number> {
    const watched = await this.#o.ledger.watchedAttempts(staffScope(orgId), new Date(now - LOOK_BACK_MS));
    // Asked only of an attempt there is something to write about, and once a pass: it reads the whole attempt.
    const open = new Map<string, Promise<boolean>>();
    const still = (attemptId: string) => {
      const asked = open.get(attemptId) ?? this.#o.exams.closeIfExpired(orgId, attemptId as never).then((closed) => !closed);
      open.set(attemptId, asked);
      return asked;
    };
    let recorded = 0;
    const alike = new Map<string, { readonly policy: ProctoringPolicy; readonly ids: string[] }>();
    for (const { attemptId, policy } of watched) {
      const key = canonicalize(policy);
      const group = alike.get(key) ?? { policy, ids: [] };
      group.ids.push(attemptId);
      alike.set(key, group);
    }
    for (const { policy, ids } of alike.values()) {
      recorded += await observe(this.#o, orgId, policy, ids, { from: 0, now, still });
      if (policy.thirdEye != null) recorded += await this.#o.eye.sweepAttempts(orgId, ids, policy.thirdEye.everySeconds, now, still);
    }
    return recorded;
  }

  sweepHook(): SweepHook {
    return { name: "strict_tests", tick: async (now) => void (await this.sweep(now)) };
  }
}
