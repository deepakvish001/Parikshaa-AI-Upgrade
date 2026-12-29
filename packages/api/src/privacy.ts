import { COMPANYS, isTheirs } from "./job-record.js";
import { createHash } from "node:crypto";
import { canonicalize, orgId as toOrgId, type AttemptId, type ContestChecks, type ExamEvent, type OrgId, type ProctoringPolicy, type Timestamp } from "@parikshaa/core";
import {
  AppendRefused,
  staffScope,
  TUTOR_KEEP_DAYS,
  type PrepPlusStore,
  type IdentityStore,
  type InvitationStore,
  type LedgerStore,
  type PrivacyDraft,
  type PrivacySettings,
  type PrivacyStore,
  type ProctorStore,
} from "@parikshaa/store";
import { AttemptError, Forbidden, type CandidateAccess, type ExamService } from "./service.js";
import { can, type Actor } from "./staff-auth.js";
import { isEmailAddress } from "./linear-text.js";

/**
 * The DPDP Act, 2023 (ROADMAP §11): notice and consent before the clock
 * starts, a candidate's own data on request, erasure on request and when the
 * retention period ends.
 *
 * Erasure is crypto-shredding (see `@parikshaa/store` sealing): the attempt's
 * data key is destroyed, so its sealed answers, replies and identity can never
 * be read again, while its chain — and the scores in it — still verify.
 */

/** What Parikshaa collects, stated the same way for every organisation. Part of the notice, so part of its hash. */
export const COLLECTED: readonly string[] = [
  "Your name, email address, phone number and reference (such as a roll number), as the organisation gave them to us.",
  "Your answers, and your replies to any follow-up questions.",
  "When you started, saved, answered and submitted, and whether this page was open — so that invigilators can help.",
  "Your answers and replies are read by an AI model, to score them and to ask follow-up questions. They are not used to train it.",
  "If a test uses the camera — it tells you before it starts — a photo of you and of your photo ID, a photo every few minutes while you answer, and whether you left the tab or full screen. Invigilators look at these; nothing decides anything by itself.",
];

export const RIGHTS: readonly string[] = [
  "See the data held about you: download it from this page once you have finished.",
  "Have it corrected, or erased, by writing to the grievance officer named here. Erasure is permanent; your scores stay, without anything that says who you are or what you wrote.",
  "Withdraw your consent at any time, the same way. Withdrawing does not undo what was done before it.",
  "Complain to the grievance officer, and after that to the Data Protection Board of India.",
];

/** The same, in Hindi (DPDP Act s.5(3): a notice in English or a language of the Eighth Schedule). */
export const NOTICE_HI = {
  collected: [
    "आपका नाम, ईमेल पता, फ़ोन नंबर और संदर्भ (जैसे रोल नंबर), जैसा संस्था ने हमें दिया।",
    "आपके उत्तर, और किसी भी अनुवर्ती प्रश्न पर आपके जवाब।",
    "आपने कब शुरू किया, कब सहेजा, कब उत्तर दिया और कब जमा किया, और क्या यह पेज खुला था — ताकि निरीक्षक आपकी मदद कर सकें।",
    "आपके उत्तर और जवाब एक AI मॉडल पढ़ता है, ताकि उन्हें अंक दे सके और अनुवर्ती प्रश्न पूछ सके। उनसे मॉडल को प्रशिक्षित नहीं किया जाता।",
    "अगर परीक्षा कैमरे का उपयोग करती है — शुरू होने से पहले बताया जाता है — तो आपकी और आपके फ़ोटो पहचान-पत्र की एक फ़ोटो, उत्तर देते समय हर कुछ मिनट में एक फ़ोटो, और क्या आपने टैब या फ़ुल स्क्रीन छोड़ी। निरीक्षक इन्हें देखते हैं; इनमें से कोई भी चीज़ अपने आप कुछ तय नहीं करती।",
  ],
  rights: [
    "अपने बारे में रखा गया डेटा देखें: परीक्षा समाप्त करने के बाद इसे इसी पेज से डाउनलोड करें।",
    "यहाँ दिए गए शिकायत अधिकारी को लिखकर इसे सुधरवाएँ या मिटवाएँ। मिटाना स्थायी है; आपके अंक बने रहते हैं, पर यह नहीं कि आप कौन हैं या आपने क्या लिखा।",
    "अपनी सहमति कभी भी वापस लें, इसी तरह। वापस लेने से पहले जो हो चुका है, वह नहीं बदलता।",
    "शिकायत अधिकारी से शिकायत करें, और उसके बाद भारतीय डेटा संरक्षण बोर्ड से।",
  ],
} as const;

export interface Notice {
  readonly version: number;
  /** SHA-256 of the notice's canonical form: what a consent in the ledger commits to. */
  readonly hash: string;
  readonly controllerName: string;
  readonly purpose: string;
  readonly retentionDays: number;
  readonly grievance: { readonly name: string; readonly email: string };
  readonly collected: readonly string[];
  readonly rights: readonly string[];
  /** The standing parts in other languages; hashed with the rest, so a consent covers whichever was read. */
  readonly translations: { readonly hi: { readonly collected: readonly string[]; readonly rights: readonly string[] } };
}

export function noticeOf(settings: PrivacySettings): Notice {
  const body = {
    version: settings.noticeVersion,
    controllerName: settings.controllerName,
    purpose: settings.purpose,
    retentionDays: settings.retentionDays,
    grievance: { name: settings.grievanceName, email: settings.grievanceEmail },
    collected: COLLECTED,
    rights: RIGHTS,
    translations: { hi: NOTICE_HI },
  };
  return { ...body, hash: createHash("sha256").update(canonicalize(body)).digest("hex") };
}

// --- a proctored contest's notice (docs/learn/CONTEST.md §7.3, §12.2; lane C1c) ---------------------------------------------

/** The version of the contest's lines: hashed with them, so a consent commits to the wording it was shown. */
export const PROCTOR_NOTICE_VERSION = 3;
/** The guardian's notice's version (§12.2). */
export const GUARDIAN_NOTICE_VERSION = 2;

/** What heads a contest's `automatic` lines, as the page shows them. */
export const AUTOMATIC_HEADING = { en: "In this contest, these things happen by themselves:", hi: "इस प्रतियोगिता में ये चीज़ें अपने आप होती हैं:" } as const;

