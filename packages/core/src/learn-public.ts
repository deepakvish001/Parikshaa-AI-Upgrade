/**
 * Landing, blog, pricing, referral, hall of fame, terms, privacy, refunds (TP8): the shapes and pure rules the API, the console and Learn share. Lane H's own file (migration 0109;
 * docs/learn/launch/tp-all/SEAM.md). A client gets its types only (browser.ts), so nothing here reaches the web's
 * first load.
 *
 * Every outside page is one shape, so that one editor writes them all and one check reads them all: search words, and
 * sections in the order staff put them, each on or off, with a heading, words, up to two buttons and a list of items.
 * What a section draws of the site's own (the sheets, the plans, the numbers, the stories) is read live, never typed
 * in: staff cannot write a count or a price here.
 */

/**
 * Words on an outside page: English only (owner, 24 Dec 2026: the platform is in English; a course's lessons keep their
 * own languages). An object, because that is how a page is stored; anything else a stored one holds is never read.
 */
export interface PublicText {
  readonly en: string;
}

export const PUBLIC_PAGE_IDS = ["landing", "blog", "pricing", "hall-of-fame", "referral", "terms", "privacy", "refund"] as const;
export type PublicPageId = (typeof PUBLIC_PAGE_IDS)[number];

/** The pages with legal words (owner, 24 Dec 2026): each has its switch, off until staff turn it on, and shows only what is published. */
export const LEGAL_PAGES = {
  terms: { feature: "termsPage", path: "/terms", label: "Terms" },
  // Not `/privacy` or `/refund`: the API already answers `/api/privacy`, and one name for each address is easier to keep.
  privacy: { feature: "privacyPage", path: "/privacy-policy", label: "Privacy" },
  refund: { feature: "refundPage", path: "/refund-policy", label: "Refunds" },
} as const satisfies Partial<Record<PublicPageId, { readonly feature: string; readonly path: string; readonly label: string }>>;
export type LegalPageId = keyof typeof LEGAL_PAGES;
export const LEGAL_PAGE_IDS = Object.keys(LEGAL_PAGES) as readonly LegalPageId[];

/** The sections each page has; staff turn them on and off, order and write them, and cannot add another kind. */
export const PUBLIC_SECTIONS = {
  landing: ["hero", "numbers", "tracks", "proof", "plan", "courses", "moves", "rounds", "projects", "labs", "ai", "battles", "sahayak", "subjects", "contest", "stages", "features", "demo", "sheets", "free", "companies", "compare", "stories", "note", "faq", "cta"],
  blog: ["hero", "promo"],
  pricing: ["plans", "compare", "faq", "callback", "cta"],
  "hall-of-fame": ["hero"],
  referral: ["hero", "example", "steps", "terms"],
  terms: ["hero", "clauses"],
  privacy: ["hero", "clauses"],
  refund: ["hero", "clauses"],
} as const satisfies Readonly<Record<PublicPageId, readonly string[]>>;
export type PublicSectionId = (typeof PUBLIC_SECTIONS)[PublicPageId][number];

export interface PublicButton {
  readonly label: PublicText;
  /** One of Learn's screens (`practice`, `sheet/arrays`), an address on this site (`/…`), or https. */
  readonly to: string;
}

export interface PublicItem {
  /** What it is listed under: a company, a category of features, a group of questions. */
  readonly tag: PublicText;
  readonly title: PublicText;
  readonly body: PublicText;
  /** Where it leads; "" for nowhere. As a button's. On the landing page an item that names one of Learn's screens is drawn only while that screen is on. */
  readonly to: string;
  /** The demo's code. */
  readonly code: string;
  /** What a comparison says for free and for Plus: `yes`, `no`, or a few words ("3 a day"). */
  readonly free: string;
  readonly plus: string;
  /** The day a company asked it (`2026-11-20`), for the last 30, 60 and 90 days; "" where nobody knows. */
  readonly asked: string;
}

