import { randomInt } from "node:crypto";
import { isDeepStrictEqual } from "node:util";
import {
  BLOG_LIMITS,
  HALL_CONSENT,
  indianMobile,
  LEARN_SCREEN_IDS,
  LEGAL_PAGE_IDS,
  LEGAL_PAGES,
  readBlogDraft,
  readingMinutes,
  readPublicPage,
  referralRefusal,
  referralReward,
  socialProof,
  unfilled,
  type BlogCard,
  type BlogDraft,
  type LearnConfig,
  type LearnScreenId,
  type LegalPageId,
  type OrgId,
  type PublicPage,
  type PublicPageId,
  type PublicText,
  type ReferralRules,
} from "@parikshaa/core";
import { LearnCatalogStore, LearnCountsStore, LearnPublicStore, PracticeStore, type BlogHead, type Learner, type PracticeSite, type StoredBlogPost } from "@parikshaa/store";
import { LearnCatalog } from "./learn-catalog.js";
import { LearnHome } from "./learn-home.js";
import type { LaneBase, LaneService } from "./learn-lane-base.js";
import type { LearnContests } from "./learn-contests.js";
import { LANDING_BY } from "./learn-landing.js";
import { PublicHome } from "./learn-public-home.js";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import { PracticeError } from "./practice.js";
import { taxIn } from "./prep-plus.js";
import { blogHtml, hallHtml, landingHtml, learnHref, legalHtml, missingHtml, postHtml, pricingHtml, sitemapXml, type HallCard, type PublicFrame, type SitemapEntry } from "./public-html.js";

/**
 * Landing, blog, pricing, referral, hall of fame (TP8). Lane H's own file (docs/learn/launch/tp-all/SEAM.md): built once in learn-lanes.ts, its routes in
 * learn-public-routes.ts, its rows in store learn-public-store.ts (migration 0109).
 *
 * Addresses. Every site has its outside pages at `/site/<site>/…`. One site, named by the server's `ROOT_SITE`, has
 * them at the address itself (`/blog`, `/pricing`, `/hall-of-fame`, and `/` for its landing page): which site that is
 * is the operator's to say, not one organisation's to take. Without `ROOT_SITE` nothing at the root changes.
 *
 * Each page opens only while its switch is on: the feature `landing` and a published landing page; the screens `blog`,
 * `pricing`, `hall-of-fame`; the features `termsPage`, `privacyPage` and `refundPage`, each with its page published.
 * Nothing is published while a `[to fill]` stands in it. Their words are in English alone. A finished page is kept PAGE_CACHE_MS in memory and as long by a CDN; a save on this
 * server forgets its copies at once.
 *
 * Every address in a page (canonical, social tags, JSON-LD, sitemap, robots.txt) starts with the server's `PUBLIC_URL`,
 * whatever Host a request names. `ROBOTS=noindex` (staging; the pages' build reads the same setting, vercel-output-cli.ts)
 * keeps every page of it, and robots.txt, out of search engines.
 *
 * Referral. A learner's invite code is a coupon (prep-plus.ts), so `?ref=` works as for any affiliate; `useCouponRule`
 * adds what an invite code asks for on top (core `referralRefusal`). Rewards are worked out from the paid orders, once
 * per order, when the inviter or staff look and every hour (`sweep`). Nothing is paid out here.
 */

export const PAGE_CACHE_MS = 30_000;
const PAGE_CACHE_MAX = 300;
/** A phone number is let go this long after staff rang it, and this long after it was left whatever became of it. */
const CALLBACK_KEPT_MS = { done: 30 * 86_400_000, asked: 180 * 86_400_000 } as const;
export const POSTS_PER_PAGE = 20;
/** One reader's visits to one post count once in this long. */
const VIEW_AGAIN_MS = 6 * 60 * 60_000;
const VIEWS_KEPT = 20_000;

export type PublicScreen = Extract<LearnScreenId, "blog" | "pricing" | "referral" | "hall-of-fame">;
type Path = "" | "/blog" | "/pricing" | "/hall-of-fame" | (typeof LEGAL_PAGES)[LegalPageId]["path"];

export interface HtmlAnswer {
  readonly status: 200 | 404;
  readonly html: string;
}

/** Letters and digits nobody mixes up when reading a code aloud. */
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const newCode = () => `INV-${Array.from({ length: 8 }, () => CODE_CHARS[randomInt(CODE_CHARS.length)]).join("")}`;