/** The contest's settings its notice depends on, besides its proctoring policy. */
export interface NoticeContest {
  /** Days after the results are published that photos are kept (exam_contests.media_keep_days). */
  readonly mediaKeepDays: number;
  /**
   * The organisation's number of reviewers (integrity_min_reviewers, §12.1): 1, one person decides and checks a finding,
   * and the notice says so; 2 or 3, a second person agrees. Not given: the notice says "reviewers", true either way.
   */
  readonly minReviewers?: number;
  /** The contest's own checks (core contest-checks.ts): those that keep something of the candidate say so. */
  readonly checks?: ContestChecks;
}

/** A contest's notice: the organisation's, and the lines its proctoring adds, English and Hindi. */
export interface ContestNotice extends Notice {
  readonly contest: {
    readonly lines: readonly string[];
    readonly automatic: readonly string[];
    readonly hi: { readonly lines: readonly string[]; readonly automatic: readonly string[] };
  };
}

/** The guardian's notice (§12.2): English, Hindi and Hinglish. */
export interface GuardianNotice {
  readonly version: number;
  readonly hash: string;
  readonly lines: readonly string[];
  readonly hi: readonly string[];
  readonly hiLatn: readonly string[];
}

export type Lines = { readonly en: string; readonly hi: string };
type GuardianLines = Lines & { readonly hiLatn: string };

/** The microphone (policy.audio): its loudness is measured on the device; no sound is recorded or sent (core domain.ts). */
export const AUDIO: Lines = {
  en: "Your microphone: how loud it is around you is measured on your own device. No sound is recorded or sent; only that speech or noise was heard, and when, is kept for a reviewer.",
  hi: "आपका माइक्रोफ़ोन: आपके आस-पास कितनी आवाज़ है, यह आपके अपने डिवाइस पर मापा जाता है। कोई आवाज़ रिकॉर्ड या भेजी नहीं जाती; सिर्फ़ यह कि बोलना या शोर सुना गया, और कब, समीक्षक के लिए रखा जाता है।",
};

/** The face check (policy.faceCheck). */
export const FACE_CHECK: Lines = {
  en: "Your camera's picture is checked on your own device for no face, more than one face, or a face turned away. When it finds one, a camera photo is taken and kept for a reviewer, with what it found and when.",
  hi: "आपके कैमरे की तस्वीर आपके अपने डिवाइस पर जाँची जाती है: कोई चेहरा नहीं, एक से ज़्यादा चेहरे, या चेहरा दूसरी ओर। ऐसा मिलने पर कैमरे की एक फ़ोटो ली जाती है और समीक्षक के लिए रखी जाती है, साथ में क्या मिला और कब।",
};

/** Keys, menus and pastes refused. */
export const BLOCKED: Lines = {
  en: "Which keys and menus were blocked (copy, paste from outside, right-click, print, developer tools), and when.",
  hi: "कौन-सी कुंजियाँ और मेनू रोके गए (कॉपी, बाहर से पेस्ट, राइट-क्लिक, प्रिंट, डेवलपर टूल), और कब।",
};

/** An erased account's contest data waits for the contest's review (§7.5; integrity-store erasableSql). */
const ERASURE: Lines = {
  en: "If you delete your account, your name goes at once. What this contest recorded of you is kept until its review ends (its results published and every finding about you decided), and never more than 180 days after the contest; then it is deleted.",
  hi: "अगर आप अपना खाता मिटाते हैं, तो आपका नाम तुरंत हट जाता है। इस प्रतियोगिता में आपके बारे में जो दर्ज हुआ वह इसकी समीक्षा पूरी होने तक (परिणाम प्रकाशित और आपके बारे में हर निष्कर्ष तय) रखा जाता है, पर प्रतियोगिता के 180 दिन से ज़्यादा कभी नहीं; फिर उसे मिटा दिया जाता है।",
};

/** What becomes of a confirmed finding, as the organisation's number of reviewers makes it true. There is no public record: a page for one needs a new notice. */
function recordLine(minReviewers: number | undefined): Lines {
  const kept = "तो आपको ईमेल से बताया जाता है और आप अपील कर सकते हैं। यह फ़ैसला इस प्रतियोगिता के रिकॉर्ड के साथ रखा जाता है, जहाँ आप, समीक्षक और प्रतियोगिता के आयोजक इसे पढ़ सकते हैं। इसे प्रकाशित नहीं किया जाता।";
  if (minReviewers === 1) {
    return {
      en: "If the organisation's reviewer confirms that a rule was broken (it has one reviewer, who decides and checks a finding alone, and the record says it was a single review), you are told by email and can appeal. The finding is kept with this contest's records, where you, the reviewers and the contest's organisers can read it. It is not published. An appeal is heard no sooner than a day after you make it.",
      hi: `अगर संस्था का समीक्षक पुष्टि करे कि नियम टूटा (उसके पास एक ही समीक्षक है, जो अकेले फ़ैसला करता और जाँचता है, और रिकॉर्ड पर लिखा होता है कि यह एक ही समीक्षक का फ़ैसला था), ${kept} अपील आपके करने के कम से कम एक दिन बाद सुनी जाती है।`,
    };
  }
  if (minReviewers !== undefined && minReviewers >= 2) {
    return {
      en: "If a reviewer confirms that a rule was broken and a second reviewer agrees, you are told by email and can appeal. The finding is kept with this contest's records, where you, the reviewers and the contest's organisers can read it. It is not published.",
      hi: `अगर कोई समीक्षक पुष्टि करे कि नियम टूटा और दूसरा समीक्षक सहमत हो, ${kept}`,
    };
  }
  return { en: "If reviewers confirm that a rule was broken, you are told by email and can appeal. The finding is kept with this contest's records, where you, the reviewers and the contest's organisers can read it. It is not published.", hi: `अगर समीक्षक पुष्टि करें कि नियम टूटा, ${kept}` };
}

/** Whether a policy takes any photo or picture: of the candidate, the screen or the desk. */
const takesPhotos = (p: ProctoringPolicy): boolean =>
  p.identity || p.snapshotEverySeconds !== null || (p.screenShare === true && (p.screenSnapshotEverySeconds ?? null) !== null) || (p.thirdEye ?? null) !== null || p.faceCheck === true;