export interface PublicSection {
  readonly id: PublicSectionId;
  readonly on: boolean;
  readonly eyebrow: PublicText;
  readonly title: PublicText;
  /** Markdown. */
  readonly body: PublicText;
  readonly buttons: readonly PublicButton[];
  readonly items: readonly PublicItem[];
}

/** The referral's numbers. They count from when the page is published. */
export interface ReferralRules {
  /** What a friend gets off their first plan, percent. */
  readonly friendPercent: number;
  /** The inviter's reward: percent of what the friend paid, without GST. */
  readonly rewardPercent: number;
  /** Days after a payment before its reward is due, so that a refund comes first. */
  readonly holdDays: number;
  /** A friend's account may be at most this many days old. */
  readonly newAccountDays: number;
  /** Friends' first plans one link counts in a month. */
  readonly monthlyCap: number;
}

export interface PublicPage {
  /** Search and link previews; "" takes the page's own heading. */
  readonly seo: { readonly title: PublicText; readonly description: PublicText };
  readonly sections: readonly PublicSection[];
  /** The referral page's; null on the others. */
  readonly referral: ReferralRules | null;
}

export const PUBLIC_LIMITS = {
  seoTitle: 70,
  seoDescription: 180,
  eyebrow: 60,
  title: 140,
  body: 3000,
  label: 40,
  to: 300,
  tag: 60,
  itemTitle: 160,
  itemBody: 1200,
  code: 1500,
  cell: 40,
  buttons: 2,
  items: 60,
} as const;

export const REFERRAL_LIMITS: Readonly<Record<keyof ReferralRules, { readonly min: number; readonly max: number }>> = {
  friendPercent: { min: 1, max: 50 },
  rewardPercent: { min: 0, max: 50 },
  holdDays: { min: 7, max: 90 },
  newAccountDays: { min: 1, max: 365 },
  monthlyCap: { min: 1, max: 500 },
};

export const BLOG_LIMITS = { title: 140, summary: 300, body: 60_000, tags: 6, tag: 30, slug: 80, author: 80, posts: 1000 } as const;

export interface BlogDraft {
  readonly slug: string;
  readonly title: PublicText;
  readonly summary: PublicText;
  /** Markdown, as a lesson's. */
  readonly body: PublicText;
  readonly tags: readonly string[];
  /** Who wrote it, as shown. A person of the team, or the team. */
  readonly author: string;
  readonly featured: boolean;
  readonly seo: { readonly title: PublicText; readonly description: PublicText };
}

/** A published post in a list: never its body. */
export interface BlogCard {
  readonly slug: string;
  readonly title: PublicText;
  readonly summary: PublicText;
  readonly tags: readonly string[];
  readonly author: string;
  readonly minutes: number;
  readonly featured: boolean;
  readonly publishedAt: string;
  readonly updatedAt: string;
  /** Times it was read, through the site's floor; null below it. */
  readonly views: number | null;
}