/** The bar at the top: four doors (owner, 1 Jan 2027: "important 3-4 bas"; which four, 2 Jan 2027, mock-v8); every other page is at the foot and in Learn's own menu. */
const NAV: readonly (readonly [LearnScreenId, string])[] = [["practice", "Problems"], ["courses", "Courses"], ["build", "Projects"], ["interview", "Mock Interview"]];
/** The links at the foot, by column: Learn's screens, each while it is on. */
const FOOT: readonly (readonly [string, readonly (readonly [LearnScreenId, string])[]])[] = [
  ["Practise", [["practice", "DSA"], ["lld", "Low-level design"], ["hld", "System design"], ["sql", "SQL"], ["web", "Web"], ["ml", "Machine learning"], ["fde", "Forward deployed"]]],
  ["Learn", [["courses", "Courses"], ["study-plans", "Study Plans"], ["roadmap", "Roadmap"], ["aptitude", "Aptitude"], ["core-cs", "Core CS"], ["ai-track", "Work with AI"], ["ide", "Code editor"]]],
  ["Build and test", [["build", "Projects"], ["labs", "Labs"], ["interview", "Mock Interview"], ["battles", "Battles"], ["contests", "Contests"], ["potd", "Problem of the day"], ["leaderboard", "Leaderboard"]]],
];

const screenIsOn = (config: LearnConfig, id: LearnScreenId) => config.screens.some((s) => s.id === id && s.state === "on");

type LivePosts = Awaited<ReturnType<LearnPublicStore["livePosts"]>>;

export class LearnPublic implements LaneService {
  readonly name = "public";
  readonly base: LaneBase;
  readonly store: LearnPublicStore;
  /** The site whose pages are at the address itself; null: none, and the root is the exam app's as before. */
  readonly rootSite: string | null;
  /** A copy of the real site: nothing of it is for a search engine. */
  readonly noindex: boolean;
  readonly #catalog: LearnCatalog;
  readonly #home: LearnHome;
  readonly #learners: PracticeStore;
  readonly #live: PublicHome;
  readonly #html = new Map<string, { readonly at: number; readonly answer: Promise<HtmlAnswer> }>();
  readonly #posts = new Map<OrgId, { readonly at: number; readonly rows: Promise<LivePosts> }>();
  readonly #viewed = new Map<string, number>();

  constructor(base: LaneBase, options: { readonly rootSite?: string | null; readonly noindex?: boolean; /** Where the next contest comes from. */ readonly contests?: Pick<LearnContests, "list"> } = {}) {
    this.base = base;
    this.store = new LearnPublicStore(base.sql);
    this.rootSite = options.rootSite === undefined ? process.env["ROOT_SITE"] || null : options.rootSite;
    this.noindex = options.noindex ?? process.env["ROBOTS"] === "noindex";
    this.#catalog = new LearnCatalog({ prep: base.prep, store: new LearnCatalogStore(base.sql) });
    this.#home = new LearnHome({ store: new LearnCountsStore(base.sql), settings: base.settings, now: base.now });
    this.#learners = new PracticeStore(base.sql);
    this.#live = new PublicHome(base, options.contests ?? null);
    base.plus.useCouponRule((site, learner, code) => this.#codeRefusal(site, learner, code));
  }

  // --- where the pages are ---------------------------------------------------------------------------

  #path(slug: string, path: Path): string {
    return slug === this.rootSite ? (path === "" ? "/" : path) : `/site/${slug}${path}`;
  }

  /** The server's own address, which every link in a page and the sitemap start with. */
  get origin(): string {
    const url = this.base.publicUrl;
    let end = url.length;
    while (end > 0 && url[end - 1] === "/") end--;
    return url.slice(0, end);
  }