/**
 * The lines a contest's proctoring adds to the notice (§7.3): only what its policy turns on, so a consent commits to
 * exactly what the candidate was told. `automatic`: what happens by itself, under {@link AUTOMATIC_HEADING}.
 */
export function contestLines(policy: ProctoringPolicy, contest: NoticeContest): { readonly lines: readonly Lines[]; readonly automatic: readonly Lines[] } {
  const lines: Lines[] = [];
  if (policy.screenShare === true && (policy.screenSnapshotEverySeconds ?? null) !== null) {
    lines.push({
      en: "Your whole screen, shared for the whole contest. A picture of it is taken every few minutes and when you leave this page. Close anything personal before you start.",
      hi: "पूरी प्रतियोगिता के दौरान आपकी पूरी स्क्रीन साझा होगी। हर कुछ मिनट में, और जब आप यह पेज छोड़ें, उसकी एक तस्वीर ली जाती है। शुरू करने से पहले निजी चीज़ें बंद कर दें।",
    });
  }
  if (policy.faceCheck === true) {
    lines.push(FACE_CHECK);
  }
  const eye = policy.thirdEye ?? null;
  if (eye !== null) {
    const every = eye.everySeconds === 30 ? { en: "every half minute", hi: "हर आधे मिनट में" } : { en: `every ${eye.everySeconds} seconds`, hi: `हर ${eye.everySeconds} सेकंड में` };
    lines.push({
      en: `A second camera: your phone, placed to see your desk, screen and hands. It takes a photo ${every.en}, and four photos of the room before you start.`,
      hi: `एक दूसरा कैमरा: आपका फ़ोन, जो आपकी मेज़, स्क्रीन और हाथ देख सके। यह ${every.hi} एक फ़ोटो लेता है, और शुरू करने से पहले कमरे की चार फ़ोटो।`,
    });
  }
  if (policy.audio === true) lines.push(AUDIO);
  if (policy.blockKeys === true || policy.clipboard === "block_outside" || policy.devtools === true) {
    lines.push(BLOCKED);
  }
  lines.push({
    en: "Your network address and your browser's name, kept locked with your other data and shown only to the reviewers, so the contest runs on one device at a time and a reviewer can see where it was taken from.",
    hi: "आपके नेटवर्क का पता और आपके ब्राउज़र का नाम, आपके बाकी डेटा के साथ ताले में रखा जाता है और सिर्फ़ समीक्षकों को दिखता है, ताकि प्रतियोगिता एक समय में एक ही डिवाइस पर चले और समीक्षक देख सके कि यह कहाँ से दी गई।",
  });
  lines.push({
    en: "How your code was typed: a very large amount appearing at once is shown to a reviewer.",
    hi: "आपका कोड कैसे टाइप हुआ: एक साथ बहुत सारा कोड आ जाए तो समीक्षक को दिखाया जाता है।",
  });
  lines.push(recordLine(contest.minReviewers));
  if (takesPhotos(policy)) {
    const n = contest.mediaKeepDays;
    lines.push({
      en: `Photos and screen pictures are deleted ${n} days after the results are published. Those a reviewer is still looking at are kept until the review ends, and never more than 180 days after the contest. Your scores and confirmed findings stay.`,
      hi: `फ़ोटो और स्क्रीन की तस्वीरें परिणाम प्रकाशित होने के ${n} दिन बाद मिटा दी जाती हैं। जिन्हें समीक्षक अभी देख रहा है वे समीक्षा पूरी होने तक रहती हैं, पर प्रतियोगिता के 180 दिन से ज़्यादा नहीं। आपके अंक और पुष्ट निष्कर्ष बने रहते हैं।`,
    });
  }
  lines.push(ERASURE);
  const automatic: Lines[] = [];
  const exits = policy.fullscreen?.autoSubmitAfter ?? null;
  if (exits !== null) {
    automatic.push({
      en: `Automatic: if you leave full screen ${exits} times, your contest is submitted. An invigilator can reopen it.`,
      hi: `अपने आप: अगर आप ${exits} बार फ़ुल स्क्रीन छोड़ते हैं, तो आपकी प्रतियोगिता जमा हो जाती है। निरीक्षक उसे फिर खोल सकता है।`,
    });
  }
  const switches = policy.tabSwitchAutoSubmitAfter ?? null;
  if (switches !== null) {
    automatic.push({
      en: `Automatic: if you switch to another tab or window ${switches} times, your contest is submitted. An invigilator can reopen it.`,
      hi: `अपने आप: अगर आप ${switches} बार किसी दूसरे टैब या विंडो पर जाते हैं, तो आपकी प्रतियोगिता जमा हो जाती है। निरीक्षक उसे फिर खोल सकता है।`,
    });
  }
  if (policy.singleScreen === "require") {
    automatic.push({
      en: "Automatic: the contest does not start while a second screen or a virtual camera is connected.",
      hi: "अपने आप: दूसरी स्क्रीन या वर्चुअल कैमरा जुड़ा हो तो प्रतियोगिता शुरू नहीं होती।",
    });
  }
  return { lines, automatic };
}

/** What the contest's own checks keep of a candidate, for their notice and a guardian's; none for a contest without them. */
export function contestCheckLines(checks: ContestChecks | undefined): readonly { readonly own: Lines; readonly guardian: GuardianLines }[] {
  const lines: { own: Lines; guardian: GuardianLines }[] = [];
  if (checks?.watermark === true) {
    lines.push({
      own: {
        en: "A faint code across the contest's page that stands for you. If a photo of the page turns up, a reviewer can find whose page it was.",
        hi: "प्रतियोगिता के पेज पर एक हल्का कोड, जो आपको दर्शाता है। अगर पेज की कोई फ़ोटो सामने आए, तो समीक्षक पता कर सकता है कि वह किसका पेज था।",
      },
      guardian: {
        en: "A faint code across the contest's page stands for them. If a photo of the page turns up, a reviewer can find whose page it was.",
        hi: "प्रतियोगिता के पेज पर एक हल्का कोड उन्हें दर्शाता है। अगर पेज की कोई फ़ोटो सामने आए, तो समीक्षक पता कर सकता है कि वह किसका पेज था।",
        hiLatn: "Contest ke page par ek halka code unhe darshata hai. Agar page ki koi photo saamne aaye, to reviewer pata kar sakta hai ki woh kiska page tha.",
      },
    });
  }
  if (checks?.codeQuestions === true) {
    lines.push({
      own: {
        en: "After you finish, your answers to two short questions about your own accepted code, kept locked with your other data for a reviewer to read. They change no score.",
        hi: "खत्म करने के बाद, आपके अपने स्वीकृत कोड पर दो छोटे सवालों के आपके जवाब, जो आपके बाकी डेटा के साथ ताले में रखे जाते हैं ताकि समीक्षक पढ़ सके। इनसे कोई अंक नहीं बदलता।",
      },
      guardian: {
        en: "After they finish, their answers to two short questions about their own code are kept locked for a reviewer to read. They change no score.",
        hi: "खत्म करने के बाद, उनके अपने कोड पर दो छोटे सवालों के उनके जवाब ताले में रखे जाते हैं ताकि समीक्षक पढ़ सके। इनसे कोई अंक नहीं बदलता।",
        hiLatn: "Khatam karne ke baad, unke apne code par do chhote sawaalon ke unke jawab taale me rakhe jaate hain taaki reviewer padh sake. Inse koi score nahi badalta.",
      },
    });
  }
  return lines;
}