const LINK_SCREEN = /^[a-z][a-z0-9-]{0,40}(?:\/[a-z0-9][a-z0-9-]{0,120}){0,2}$/;
/** An address on this site, without `//` or a backslash that a browser reads as one. */
const LINK_HERE = /^\/(?![/\\])[^\s\\"'<>]*$/;
export const publicLinkOk = (to: string): boolean => {
  if (LINK_SCREEN.test(to) || LINK_HERE.test(to)) return true;
  if (!/^https:\/\/[^\s"'<>\\]+$/.test(to)) return false;
  try {
    return new URL(to).username === "";
  } catch {
    return false;
  }
};

export const BLOG_SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const BLOG_TAG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** What a writer leaves where a fact is not known yet: `[to fill]`, `[to fill: the company's name]`. */
const TO_FILL = /\[\s*to(?:\s+be)?[\s_-]*fill/i;

/**
 * Where a page or a post still has a `[to fill]`, by the place (`hero.body`, `clauses.items.2.title`): every field, a
 * section that is off too. The API publishes nothing while there is one.
 */
export function unfilled(value: unknown, at = ""): readonly string[] {
  if (typeof value === "string") return TO_FILL.test(value) ? [at.replace(/\.en$/, "")] : [];
  if (Array.isArray(value)) return value.flatMap((v: unknown, i) => unfilled(v, `${at}.${i + 1}`));
  if (!isObject(value)) return [];
  return Object.entries(value).flatMap(([key, v]) =>
    key === "sections" && Array.isArray(v) ? v.flatMap((s: unknown, i) => unfilled(s, isObject(s) && typeof s["id"] === "string" ? s["id"] : `sections.${i + 1}`)) : unfilled(v, at === "" ? key : `${at}.${key}`),
  );
}

/** Minutes to read a text, at 200 words a minute; at least one. */
export const readingMinutes = (body: string): number => Math.max(1, Math.round(body.split(/\s+/).filter((w) => w !== "").length / 200));

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/** Reads what staff sent, piece by piece, noting what is wrong with where it is. */
class Reader {
  readonly problems: string[] = [];

  text(v: unknown, at: string, max: number, { required = false, lines = false }: { readonly required?: boolean; readonly lines?: boolean } = {}): PublicText {
    const from = isObject(v) ? v : {};
    if (!isObject(v)) this.problems.push(`${at}: words`);
    const raw = from["en"] ?? "";
    if (typeof raw !== "string") {
      this.problems.push(`${at}: words`);
      return { en: "" };
    }
    const en = raw.replace(/\r\n?/g, "\n").trim();
    if (en.length > max) this.problems.push(`${at}: at most ${max} characters`);
    if (!lines && en.includes("\n")) this.problems.push(`${at}: one line`);
    if (required && en === "") this.problems.push(`${at}: write something here`);
    return { en };
  }

  line(v: unknown, at: string, max: number): string {
    if (v === undefined) return "";
    if (typeof v !== "string") {
      this.problems.push(`${at}: words`);
      return "";
    }
    const s = v.trim();
    if (s.length > max || /[\r\n]/.test(s)) this.problems.push(`${at}: one line of at most ${max} characters`);
    return s;
  }

  link(v: unknown, at: string, required: boolean): string {
    const s = this.line(v, at, PUBLIC_LIMITS.to);
    if (s === "" ? required : !publicLinkOk(s)) this.problems.push(`${at}: a screen of Learn (practice), an address on this site (/…) or https://…`);
    return s;
  }

  day(v: unknown, at: string): string {
    const s = this.line(v, at, 10);
    if (s !== "" && !(/^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(Date.parse(`${s}T00:00:00Z`)) && new Date(`${s}T00:00:00Z`).toISOString().startsWith(s))) this.problems.push(`${at}: a day, as 2026-11-20`);
    return s;
  }

  list(v: unknown, at: string, max: number): readonly unknown[] {
    if (v === undefined) return [];
    if (!Array.isArray(v)) {
      this.problems.push(`${at}: a list`);
      return [];
    }
    if (v.length > max) this.problems.push(`${at}: at most ${max}`);
    return v.slice(0, max);
  }

  seo(v: unknown): PublicPage["seo"] {
    const from = isObject(v) ? v : {};
    return {
      title: this.text(from["title"] ?? {}, "seo.title", PUBLIC_LIMITS.seoTitle),
      description: this.text(from["description"] ?? {}, "seo.description", PUBLIC_LIMITS.seoDescription),
    };
  }
}

export type Checked<T> = { readonly ok: true; readonly value: T } | { readonly ok: false; readonly problems: readonly string[] };

/** A page as staff sent it: cleaned, or everything wrong with it. Sections left out of it come back last and off. */
export function readPublicPage(id: PublicPageId, input: unknown): Checked<PublicPage> {
  const r = new Reader();
  if (!isObject(input)) return { ok: false, problems: ["a page"] };
  const known: readonly string[] = PUBLIC_SECTIONS[id];
  const seen = new Set<string>();
  const sections: PublicSection[] = [];
  r.list(input["sections"], "sections", known.length).forEach((raw, i) => {
    const s = isObject(raw) ? raw : {};
    const name = s["id"];
    const at = typeof name === "string" ? name : `sections.${i}`;
    if (typeof name !== "string" || !known.includes(name)) return void r.problems.push(`${at}: not a section of this page`);
    if (seen.has(name)) return void r.problems.push(`${at}: twice`);
    seen.add(name);
    const on = s["on"] === true;
    sections.push({
      id: name as PublicSectionId,
      on,
      eyebrow: r.text(s["eyebrow"] ?? {}, `${at}.eyebrow`, PUBLIC_LIMITS.eyebrow),
      title: r.text(s["title"] ?? {}, `${at}.title`, PUBLIC_LIMITS.title, { required: on }),
      body: r.text(s["body"] ?? {}, `${at}.body`, PUBLIC_LIMITS.body, { lines: true }),
      buttons: r.list(s["buttons"], `${at}.buttons`, PUBLIC_LIMITS.buttons).map((b, k) => {
        const button = isObject(b) ? b : {};
        return { label: r.text(button["label"] ?? {}, `${at}.buttons.${k + 1}.label`, PUBLIC_LIMITS.label, { required: true }), to: r.link(button["to"], `${at}.buttons.${k + 1}.to`, true) };
      }),
      items: r.list(s["items"], `${at}.items`, PUBLIC_LIMITS.items).map((it, k) => {
        const item = isObject(it) ? it : {};
        const where = `${at}.items.${k + 1}`;
        const code = item["code"] ?? "";
        if (typeof code !== "string" || code.length > PUBLIC_LIMITS.code) r.problems.push(`${where}.code: at most ${PUBLIC_LIMITS.code} characters`);
        return {
          tag: r.text(item["tag"] ?? {}, `${where}.tag`, PUBLIC_LIMITS.tag),
          title: r.text(item["title"] ?? {}, `${where}.title`, PUBLIC_LIMITS.itemTitle, { required: true }),
          body: r.text(item["body"] ?? {}, `${where}.body`, PUBLIC_LIMITS.itemBody, { lines: true }),
          to: r.link(item["to"], `${where}.to`, false),
          code: typeof code === "string" ? code : "",
          free: r.line(item["free"], `${where}.free`, PUBLIC_LIMITS.cell),
          plus: r.line(item["plus"], `${where}.plus`, PUBLIC_LIMITS.cell),
          asked: r.day(item["asked"], `${where}.asked`),
        };
      }),
    });
  });
  const none = { en: "" };
  for (const name of known) if (!seen.has(name)) sections.push({ id: name as PublicSectionId, on: false, eyebrow: none, title: none, body: none, buttons: [], items: [] });
  let referral: ReferralRules | null = null;
  if (id === "referral") {
    const from = isObject(input["referral"]) ? input["referral"] : {};
    const numbers = {} as Record<keyof ReferralRules, number>;
    for (const key of Object.keys(REFERRAL_LIMITS) as (keyof ReferralRules)[]) {
      const { min, max } = REFERRAL_LIMITS[key];
      const n = from[key];
      if (typeof n !== "number" || !Number.isInteger(n) || n < min || n > max) r.problems.push(`referral.${key}: a whole number from ${min} to ${max}`);
      numbers[key] = typeof n === "number" ? n : min;
    }
    referral = numbers;
  }
  const page: PublicPage = { seo: r.seo(input["seo"]), sections, referral };
  return r.problems.length > 0 ? { ok: false, problems: r.problems } : { ok: true, value: page };
}

/** A post as staff sent it: cleaned, or everything wrong with it. */
export function readBlogDraft(input: unknown): Checked<BlogDraft> {
  const r = new Reader();
  if (!isObject(input)) return { ok: false, problems: ["a post"] };
  const slug = r.line(input["slug"], "slug", BLOG_LIMITS.slug);
  if (!BLOG_SLUG.test(slug)) r.problems.push("slug: small letters, digits and single hyphens");
  const tags = r.list(input["tags"], "tags", BLOG_LIMITS.tags).map((t) => (typeof t === "string" ? t.trim().toLowerCase() : ""));
  if (tags.some((t) => !BLOG_TAG.test(t) || t.length > BLOG_LIMITS.tag)) r.problems.push(`tags: small letters, digits and hyphens, at most ${BLOG_LIMITS.tag} each`);
  const author = r.line(input["author"], "author", BLOG_LIMITS.author);
  if (author === "") r.problems.push("author: who wrote it");
  const draft: BlogDraft = {
    slug,
    title: r.text(input["title"] ?? {}, "title", BLOG_LIMITS.title, { required: true }),
    summary: r.text(input["summary"] ?? {}, "summary", BLOG_LIMITS.summary, { required: true }),
    body: r.text(input["body"] ?? {}, "body", BLOG_LIMITS.body, { required: true, lines: true }),
    tags: [...new Set(tags)],
    author,
    featured: input["featured"] === true,
    seo: r.seo(input["seo"]),
  };
  return r.problems.length > 0 ? { ok: false, problems: r.problems } : { ok: true, value: draft };
}

/** An Indian mobile number however it was typed (`98765 43210`, `+91-98765-43210`, `098765…`) as `+91` and ten digits; null when it is none. */
export function indianMobile(typed: string): string | null {
  if (!/^[+\d\s().-]+$/.test(typed)) return null;
  const found = /^(?:\+?91|0)?([6-9]\d{9})$/.exec(typed.replace(/[\s().-]/g, ""));
  return found === null ? null : `+91${found[1]}`;
}

// ---- hall of fame ----

/** What a learner agrees to, word for word; the number is kept with their yes. A change of meaning takes a new number. */
export const HALL_CONSENT = {
  version: 1,
  text: "Show my story, with the name I chose above, the company and the role, in this site's hall of fame. Anyone on the internet can read it and search engines may list it. I am 18 or older, or my parent or guardian agrees. I can take it down here at any time.",
} as const;

export type HallStatus = "waiting" | "shown" | "hidden";

// ---- referral ----

export type ReferralRewardState = "pending" | "due" | "paid" | "void";

/** The reward for a payment: a share of what was paid without its GST, in whole paise, rounded down. */
export const referralReward = (amountPaise: number, taxPaise: number, rewardPercent: number): number => Math.max(0, Math.floor(((amountPaise - taxPaise) * rewardPercent) / 100));

/** One mailbox's many spellings as one: case, what follows `+`, and Gmail's dots. */
export function canonicalEmail(email: string): string {
  const [local = "", domain = ""] = email.trim().toLowerCase().split("@");
  const host = domain === "googlemail.com" ? "gmail.com" : domain;
  const name = local.split("+")[0]!;
  return `${host === "gmail.com" ? name.replaceAll(".", "") : name}@${host}`;
}

/** Why a friend may not use a referral code, in words for them; null when they may. */
export function referralRefusal(
  friend: { readonly id: string; readonly email: string; readonly emailVerified: boolean; readonly createdAt: string; readonly paidBefore: boolean },
  owner: { readonly id: string; readonly email: string },
  rules: Pick<ReferralRules, "newAccountDays" | "monthlyCap">,
  usedThisMonth: number,
  now: number,
): string | null {
  if (friend.id === owner.id || canonicalEmail(friend.email) === canonicalEmail(owner.email)) return "Your own invite code does not work for you";
  if (!friend.emailVerified) return "Confirm your email address first, then use the invite code";
  if (friend.paidBefore) return "An invite code is for a first plan only";
  if (now - Date.parse(friend.createdAt) > rules.newAccountDays * 86_400_000) return "An invite code is for new accounts only";
  if (usedThisMonth >= rules.monthlyCap) return "This invite code has been used as often as it can be this month";
  return null;
}