  /** The legal pages a visitor may open: switched on, and published. */
  async #legal(site: PracticeSite, config: LearnConfig): Promise<readonly { readonly id: LegalPageId; readonly label: string; readonly href: string; readonly publishedAt: string }[]> {
    const on = LEGAL_PAGE_IDS.filter((id) => config.features[LEGAL_PAGES[id].feature]);
    if (on.length === 0) return [];
    const pages = await this.store.pages(site.orgId);
    return on.flatMap((id) => {
      const publishedAt = pages.find((p) => p.id === id)?.publishedAt ?? null;
      return publishedAt === null ? [] : [{ id, label: LEGAL_PAGES[id].label, href: this.#path(site.slug, LEGAL_PAGES[id].path), publishedAt }];
    });
  }

  /** The same for Learn's own screens. */
  async legalLinks(site: PracticeSite): Promise<readonly { readonly id: LegalPageId; readonly label: string; readonly href: string }[]> {
    return (await this.#legal(site, await this.base.settings(site.orgId))).map(({ id, label, href }) => ({ id, label, href }));
  }

  async #frame(site: PracticeSite, config: LearnConfig, landing: boolean, path: string): Promise<PublicFrame> {
    // The landing page never leads to the plans, to referral or to the hall of fame of itself, whatever is on (owner, 24
    // Dec 2026): staff may, with a button or a card of their own.
    const onLanding = path === this.#path(site.slug, "");
    const nav = [
      ...NAV.filter(([id]) => screenIsOn(config, id)).map(([id, label]) => ({ label, href: learnHref(site.slug, id) })),
    ];
    const examHref = landing && site.slug === this.rootSite ? "/exam" : null;
    const foot = [
      ...FOOT.map(([title, links]) => ({ title, links: links.filter(([id]) => screenIsOn(config, id)).map(([id, label]) => ({ label, href: learnHref(site.slug, id) })) })),
      {
        title: "Parikshaa",
        links: [
          ...(screenIsOn(config, "blog") ? [{ label: "Articles", href: this.#path(site.slug, "/blog") }] : []),
          ...(!onLanding && screenIsOn(config, "pricing") ? [{ label: "Pricing", href: this.#path(site.slug, "/pricing") }] : []),
          ...(!onLanding && screenIsOn(config, "hall-of-fame") ? [{ label: "Hall of fame", href: this.#path(site.slug, "/hall-of-fame") }] : []),
          ...(screenIsOn(config, "help") ? [{ label: "Help", href: learnHref(site.slug, "help") }] : []),
          { label: "Open Learn", href: `/practice/${site.slug}` },
          // The bar at the top has no room for it on a phone.
          { label: "Sign in", href: learnHref(site.slug, "signin") },
          ...(examHref === null ? [] : [{ label: "I have an exam code", href: examHref }]),
        ],
      },
      { title: "Legal", links: (await this.#legal(site, config)).map(({ label, href }) => ({ label, href })) },
    ];
    return {
      origin: this.origin,
      siteTitle: site.title,
      slug: site.slug,
      noindex: this.noindex,
      path,
      home: landing ? this.#path(site.slug, "") : `/practice/${site.slug}`,
      nav,
      foot,
      examHref,
      opens: (to) => {
        const head = to.split("/")[0]!;
        const id = head === "course" ? "courses" : head;
        // A lesson, a problem and any address that is not a screen of Learn's open as they are.
        return !(LEARN_SCREEN_IDS as readonly string[]).includes(id) || screenIsOn(config, id as LearnScreenId);
      },
    };
  }

  /** What a page of another service (a learner's profile) is drawn with: the site's own bar and foot. */
  async frameOf(site: PracticeSite, path: string): Promise<PublicFrame> {
    const config = await this.base.settings(site.orgId);
    return this.#frame(site, config, (await this.#landingOn(site, config)) !== null, path);
  }

  /** The page that says there is none. The same whatever was asked for: it never tells a closed page from one that was never there. */
  async missing(path: string): Promise<string> {
    const site = this.rootSite === null ? null : await this.base.practice.site(this.rootSite).catch(() => null);
    const bare = { origin: this.origin, siteTitle: "Parikshaa", slug: "", noindex: this.noindex, path, home: "/", nav: [], foot: [], examHref: null, opens: () => false } satisfies PublicFrame;
    return missingHtml(site === null ? bare : await this.frameOf(site, path));
  }

  /** One finished page, kept a short while; a failed one is not. */
  #kept(key: string, make: () => Promise<HtmlAnswer>): Promise<HtmlAnswer> {
    const now = this.base.now();
    const hit = this.#html.get(key);
    if (hit !== undefined && now - hit.at < PAGE_CACHE_MS) return hit.answer;
    const answer = make();
    this.#html.delete(key);
    this.#html.set(key, { at: now, answer });
    if (this.#html.size > PAGE_CACHE_MAX) this.#html.delete(this.#html.keys().next().value!);
    answer.catch(() => this.#html.delete(key));
    return answer;
  }

  #forget(): void {
    this.#html.clear();
    this.#posts.clear();
  }

  /** The published posts' cards, kept as a page is: a search looks through these and asks the database nothing. */
  #livePosts(orgId: OrgId): Promise<LivePosts> {
    const now = this.base.now();
    const hit = this.#posts.get(orgId);
    if (hit !== undefined && now - hit.at < PAGE_CACHE_MS) return hit.rows;
    const rows = this.store.livePosts(orgId);
    const kept = { at: now, rows };
    this.#posts.delete(orgId);
    this.#posts.set(orgId, kept);
    if (this.#posts.size > PAGE_CACHE_MAX) this.#posts.delete(this.#posts.keys().next().value!);
    rows.catch(() => this.#posts.get(orgId) === kept && this.#posts.delete(orgId));
    return rows;
  }

  /**
   * The landing page that is up. The starter's words (the operator's command, or staff publishing them as they were) are
   * about the courses from the first line, so they are down while Courses is off; words staff wrote are theirs to judge.
   */
  async #landingOn(site: PracticeSite, config: LearnConfig): Promise<{ readonly page: PublicPage; readonly publishedAt: string } | null> {
    if (!config.features.landing) return null;
    const live = await this.store.livePage(site.orgId, "landing");
    if (live === null || screenIsOn(config, "courses")) return live;
    return live.publishedBy === LANDING_BY || isDeepStrictEqual(live.page, DEFAULT_PAGES.landing) ? null : live;
  }

  /** The landing page of a site, or null while it is off or not published (the address is then whatever it was). */
  async landing(site: PracticeSite): Promise<string | null> {
    const answer = await this.#kept(`${site.slug}|landing`, async () => {
      const config = await this.base.settings(site.orgId);
      const live = await this.#landingOn(site, config);
      return live === null ? { status: 404, html: "" } : { status: 200, html: await this.#drawLanding(site, config, live.page) };
    });
    return answer.status === 200 ? answer.html : null;
  }

  async #drawLanding(site: PracticeSite, config: LearnConfig, page: PublicPage): Promise<string> {
    const wants = (id: string) => page.sections.some((s) => s.on && s.id === id);
    const [frame, home, sheets, counts, stories, free] = await Promise.all([
      this.#frame(site, config, true, this.#path(site.slug, "")),
      this.#live.live(site, config),
      wants("sheets") ? this.#sheets(site, config) : [],
      wants("proof") ? this.#home.counts(site) : null,
      wants("stories") ? this.#stories(site) : [],
      wants("free") ? this.base.plus.settings(site.orgId).then((p) => !p.plusEnabled) : false,
    ]);
    return landingHtml(frame, page, { sheets, free, learners: counts?.learners ?? null, problemsSolved: counts?.problemsSolved ?? null, stories, now: this.base.now(), home });
  }

  async #sheets(site: PracticeSite, config: LearnConfig) {
    if (!screenIsOn(config, "sheet")) return [];
    const index = await this.#catalog.index(site, null, { textLang: "en" });
    return index.sheets.slice(0, 12).map((s) => ({ title: s.title, subtitle: s.subtitle, href: learnHref(site.slug, `sheet/${s.slug}`), group: s.group }));
  }

  /** Whether Plus is sold here at all, and the site's plans (a credits pack is no plan). They are on sale only while it is. */
  async #sale(site: PracticeSite) {
    const { enabled, products } = await this.base.plus.overview(site, null);
    return { enabled, plans: products.filter((p) => p.kind !== "credits") };
  }

  /** What learners agreed to show, without who they are to the site. */
  async #stories(site: PracticeSite): Promise<readonly (HallCard & { readonly id: string })[]> {
    return (await this.store.hall(site.orgId, true)).map((h) => ({ id: h.storyId, name: h.shownName, company: h.company, role: h.role, story: h.story }));
  }

  /** The blog's list, a post, the plans, the hall of fame or a legal page as a page; 404's page when it is off or not there. */
  async html(site: PracticeSite, path: Exclude<Path, "">, asked: { readonly slug?: string; readonly q?: string; readonly tag?: string; readonly page?: number; readonly company?: string } = {}): Promise<HtmlAnswer> {
    const key = [site.slug, path, asked.slug ?? "", asked.q ?? "", asked.tag ?? "", asked.page ?? 1, asked.company ?? ""].join("|");
    return this.#kept(key, async () => {
      const config = await this.base.settings(site.orgId);
      const landing = (await this.#landingOn(site, config)) !== null;
      const here = `${this.#path(site.slug, path)}${asked.slug === undefined ? "" : `/${asked.slug}`}`;
      const f = await this.#frame(site, config, landing, here);
      const missing: HtmlAnswer = { status: 404, html: missingHtml(f) };
      const legal = LEGAL_PAGE_IDS.find((id) => LEGAL_PAGES[id].path === path);
      if (legal !== undefined) {
        const live = config.features[LEGAL_PAGES[legal].feature] ? await this.store.livePage(site.orgId, legal) : null;
        return live === null ? missing : { status: 200, html: legalHtml(f, live.page, live.publishedAt) };
      }
      const screen = path.slice(1) as PublicScreen;
      if (!screenIsOn(config, screen)) return missing;
      const page = await this.words(site.orgId, screen);
      if (path === "/pricing") {
        const { enabled, plans } = await this.#sale(site);
        return { status: 200, html: pricingHtml(f, page, enabled ? plans : [], enabled ? "plans" : "free") };
      }
      if (path === "/hall-of-fame") return { status: 200, html: hallHtml(f, page, await this.#stories(site), asked.company === undefined || asked.company === "" ? null : asked.company) };
      if (asked.slug !== undefined) {
        const post = await this.post(site, asked.slug);
        return post === null ? missing : { status: 200, html: postHtml(f, { ...post, blogPath: this.#path(site.slug, "/blog") }) };
      }
      const list = await this.posts(site, { ...asked, offset: ((asked.page ?? 1) - 1) * POSTS_PER_PAGE });
      return { status: 200, html: blogHtml(f, page, { ...list, q: asked.q?.trim() ?? "", tag: asked.tag ?? null, page: asked.page ?? 1, pages: Math.max(1, Math.ceil(list.total / POSTS_PER_PAGE)) }) };
    });
  }

  /** The addresses a search engine may read, of the pages that are on. */
  async sitemap(site: PracticeSite): Promise<string> {
    const config = await this.base.settings(site.orgId);
    const entries: SitemapEntry[] = [];
    const landing = await this.#landingOn(site, config);
    if (landing !== null) entries.push({ path: this.#path(site.slug, ""), at: landing.publishedAt });
    if (screenIsOn(config, "blog")) {
      entries.push({ path: this.#path(site.slug, "/blog"), at: null });
      for (const p of await this.#livePosts(site.orgId)) entries.push({ path: `${this.#path(site.slug, "/blog")}/${p.card.slug}`, at: p.publishedAt });
    }
    for (const id of ["pricing", "hall-of-fame"] as const) if (screenIsOn(config, id)) entries.push({ path: this.#path(site.slug, `/${id}`), at: null });
    for (const { href, publishedAt } of await this.#legal(site, config)) entries.push({ path: href, at: publishedAt });
    return sitemapXml(this.origin, entries);
  }

  /** What a search engine may read at this address. A copy of the site: nothing. */
  robots(): string {
    if (this.noindex) return "User-agent: *\nDisallow: /\n";
    return `User-agent: *\nDisallow: /console/\nDisallow: /api/\n\nSitemap: ${this.origin}/sitemap.xml\n`;
  }

  // --- the pages' words --------------------------------------------------------------------------------

  /** A page's published words, or the first ones while staff have published none. */
  async words(orgId: OrgId, id: Exclude<PublicPageId, "landing" | LegalPageId>): Promise<PublicPage> {
    return (await this.store.livePage(orgId, id))?.page ?? DEFAULT_PAGES[id];
  }

  async staffPages(orgId: OrgId) {
    return this.store.pages(orgId);
  }

  /** For the editor: the draft (the first words when nothing was saved, version 0) and what is published. */
  async staffPage(orgId: OrgId, id: PublicPageId) {
    const stored = await this.store.page(orgId, id);
    if (stored !== null) return { ...stored };
    return { id, draft: DEFAULT_PAGES[id], live: null, version: 0, liveVersion: null, updatedBy: "", updatedAt: null, publishedBy: null, publishedAt: null };
  }

  async savePage(orgId: OrgId, id: PublicPageId, input: unknown, version: number, by: string) {
    return this.store.savePage(orgId, id, checked(readPublicPage(id, input)), version, by);
  }

  async setPageLive(orgId: OrgId, id: PublicPageId, live: boolean, version: number, by: string) {
    // The draft at a version never changes, so what is checked here is what `setPageLive` puts out, or it puts out nothing.
    if (live) refuseUnfilled((await this.store.page(orgId, id))?.draft);
    const page = await this.store.setPageLive(orgId, id, live, version, by, new Date(this.base.now()));
    if (page === null) throw new PracticeError("not_found", "Save the page first");
    if (id === "referral") await this.store.setFriendPercent(orgId, (page.live ?? DEFAULT_PAGES.referral).referral!.friendPercent);
    this.#forget();
    return page;
  }

  /** A draft as its visitors would see it; nothing is saved. `note`: what the visitors see for now, where that is not this. */
  async preview(site: PracticeSite, input: { readonly kind: PublicPageId | "post"; readonly draft: unknown }): Promise<{ readonly html: string; readonly note: string | null }> {
    const { kind, draft } = input;
    if (kind !== "pricing") return { html: await this.#previewed(site, { kind, draft }), note: null };
    const page = checked(readPublicPage("pricing", draft));
    const [config, { enabled, plans }] = await Promise.all([this.base.settings(site.orgId), this.#sale(site)]);
    const html = pricingHtml(await this.#frame(site, config, true, this.#path(site.slug, "/pricing")), page, plans, "preview");
    // Written before anything is sold, too: the words as they will stand then, not the short page there is until then.
    return { html, note: enabled && plans.length > 0 ? null : "No plan is on sale, so visitors do not see these words yet: they see a short page that says so, with your callback section if it is on." };
  }

  async #previewed(site: PracticeSite, input: { readonly kind: Exclude<PublicPageId, "pricing"> | "post"; readonly draft: unknown }): Promise<string> {
    const config = await this.base.settings(site.orgId);
    const frame = (path: Path, below = "") => this.#frame(site, config, true, `${this.#path(site.slug, path)}${below}`);
    if (input.kind === "post") {
      const draft = checked(readBlogDraft(input.draft));
      const now = new Date(this.base.now()).toISOString();
      return postHtml(await frame("/blog", `/${draft.slug}`), { card: { ...draft, minutes: readingMinutes(draft.body.en), publishedAt: now, updatedAt: now, views: null }, body: draft.body, seo: draft.seo, next: [], blogPath: this.#path(site.slug, "/blog") });
    }
    const page = checked(readPublicPage(input.kind, input.draft));
    if (input.kind === "landing") return this.#drawLanding(site, config, page);
    if (input.kind === "blog") return blogHtml(await frame("/blog"), page, { ...(await this.posts(site, {})), q: "", tag: null, page: 1, pages: 1 });
    if (input.kind === "hall-of-fame") return hallHtml(await frame("/hall-of-fame"), page, await this.#stories(site), null);
    if (input.kind !== "referral") return legalHtml(await frame(LEGAL_PAGES[input.kind].path), page, null);
    throw new PracticeError("invalid", "The referral page is inside Learn: publish it and open it there");
  }

  // --- the blog ----------------------------------------------------------------------------------------

  #card(p: { readonly card: BlogHead; readonly views: number; readonly firstPublishedAt: string; readonly publishedAt: string }, config: LearnConfig): BlogCard {
    const { slug, title, summary, tags, author, minutes, featured } = p.card;
    return { slug, title, summary, tags, author, minutes, featured, publishedAt: p.firstPublishedAt, updatedAt: p.publishedAt, views: socialProof(p.views, config) };
  }

  async posts(site: PracticeSite, asked: { readonly q?: string; readonly tag?: string; readonly offset?: number }) {
    const [config, live] = await Promise.all([this.base.settings(site.orgId), this.#livePosts(site.orgId)]);
    const wants = (asked.q ?? "").toLowerCase().split(/\s+/).filter((w) => w !== "");
    const found = live.filter(({ card }) => {
      if (asked.tag !== undefined && !card.tags.includes(asked.tag)) return false;
      const text = [card.title.en, card.summary.en, card.tags.join(" ").replace(/-/g, " "), card.tags.join(" ")].join(" ").toLowerCase();
      return wants.every((w) => text.includes(w));
    });
    const often = new Map<string, number>();
    for (const { card } of live) for (const tag of card.tags) often.set(tag, (often.get(tag) ?? 0) + 1);
    const tags = [...often].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, 12).map(([tag]) => tag);
    const offset = asked.offset ?? 0;
    return { posts: found.slice(offset, offset + POSTS_PER_PAGE).map((p) => this.#card(p, config)), total: found.length, tags };
  }

  /** A published post with its body and up to three on the same topics; null when there is none. */
  async post(site: PracticeSite, slug: string): Promise<{ readonly card: BlogCard; readonly body: PublicText; readonly seo: BlogDraft["seo"]; readonly next: readonly BlogCard[] } | null> {
    const [config, live, body] = await Promise.all([this.base.settings(site.orgId), this.#livePosts(site.orgId), this.store.liveBody(site.orgId, slug)]);
    const found = live.find((p) => p.card.slug === slug);
    if (found === undefined || body === null) return null;
    const shared = (p: { readonly card: BlogHead }) => p.card.tags.filter((t) => found.card.tags.includes(t)).length;
    const next = live.filter((p) => p !== found).sort((a, b) => shared(b) - shared(a)).slice(0, 3);
    return { card: this.#card(found, config), body, seo: found.card.seo, next: next.map((p) => this.#card(p, config)) };
  }

  /** Count a reader (`who`: their address, kept only here and only as long as it takes not to count twice). */
  async read(site: PracticeSite, slug: string, who: string): Promise<void> {
    const now = this.base.now();
    const key = `${site.slug}|${slug}|${who}`;
    if (now - (this.#viewed.get(key) ?? 0) < VIEW_AGAIN_MS) return;
    this.#viewed.delete(key);
    this.#viewed.set(key, now);
    if (this.#viewed.size > VIEWS_KEPT) this.#viewed.delete(this.#viewed.keys().next().value!);
    await this.store.countView(site.orgId, slug);
    const kept = this.#posts.get(site.orgId);
    if (kept !== undefined) this.#posts.set(site.orgId, { at: kept.at, rows: kept.rows.then((rows) => rows.map((p) => (p.card.slug === slug ? { ...p, views: p.views + 1 } : p))) });
  }

  staffPosts(orgId: OrgId): Promise<readonly StoredBlogPost[]> {
    return this.store.posts(orgId);
  }

  async staffPost(orgId: OrgId, id: string) {
    const found = await this.store.post(orgId, id);
    if (found === null) throw new PracticeError("not_found", "No such post");
    return found;
  }

  async savePost(orgId: OrgId, id: string | null, input: unknown, version: number, by: string): Promise<StoredBlogPost> {
    const draft = checked(readBlogDraft(input));
    const minutes = readingMinutes(draft.body.en);
    const saved = id === null ? await this.store.addPost(orgId, crypto.randomUUID(), draft, minutes, by, BLOG_LIMITS.posts) : await this.store.savePost(orgId, id, draft, minutes, version, by);
    if (saved === null) throw id === null ? new PracticeError("limit_reached", `At most ${BLOG_LIMITS.posts} posts; delete an old one first`) : new PracticeError("not_found", "No such post");
    return saved;
  }

  async setPostLive(orgId: OrgId, id: string, live: boolean, version: number, by: string): Promise<StoredBlogPost> {
    if (live) {
      const draft = await this.store.post(orgId, id);
      refuseUnfilled(draft === null ? null : { ...draft.post.draft, body: draft.body });
    }
    const post = await this.store.setPostLive(orgId, id, live, version, by, new Date(this.base.now()));
    if (post === null) throw new PracticeError("not_found", "No such post");
    this.#forget();
    return post;
  }

  async deletePost(orgId: OrgId, id: string): Promise<void> {
    if (!(await this.store.deletePost(orgId, id))) throw new PracticeError("not_found", "No such post, or it is published: take it down first");
  }

  // --- hall of fame --------------------------------------------------------------------------------------

  async hall(site: PracticeSite, learner: Learner | null) {
    const [page, entries, mine] = await Promise.all([this.words(site.orgId, "hall-of-fame"), this.#stories(site), learner === null ? [] : this.store.hallMine(site.orgId, learner.id)]);
    return { page, entries, mine, consent: HALL_CONSENT };
  }

  async agree(site: PracticeSite, learner: Learner, storyId: string, input: { readonly name: string; readonly consentVersion: number }): Promise<void> {
    if (input.consentVersion !== HALL_CONSENT.version) throw new PracticeError("invalid", "What you agree to has changed: reload the page and read it again");
    const name = input.name.replace(/\s+/g, " ").trim();
    if (name === "" || name.length > 80) throw new PracticeError("invalid", "Choose the name to show, up to 80 characters");
    if (!(await this.store.agreeToHall(site.orgId, learner.id, storyId, name, HALL_CONSENT.version, new Date(this.base.now())))) throw new PracticeError("not_found", "No published story of yours by that id");
    this.#forget();
  }

  async leave(site: PracticeSite, learner: Learner, storyId: string): Promise<void> {
    await this.store.leaveHall(site.orgId, learner.id, storyId);
    this.#forget();
  }

  /** `seen`: the name and the time of the yes staff had before them; a story does not go up by another (HallEntryChanged). */
  async decideHall(orgId: OrgId, storyId: string, status: "shown" | "hidden", position: number, seen: { readonly shownName: string; readonly consentAt: string }, by: string): Promise<void> {
    if (!(await this.store.decideHall(orgId, storyId, status, position, { shownName: seen.shownName, consentAt: new Date(seen.consentAt) }, by, new Date(this.base.now())))) throw new PracticeError("not_found", "Its learner has not agreed, or took it back");
    this.#forget();
  }

  // --- callbacks ------------------------------------------------------------------------------------------

  async pricing(site: PracticeSite, learner: Learner | null) {
    const [words, { enabled, plans }, mine] = await Promise.all([this.words(site.orgId, "pricing"), this.#sale(site), learner === null ? null : this.store.myCallback(site.orgId, learner.id)]);
    // While nothing is on sale the page says so itself, and of staff's words only the callback (public-html.ts `pricingHtml`).
    const page = enabled && plans.length > 0 ? words : { ...words, sections: words.sections.filter((s) => s.id === "callback") };
    return { page, callback: mine === null ? null : { phone: mine.phone, askedAt: mine.askedAt } };
  }

  async askCallback(site: PracticeSite, learner: Learner, asked: { readonly name: string; readonly phone: string; readonly question: string }): Promise<void> {
    if (!(await this.words(site.orgId, "pricing")).sections.some((s) => s.id === "callback" && s.on)) throw new PracticeError("not_found", "Callbacks are not offered now");
    const phone = indianMobile(asked.phone);
    if (phone === null) throw new PracticeError("invalid", "Write a mobile number of ten digits");
    const name = asked.name.replace(/\s+/g, " ").trim();
    if (name === "") throw new PracticeError("invalid", "Write the name to ask for");
    await this.store.askCallback(site.orgId, learner.id, crypto.randomUUID(), { name, phone, question: asked.question.trim() }, new Date(this.base.now()));
  }

  async closeCallback(orgId: OrgId, id: string, by: string): Promise<void> {
    if (!(await this.store.closeCallback(orgId, id, by, new Date(this.base.now())))) throw new PracticeError("not_found", "No such open request: the learner took it back, or it is done");
  }

  // --- referral -------------------------------------------------------------------------------------------

  async #rules(orgId: OrgId): Promise<ReferralRules> {
    return (await this.words(orgId, "referral")).referral ?? DEFAULT_PAGES.referral.referral!;
  }

  /** Why an invite code does not work for this learner; null for any other coupon, and when it does. */
  async #codeRefusal(site: PracticeSite, learner: Learner | null, code: string): Promise<string | null> {
    const found = await this.store.referralCode(site.orgId, { code });
    if (found === null) return null;
    if (found.stoppedAt !== null || !screenIsOn(await this.base.settings(site.orgId), "referral")) return "That coupon code is not valid";
    // Signed out, a price is only looked at: checkout asks again with the learner.
    if (learner === null) return null;
    const now = this.base.now();
    const owner = await this.#learners.learnerById(site.orgId, found.learnerId);
    if (owner === null) return "That coupon code is not valid";
    const [rules, use] = await Promise.all([this.#rules(site.orgId), this.store.referralUse(site.orgId, code, learner.id, monthStart(now))]);
    return referralRefusal({ ...learner, paidBefore: use.paidBefore }, owner, rules, use.used, now);
  }

  #sync(orgId: OrgId, rules: ReferralRules, learnerId: string | null = null): Promise<void> {
    return this.store.syncRewards(orgId, rules, referralReward, new Date(this.base.now()), learnerId);
  }

  async referral(site: PracticeSite, learner: Learner | null) {
    const page = await this.words(site.orgId, "referral");
    const rules = page.referral!;
    const code = learner === null ? null : await this.store.referralCode(site.orgId, { learnerId: learner.id });
    if (learner !== null && code !== null) await this.#sync(site.orgId, rules, learner.id);
    const rewards = learner === null ? [] : await this.store.rewards(site.orgId, learner.id);
    const total = (...states: readonly string[]) => rewards.filter((r) => states.includes(r.state)).reduce((sum, r) => sum + r.amountPaise, 0);
    const { enabled, plans } = await this.#sale(site);
    const sample = enabled ? plans[0] : undefined;
    const price = sample === undefined ? null : sample.pricePaise - Math.floor((sample.pricePaise * rules.friendPercent) / 100);
    return {
      page,
      code: code === null ? null : code.code,
      stopped: code !== null && code.stoppedAt !== null,
      link: code === null ? null : `${this.origin}/practice/${site.slug}?ref=${code.code}`,
      earnedPaise: total("pending", "due", "paid"),
      pendingPaise: total("pending", "due"),
      paidPaise: total("paid"),
      history: rewards.map(({ orderId: _, ...r }) => r),
      // On a plan the site sells now, worked out as a real reward is; null while it sells none, and nothing is promised.
      example: sample === undefined || price === null ? null : { plan: sample.title, listPaise: sample.pricePaise, friendPaysPaise: price, withoutGstPaise: price - taxIn(price), rewardPaise: referralReward(price, taxIn(price), rules.rewardPercent) },
    };
  }

  async makeCode(site: PracticeSite, learner: Learner): Promise<void> {
    if (!learner.emailVerified) throw new PracticeError("email_not_verified", "Confirm your email address first, then make your link");
    const { enabled, plans } = await this.#sale(site);
    if (!enabled || plans.length === 0) throw new PracticeError("not_found", "Invite links open when this site sells a plan");
    const rules = await this.#rules(site.orgId);
    for (let i = 0; i < 5; i++) if ((await this.store.makeReferralCode(site.orgId, learner.id, newCode(), rules.friendPercent)) !== null) return;
    throw new PracticeError("unavailable", "No link could be made just now; try again");
  }

  async staffReferral(orgId: OrgId) {
    await this.#sync(orgId, await this.#rules(orgId));
    const [codes, rewards] = await Promise.all([this.store.staffCodes(orgId), this.store.staffRewards(orgId)]);
    return { codes, rewards };
  }

  async decideReward(orgId: OrgId, orderId: string, state: "paid" | "void", note: string, by: string): Promise<void> {
    if (!(await this.store.decideReward(orgId, orderId, state, note, by, new Date(this.base.now())))) {
      throw new PracticeError("not_found", state === "paid" ? "No such reward is due: its waiting days may not be over, or it is settled already" : "No such open reward");
    }
  }

  async stopCode(orgId: OrgId, learnerId: string, stopped: boolean, by: string): Promise<void> {
    if (!(await this.store.stopCode(orgId, learnerId, stopped, by, new Date(this.base.now())))) throw new PracticeError("not_found", "This learner has no invite code");
  }

  /** Rewards for the orders of the last hour, on each site that has invite codes; those whose wait is over become due. Old phone numbers go. */
  readonly sweep = async (): Promise<void> => {
    const now = this.base.now();
    for (const { org_id } of await this.base.sql.query<{ org_id: OrgId }>(`SELECT org_id FROM practice_sites`)) {
      await this.store.forgetCallbacks(org_id, { done: new Date(now - CALLBACK_KEPT_MS.done), asked: new Date(now - CALLBACK_KEPT_MS.asked) });
      if (await this.store.hasCodes(org_id)) await this.#sync(org_id, await this.#rules(org_id));
    }
  };
}

/** The first moment of this month in India. */
const monthStart = (now: number) => {
  const india = new Date(now + 330 * 60_000);
  return new Date(Date.UTC(india.getUTCFullYear(), india.getUTCMonth(), 1) - 330 * 60_000);
};

/** 422, naming each place, while a `[to fill]` is left anywhere in what would go out. */
function refuseUnfilled(draft: unknown): void {
  const left = unfilled(draft);
  if (left.length > 0) throw new PracticeError("invalid", left.slice(0, 20).map((at) => `${at}: still has [to fill]; write it, then publish`).join("; "));
}

function checked<T>(read: { readonly ok: true; readonly value: T } | { readonly ok: false; readonly problems: readonly string[] }): T {
  if (!read.ok) throw new PracticeError("invalid", read.problems.slice(0, 20).join("; "));
  return read.value;
}