/**
 * The notice a contest's candidate agrees to in the lobby (§7.3): the organisation's (noticeOf) and the lines its
 * proctoring adds, English and Hindi. Its hash covers all of it and {@link PROCTOR_NOTICE_VERSION}, so the same
 * organisation's contests with different policies have different notices, and a change to a policy changes the hash.
 */
export function contestNoticeOf(settings: PrivacySettings, policy: ProctoringPolicy, contest: NoticeContest): ContestNotice {
  const base = noticeOf(settings);
  const { lines: proctoring, automatic } = contestLines(policy, contest);
  const lines = [...proctoring, ...contestCheckLines(contest.checks).map((l) => l.own)];
  const extra = {
    lines: lines.map((l) => l.en),
    automatic: automatic.map((l) => l.en),
    hi: { lines: lines.map((l) => l.hi), automatic: automatic.map((l) => l.hi) },
  };
  const { hash: _, ...body } = base;
  const hashed = { ...body, contest: { ...extra, version: PROCTOR_NOTICE_VERSION, heading: AUTOMATIC_HEADING } };
  return { ...base, contest: extra, hash: createHash("sha256").update(canonicalize(hashed)).digest("hex") };
}

/**
 * The guardian's notice (§12.2): what their child's contest records and why their consent is asked, in English, Hindi
 * and Hinglish, from the same policy.
 */
export function guardianNoticeOf(settings: PrivacySettings, policy: ProctoringPolicy, contest: NoticeContest): GuardianNotice {
  const automatic = guardianAutomatic(policy);
  const lines: GuardianLines[] = [
    {
      en: `Your child wants to take a proctored coding contest on Parikshaa, run by ${settings.controllerName}. They are under 18, so we ask for your consent first (Digital Personal Data Protection Act, 2023, section 9).`,
      hi: `आपका बच्चा Parikshaa पर ${settings.controllerName} की एक निगरानी वाली कोडिंग प्रतियोगिता देना चाहता है। उसकी उम्र 18 से कम है, इसलिए हम पहले आपकी सहमति माँगते हैं (डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम, 2023, धारा 9)।`,
      hiLatn: `Aapka bachcha Parikshaa par ${settings.controllerName} ka ek proctored coding contest dena chahta hai. Uski umar 18 se kam hai, isliye hum pehle aapki sahmati maangte hain (Digital Personal Data Protection Act, 2023, section 9).`,
    },
    automatic.length === 0
      ? {
          en: "While it runs, what their browser reports is recorded: leaving the page or full screen, copying and pasting, and how the code was typed, with the time of each. A person looks at these; only people decide anything, never a machine.",
          hi: "प्रतियोगिता के दौरान उनका ब्राउज़र जो बताता है वह दर्ज होता है: पेज या फ़ुल स्क्रीन छोड़ना, कॉपी और पेस्ट, और कोड कैसे टाइप हुआ, हर एक के समय के साथ। इन्हें एक व्यक्ति देखता है; कोई भी फ़ैसला सिर्फ़ लोग करते हैं, कोई मशीन नहीं।",
          hiLatn: "Contest ke dauraan unka browser jo batata hai woh record hota hai: page ya full screen chhodna, copy aur paste, aur code kaise type hua, har ek ke samay ke saath. Inhe ek insaan dekhta hai; faisla sirf log karte hain, koi machine nahi.",
        }
      : {
          en: "While it runs, what their browser reports is recorded: leaving the page or full screen, copying and pasting, and how the code was typed, with the time of each. A person looks at these and decides about them; only the things said below happen by themselves.",
          hi: "प्रतियोगिता के दौरान उनका ब्राउज़र जो बताता है वह दर्ज होता है: पेज या फ़ुल स्क्रीन छोड़ना, कॉपी और पेस्ट, और कोड कैसे टाइप हुआ, हर एक के समय के साथ। इन्हें एक व्यक्ति देखता है और उन पर फ़ैसला करता है; अपने आप सिर्फ़ वही होता है जो नीचे लिखा है।",
          hiLatn: "Contest ke dauraan unka browser jo batata hai woh record hota hai: page ya full screen chhodna, copy aur paste, aur code kaise type hua, har ek ke samay ke saath. Inhe ek insaan dekhta hai aur unpar faisla karta hai; apne aap sirf wahi hota hai jo neeche likha hai.",
        },
    ...automatic,
  ];
  if (policy.identity) {
    lines.push({
      en: "Their camera, before they start: a photo of them and of a photo ID, for a person to check.",
      hi: "शुरू करने से पहले उनका कैमरा: उनकी और एक फ़ोटो पहचान-पत्र की फ़ोटो, जिसे एक व्यक्ति जाँचता है।",
      hiLatn: "Shuru karne se pehle unka camera: unki aur ek photo ID ki photo, jise ek insaan jaanchta hai.",
    });
  }
  if (policy.snapshotEverySeconds !== null) {
    lines.push({
      en: "Their camera while they work: a photo every few minutes.",
      hi: "काम करते समय उनका कैमरा: हर कुछ मिनट में एक फ़ोटो।",
      hiLatn: "Kaam karte samay unka camera: har kuch minute me ek photo.",
    });
  }
  if (policy.audio === true) {
    lines.push({
      en: "Their microphone: how loud it is around them is measured on their own device. No sound is recorded or sent; only that speech or noise was heard, and when.",
      hi: "उनका माइक्रोफ़ोन: उनके आस-पास कितनी आवाज़ है, यह उनके अपने डिवाइस पर मापा जाता है। कोई आवाज़ रिकॉर्ड या भेजी नहीं जाती; सिर्फ़ यह कि बोलना या शोर सुना गया, और कब।",
      hiLatn: "Unka microphone: unke aas-paas kitni awaaz hai, yeh unke apne device par maapa jaata hai. Koi awaaz record ya bheji nahi jaati; sirf yeh ki bolna ya shor suna gaya, aur kab.",
    });
  }
  if (policy.faceCheck === true) {
    lines.push({
      en: "Their camera's picture is checked on their own device for no face, more than one face, or a face turned away; a photo is kept for a reviewer when it finds one.",
      hi: "उनके कैमरे की तस्वीर उनके अपने डिवाइस पर जाँची जाती है: कोई चेहरा नहीं, एक से ज़्यादा चेहरे, या चेहरा दूसरी ओर; ऐसा मिलने पर समीक्षक के लिए एक फ़ोटो रखी जाती है।",
      hiLatn: "Unke camera ki tasveer unke apne device par jaanchi jaati hai: koi chehra nahi, ek se zyada chehre, ya chehra doosri taraf; aisa milne par reviewer ke liye ek photo rakhi jaati hai.",
    });
  }
  if (policy.screenShare === true && (policy.screenSnapshotEverySeconds ?? null) !== null) {
    lines.push({
      en: "Their whole screen is shared for the whole contest, and a picture of it is taken every few minutes.",
      hi: "पूरी प्रतियोगिता के दौरान उनकी पूरी स्क्रीन साझा होती है, और हर कुछ मिनट में उसकी एक तस्वीर ली जाती है।",
      hiLatn: "Poore contest ke dauraan unki poori screen share hoti hai, aur har kuch minute me uski ek tasveer li jaati hai.",
    });
  }
  const eye = policy.thirdEye ?? null;
  if (eye !== null) {
    const s = eye.everySeconds;
    lines.push({
      en: `Their phone, placed on the desk as a second camera, takes a photo every ${s} seconds, and four of the room before they start.`,
      hi: `मेज़ पर दूसरे कैमरे की तरह रखा उनका फ़ोन हर ${s} सेकंड में एक फ़ोटो लेता है, और शुरू करने से पहले कमरे की चार फ़ोटो।`,
      hiLatn: `Mez par doosre camera ki tarah rakha unka phone har ${s} second me ek photo leta hai, aur shuru karne se pehle kamre ki chaar photo.`,
    });
  }
  lines.push({
    en: "Their network address and browser's name, kept locked and shown only to the reviewers.",
    hi: "उनके नेटवर्क का पता और ब्राउज़र का नाम, ताले में रखा जाता है और सिर्फ़ समीक्षकों को दिखता है।",
    hiLatn: "Unke network ka pata aur browser ka naam, taale me rakha jaata hai aur sirf reviewers ko dikhta hai.",
  });
  lines.push(...contestCheckLines(contest.checks).map((l) => l.guardian));
  if (takesPhotos(policy)) {
    const n = contest.mediaKeepDays;
    lines.push({
      en: `Photos are deleted ${n} days after the results are published, and never kept more than 180 days after the contest.`,
      hi: `फ़ोटो परिणाम प्रकाशित होने के ${n} दिन बाद मिटा दी जाती हैं, और प्रतियोगिता के 180 दिन से ज़्यादा कभी नहीं रखी जातीं।`,
      hiLatn: `Photos result publish hone ke ${n} din baad mita di jaati hain, aur contest ke 180 din se zyada kabhi nahi rakhi jaatin.`,
    });
  }
  lines.push({
    en: "If their account is deleted, what the contest recorded of them is kept until its review ends, and never more than 180 days after the contest; then it is deleted.",
    hi: "अगर उनका खाता मिटाया जाता है, तो प्रतियोगिता में उनके बारे में जो दर्ज हुआ वह इसकी समीक्षा पूरी होने तक रखा जाता है, पर प्रतियोगिता के 180 दिन से ज़्यादा कभी नहीं; फिर उसे मिटा दिया जाता है।",
    hiLatn: "Agar unka account mitaya jaata hai, to contest me unke baare me jo record hua woh iski review poori hone tak rakha jaata hai, par contest ke 180 din se zyada kabhi nahi; phir use mita diya jaata hai.",
  });
  lines.push({
    en: "If reviewers confirm that a rule was broken, they are told by email and can appeal. The finding is kept with this contest's records. It is not published.",
    hi: "अगर समीक्षक पुष्टि करें कि नियम टूटा, तो उन्हें ईमेल से बताया जाता है और वे अपील कर सकते हैं। यह फ़ैसला इस प्रतियोगिता के रिकॉर्ड के साथ रखा जाता है। इसे प्रकाशित नहीं किया जाता।",
    hiLatn: "Agar reviewers pakka karein ki niyam toota, to unhe email se bataya jaata hai aur woh appeal kar sakte hain. Yeh faisla is contest ke records ke saath rakha jaata hai. Ise publish nahi kiya jaata.",
  });
  lines.push({
    en: `You may withdraw this consent at any time by writing to the grievance officer, ${settings.grievanceName} (${settings.grievanceEmail}). Withdrawing stops the contest for them; it does not undo what was recorded before.`,
    hi: `आप शिकायत अधिकारी, ${settings.grievanceName} (${settings.grievanceEmail}), को लिखकर यह सहमति कभी भी वापस ले सकते हैं। वापस लेने से उनकी प्रतियोगिता रुक जाती है; पहले जो दर्ज हो चुका है वह नहीं बदलता।`,
    hiLatn: `Aap grievance officer, ${settings.grievanceName} (${settings.grievanceEmail}), ko likh kar ye sahmati kabhi bhi wapas le sakte hain. Wapas lene se unka contest ruk jaata hai; pehle jo record ho chuka hai woh nahi badalta.`,
  });
  lines.push({
    en: "By agreeing, you confirm that you are their parent or legal guardian, and 18 or older.",
    hi: "सहमति देकर आप पुष्टि करते हैं कि आप उनके माता-पिता या कानूनी अभिभावक हैं, और 18 वर्ष या उससे अधिक के हैं।",
    hiLatn: "Sahmati de kar aap pakka karte hain ki aap unke mata-pita ya kanooni abhibhavak hain, aur 18 saal ya usse bade hain.",
  });
  const body = { version: GUARDIAN_NOTICE_VERSION, lines: lines.map((l) => l.en), hi: lines.map((l) => l.hi), hiLatn: lines.map((l) => l.hiLatn) };
  return { ...body, hash: createHash("sha256").update(canonicalize(body)).digest("hex") };
}

/** What happens by itself in the guardian's words (the learner's notice says the same, under {@link AUTOMATIC_HEADING}). */
function guardianAutomatic(policy: ProctoringPolicy): GuardianLines[] {
  const out: GuardianLines[] = [];
  const exits = policy.fullscreen?.autoSubmitAfter ?? null;
  if (exits !== null) {
    out.push({
      en: `By itself: if they leave full screen ${exits} times, their contest is submitted. An invigilator can reopen it.`,
      hi: `अपने आप: अगर वे ${exits} बार फ़ुल स्क्रीन छोड़ते हैं, तो उनकी प्रतियोगिता जमा हो जाती है। निरीक्षक उसे फिर खोल सकता है।`,
      hiLatn: `Apne aap: agar woh ${exits} baar full screen chhodte hain, to unka contest submit ho jaata hai. Invigilator use phir khol sakta hai.`,
    });
  }
  const switches = policy.tabSwitchAutoSubmitAfter ?? null;
  if (switches !== null) {
    out.push({
      en: `By itself: if they switch to another tab or window ${switches} times, their contest is submitted. An invigilator can reopen it.`,
      hi: `अपने आप: अगर वे ${switches} बार किसी दूसरे टैब या विंडो पर जाते हैं, तो उनकी प्रतियोगिता जमा हो जाती है। निरीक्षक उसे फिर खोल सकता है।`,
      hiLatn: `Apne aap: agar woh ${switches} baar doosre tab ya window par jaate hain, to unka contest submit ho jaata hai. Invigilator use phir khol sakta hai.`,
    });
  }
  if (policy.singleScreen === "require") {
    out.push({
      en: "By itself: the contest does not start while a second screen or a virtual camera is connected.",
      hi: "अपने आप: दूसरी स्क्रीन या वर्चुअल कैमरा जुड़ा हो तो प्रतियोगिता शुरू नहीं होती।",
      hiLatn: "Apne aap: doosri screen ya virtual camera juda ho to contest shuru nahi hota.",
    });
  }
  return out;
}

/** Thrown when an invitation is opened for the first time without agreeing to the current notice. */
export class ConsentRequired extends Error {
  constructor(readonly notice: Notice) {
    super("The privacy notice must be agreed to before the attempt starts");
    this.name = "ConsentRequired";
  }
}

/** A kind of record the retention sweep removes once older than the organisation's period. */
export interface RetainedRecords {
  readonly kind: string;
  sweep(orgId: OrgId, before: Date): Promise<number>;
}

/** A candidate's own data, as they may download it (DPDP s.11). */
export interface CandidateData {
  /** In a job's test: what is not here, and whose it is. */
  readonly note?: string;
  readonly generatedAt: string;
  readonly organisation: string;
  readonly exam: { readonly id: string; readonly title: string };
  readonly you: { readonly reference: string; readonly name: string; readonly email: string | null; readonly phone: string | null } | null;
  readonly consent: { readonly noticeVersion: number; readonly noticeHash: string; readonly at: number } | null;
  readonly erased: boolean;
  readonly answers: readonly { readonly questionId: string; readonly answer: string; readonly at: number }[];
  readonly followUps: readonly { readonly questionId: string; readonly question: string; readonly reply: string | null; readonly at: number }[];
  /** What they asked the AI assistant on AI-fluency questions, and its answers. */
  readonly assists: readonly { readonly questionId: string; readonly prompt: string; readonly reply: string; readonly at: number }[];
  readonly timeline: readonly { readonly at: number; readonly event: string }[];
  /** A proctored exam's photos (not the images: ask the grievance officer for those) and what the browser reported. */
  readonly proctoring: {
    readonly photos: readonly { readonly kind: string; readonly takenAt: string; readonly sha256: string }[];
    readonly events: readonly { readonly kind: string; readonly at: string }[];
  } | null;
}

const MIN_TEXT = 2;
/** Contest photos one call of the retention sweep deletes, and how long one organisation's go on in a sweep (§7.4). */
const MEDIA_BATCH = 2_000;
const MEDIA_SWEEP_MS = 60_000;
/** An error's kind, never its message: a database's can quote a row. */
const kindOf = (error: unknown): string => (error instanceof Error ? error.name : typeof error);

export class PrivacyService {
  readonly #o: {
    readonly store: LedgerStore;
    readonly privacy: PrivacyStore;
    readonly invitations: InvitationStore;
    readonly identity: IdentityStore;
    readonly exams: ExamService;
    readonly proctor: ProctorStore | null;
    readonly records: readonly RetainedRecords[];
    readonly tutor: PrepPlusStore | null;
    readonly now: () => number;
    readonly warn: (line: string) => void;
  };

  constructor(options: {
    store: LedgerStore;
    privacy: PrivacyStore;
    invitations: InvitationStore;
    identity: IdentityStore;
    exams: ExamService;
    proctor?: ProctorStore | null;
    /** Records outside attempts that the retention period also covers: finished interviews (T1). */
    records?: readonly RetainedRecords[];
    /** Where what Sahayak said is kept: deleted after `TUTOR_KEEP_DAYS`. */
    tutor?: PrepPlusStore | null;
    now?: () => number;
    /** A sweep step that failed, for the operator (its kind only). */
    warn?: (line: string) => void;
  }) {
    this.#o = {
      ...options,
      proctor: options.proctor ?? null,
      records: options.records ?? [],
      tutor: options.tutor ?? null,
      now: options.now ?? (() => Date.now()),
      warn: options.warn ?? ((line) => process.emitWarning(line)),
    };
  }

  // --- settings ---------------------------------------------------------------

  async settings(actor: Actor): Promise<{ settings: PrivacySettings | null; notice: Notice | null }> {
    if (!can(actor, "org:manage")) throw new Forbidden("org:manage");
    const settings = await this.#o.privacy.get(staffScope(actor.orgId));
    return { settings, notice: settings === null ? null : noticeOf(settings) };
  }

  async saveSettings(actor: Actor, draft: PrivacyDraft): Promise<{ settings: PrivacySettings; notice: Notice }> {
    if (!can(actor, "org:manage")) throw new Forbidden("org:manage");
    const trimmed = {
      controllerName: draft.controllerName.trim(),
      grievanceName: draft.grievanceName.trim(),
      grievanceEmail: draft.grievanceEmail.trim(),
      purpose: draft.purpose.trim(),
      retentionDays: draft.retentionDays,
    };
    if ([trimmed.controllerName, trimmed.grievanceName, trimmed.purpose].some((t) => t.length < MIN_TEXT)) {
      throw new AttemptError("invalid_privacy", "The organisation, grievance officer and purpose are all needed");
    }
    if (!isEmailAddress(trimmed.grievanceEmail)) {
      throw new AttemptError("invalid_privacy", "The grievance officer needs an email address candidates can write to");
    }
    const settings = await this.#o.privacy.put(staffScope(actor.orgId), trimmed, new Date(this.#o.now()));
    await this.#o.exams.recordAudit(actor, "privacy.saved", actor.orgId, {
      noticeVersion: settings.noticeVersion,
      retentionDays: settings.retentionDays,
    });
    return { settings, notice: noticeOf(settings) };
  }

  /** The notice a candidate of this organisation must agree to, if it has set one. */
  async noticeFor(orgId: OrgId): Promise<Notice | null> {
    const settings = await this.#o.privacy.get(staffScope(orgId));
    return settings === null ? null : noticeOf(settings);
  }

  /** A proctored contest's notice (contestNoticeOf) for this organisation, if it has set its privacy settings. */
  async contestNoticeFor(orgId: OrgId, policy: ProctoringPolicy, contest: NoticeContest): Promise<ContestNotice | null> {
    const settings = await this.#o.privacy.get(staffScope(orgId));
    return settings === null ? null : contestNoticeOf(settings, policy, contest);
  }

  /** A guardian's notice (guardianNoticeOf) for this organisation's contest, if it has set its privacy settings. */
  async guardianNoticeFor(orgId: OrgId, policy: ProctoringPolicy, contest: NoticeContest): Promise<GuardianNotice | null> {
    const settings = await this.#o.privacy.get(staffScope(orgId));
    return settings === null ? null : guardianNoticeOf(settings, policy, contest);
  }

  // --- a candidate's own data ---------------------------------------------------

  async candidateData(access: CandidateAccess): Promise<CandidateData> {
    const scope = staffScope(access.orgId);
    const { opened, erasedAt } = await this.#ledger(access.orgId, access.attemptId);
    const first = opened[0]?.event;
    if (first === undefined || first.type !== "attempt_started") throw new AttemptError("not_found", "No such attempt");
    const [exam, invitation, org] = await Promise.all([
      this.#o.store.loadExamFor(scope, first.examId, access.attemptId),
      this.#o.invitations.byAttempt(scope, access.attemptId),
      this.#o.identity.getOrganisation(access.orgId),
    ]);

    const answers: { questionId: string; answer: string; at: number }[] = [];
    const followUps: { questionId: string; question: string; reply: string | null; at: number; probeId: string }[] = [];
    const assists: { questionId: string; prompt: string; reply: string; at: number }[] = [];
    let consent: CandidateData["consent"] = null;
    for (const { event, timestamp } of opened) {
      if (event.type === "answer_submitted") answers.push({ questionId: event.response.questionId, answer: event.response.answer, at: timestamp });
      if (event.type === "viva_probed") followUps.push({ questionId: event.probe.questionId, question: event.probe.prompt, reply: null, at: timestamp, probeId: event.probe.id });
      if (event.type === "viva_replied") {
        const probe = followUps.find((f) => f.probeId === event.exchange.probeId);
        if (probe !== undefined) probe.reply = event.exchange.reply;
      }
      if (event.type === "ai_assisted") assists.push({ questionId: event.exchange.questionId, prompt: event.exchange.prompt, reply: event.exchange.reply, at: timestamp });
      if (event.type === "consent_given") consent = { noticeVersion: event.noticeVersion, noticeHash: event.noticeHash, at: timestamp };
    }

    const jobTest = await this.#o.invitations.ofJob(scope, access.attemptId);
    return {
      ...(jobTest ? { note: COMPANYS } : {}),
      generatedAt: new Date(this.#o.now()).toISOString(),
      organisation: org?.name ?? access.orgId,
      exam: { id: first.examId, title: exam?.title ?? first.examId },
      you:
        invitation === null || erasedAt
          ? null
          : { reference: invitation.candidateRef, name: invitation.name, email: invitation.email ?? null, phone: invitation.phone ?? null },
      consent,
      erased: erasedAt,
      answers,
      followUps: followUps.map(({ probeId: _, ...f }) => f),
      assists,
      // What happened when, in the words a receipt uses — no scores or verdicts.
      timeline: opened.filter((e) => TIMELINE.has(e.event.type) && (!jobTest || isTheirs(e.event.type))).map((e) => ({ at: e.timestamp, event: e.event.type })),
      proctoring:
        exam?.policy.proctoring === undefined || this.#o.proctor === null
          ? null
          : {
              photos: (await this.#o.proctor.media(scope, access.attemptId)).map(({ kind, takenAt, sha256 }) => ({ kind, takenAt, sha256 })),
              events: await this.#o.proctor.events(scope, access.attemptId),
            },
    };
  }

  async #ledger(orgId: OrgId, attemptId: AttemptId) {
    const { opened } = await this.#o.store.loadBoth(staffScope(orgId), attemptId);
    return { opened, erasedAt: opened.some((e) => e.event.type === "data_erased") };
  }

  // --- erasure ------------------------------------------------------------------

  /**
   * Erase an attempt as part of erasing its applicant's application
   * (docs/HIRE-V2.md §10 S3), with no staff member behind it. One still open
   * whose time has not run out is left: "open", to be tried again.
   */
  async eraseForHire(orgId: OrgId, attemptId: AttemptId): Promise<"erased" | "open"> {
    const scope = staffScope(orgId);
    try {
      if (!(await this.#o.exams.closeIfExpired(orgId, attemptId))) return "open";
      if (await this.#o.store.erase(scope, attemptId, "request", { guard: closedOnly })) {
        await this.#o.store.appendAudit(scope, { actorKind: "system", actorId: null, action: "attempt.erased", target: attemptId, detail: { reason: "request" } });
      }
      return "erased";
    } catch (error) {
      if (error instanceof AppendRefused) return "open";
      // Its id was claimed and it never started, or it was erased before: there is nothing of it to read.
      if ((error instanceof AttemptError && error.code === "not_found") || (error instanceof Error && error.message.startsWith("No such attempt"))) return "erased";
      throw error;
    }
  }

  /**
   * Erase an attempt's personal data at the candidate's request. A person's
   * decision, like voiding: irreversible, so never an API key's.
   */
  async erase(actor: Actor, attemptId: AttemptId): Promise<{ erased: boolean }> {
    if (!can(actor, "org:manage")) throw new Forbidden("org:manage");
    if (actor.kind !== "user") throw new Forbidden("org:manage");
    const scope = staffScope(actor.orgId);
    let erased: boolean;
    try {
      erased = await this.#o.store.erase(scope, attemptId, "request", {
        decidedBy: { userId: actor.id, name: actor.name },
        guard: closedOnly,
      });
    } catch (error) {
      if (error instanceof AppendRefused) throw new AttemptError("invalid_state", error.message);
      if (error instanceof Error && error.message.startsWith("No such attempt")) throw new AttemptError("not_found", error.message);
      throw error;
    }
    if (erased) await this.#o.exams.recordAudit(actor, "attempt.erased", attemptId, { reason: "request" });
    return { erased };
  }

  /**
   * Erase every closed attempt whose organisation's retention period has run
   * out. Safe to run from every instance at once: an erasure takes the
   * attempt's row lock and happens once. A step that fails, in one
   * organisation or on one attempt, is reported (its kind, never its message,
   * which can quote a row) and the sweep goes on with the next: one bad row
   * never holds up everyone else's erasure.
   */
  async sweep(limit = 100): Promise<number> {
    let count = 0;
    for (const org of await this.#o.identity.organisationIds()) {
      const scope = staffScope(toOrgId(org));
      try {
        count += await this.#sweepOrg(scope, limit);
      } catch (error) {
        this.#o.warn(`retention sweep: organisation ${scope.orgId} failed (${kindOf(error)})`);
      }
    }
    return count;
  }

  async #sweepOrg(scope: ReturnType<typeof staffScope>, limit: number): Promise<number> {
    let count = 0;
    const settings = this.#o.records.length === 0 ? null : await this.#o.privacy.get(scope);
    if (settings !== null) {
      const before = new Date(this.#o.now() - settings.retentionDays * 86_400_000);
      for (const records of this.#o.records) {
        const removed = await records.sweep(scope.orgId, before);
        if (removed > 0) {
          count += removed;
          await this.#o.store.appendAudit(scope, { actorKind: "system", actorId: null, action: "records.erased", target: records.kind, detail: { reason: "retention", removed } });
        }
      }
    }
    // A proctored contest's photos past keeping (§7.4): earlier than the attempt's own erasure, and whatever the
    // settings. A batch at a time, until none are left or the time given to it runs out: a large contest has hundreds of
    // thousands, and the notice promises the day they go, not a week later.
    const started = Date.now();
    let photos = 0;
    for (;;) {
      const removed = await this.#o.store.dropContestMedia(scope, this.#o.now() as Timestamp, MEDIA_BATCH);
      photos += removed;
      if (removed < MEDIA_BATCH || Date.now() - started >= MEDIA_SWEEP_MS) break;
    }
    if (photos > 0) {
      count += photos;
      await this.#o.store.appendAudit(scope, { actorKind: "system", actorId: null, action: "contest.media_expired", target: scope.orgId, detail: { reason: "retention", removed: photos } });
    }
    for (const { attemptId, open } of await this.#o.store.dueForErasure(scope, this.#o.now(), limit)) {
      try {
        // Abandoned without being submitted: closed as the next write would
        // have closed it, then erased like any other.
        if (open && !(await this.#o.exams.closeIfExpired(scope.orgId, attemptId))) continue;
        if (await this.#o.store.erase(scope, attemptId, "retention", { guard: closedOnly })) {
          count += 1;
          await this.#o.store.appendAudit(scope, { actorKind: "system", actorId: null, action: "attempt.erased", target: attemptId, detail: { reason: "retention" } });
        }
      } catch (error) {
        // Reopened since it was found: it is not due any more.
        if (error instanceof AppendRefused) continue;
        this.#o.warn(`retention sweep: attempt ${attemptId} of ${scope.orgId} could not be erased (${kindOf(error)})`);
      }
    }
    return count;
  }

  /**
   * Delete what Sahayak said more than `TUTOR_KEEP_DAYS` ago, in every
   * organisation (DPDP: kept no longer than it is useful). Idempotent.
   */
  async sweepTutor(): Promise<number> {
    if (this.#o.tutor === null) return 0;
    const before = new Date(this.#o.now() - TUTOR_KEEP_DAYS * 86_400_000);
    let count = 0;
    for (const org of await this.#o.identity.organisationIds()) count += await this.#o.tutor.purgeTutor(toOrgId(org), before);
    return count;
  }
}

const TIMELINE = new Set<ExamEvent["type"]>([
  "attempt_started",
  "consent_given",
  "answer_submitted",
  "viva_probed",
  "viva_replied",
  "ai_assisted",
  "time_extended",
  "attempt_submitted",
  "attempt_reopened",
  "attempt_graded",
  "attempt_voided",
  "data_erased",
]);

/** An erasure guard: only an attempt that has closed. One still being sat is the candidate's to finish first. */
export function closedOnly(events: readonly ExamEvent[]): string | null {
  let open = true;
  for (const e of events) {
    if (e.type === "attempt_submitted" || e.type === "attempt_graded" || e.type === "attempt_voided") open = false;
    else if (e.type === "attempt_reopened") open = true;
  }
  return open ? "The attempt is still open: it can be erased once it has been submitted" : null;
}
