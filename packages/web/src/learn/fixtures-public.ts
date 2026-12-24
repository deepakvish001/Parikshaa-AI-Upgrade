import type { BlogCard, PublicItem, PublicPage, PublicSection, PublicSectionId, PublicText } from "@parikshaa/core/browser";
import type { BlogList, BlogPost, Hall, ReferralView } from "./api-public.ts";
import type { Handler } from "./fake-api.tsx";

/** Lane H's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */

const t = (en: string): PublicText => ({ en });
const section = (id: PublicSectionId, title: string, more: Partial<PublicSection> = {}): PublicSection => ({ id, on: true, eyebrow: t(""), title: t(title), body: t(""), buttons: [], items: [], ...more });
const item = (tag: string, title: string, more: Partial<PublicItem> = {}): PublicItem => ({ tag: t(tag), title: t(title), body: t(""), to: "", code: "", free: "", plus: "", asked: "", ...more });
const page = (sections: readonly PublicSection[], referral: PublicPage["referral"] = null): PublicPage => ({ seo: { title: t(""), description: t("") }, sections, referral });

const card = (slug: string, title: PublicText, more: Partial<BlogCard> = {}): BlogCard => ({
  slug,
  title,
  summary: t("What it is for and when to reach for it."),
  tags: ["arrays"],
  author: "Learn team",
  minutes: 4,
  featured: false,
  publishedAt: "2026-12-01T06:00:00Z",
  updatedAt: "2026-12-01T06:00:00Z",
  views: null,
  ...more,
});

export const BLOG: BlogList = {
  page: page([section("hero", "Blog", { body: t("Guides on practice and interviews.") }), section("promo", "Read, then solve one", { buttons: [{ label: t("Open the problems"), to: "practice" }] })]),
  posts: [card("two-pointers", t("Two pointers"), { featured: true, tags: ["arrays", "interview"], views: 1240 }), card("prefix-sums", t("Prefix sums"))],
  total: 2,
  tags: ["arrays", "interview"],
};
export const POST: BlogPost = { card: BLOG.posts[0]!, body: t("## The idea\n\nMove both ends."), next: [BLOG.posts[1]!] };

export const PRICING: PublicPage = page([
  section("plans", "Pick how long you want"),
  section("compare", "What free covers, and what Plus adds", { items: [item("Problems", "Problems with hidden tests", { free: "yes", plus: "yes" }), item("Planning", "A study plan", { free: "no", plus: "yes" }), item("Planning", "Mock interviews", { free: "1 a month", plus: "yes" })] }),
  section("faq", "Before you pay", { items: [item("", "Does a plan renew by itself?", { body: t("No. It ends.") })] }),
  section("callback", "Talk to us first", { body: t("Leave your number.") }),
]);

export const HALL: Hall = {
  page: page([section("hero", "Found a job? Tell others what helped", { body: t("Say what you practised.") })]),
  entries: [
    { id: "s1", name: "Meera K", company: "Acme", role: "SDE 1", story: "Two problems a day for four months.\nThen mock interviews." },
    { id: "s2", name: "Anonymous", company: "Globex", role: "Analyst", story: "SQL every morning, aptitude every evening, for a term." },
  ],
  mine: [{ storyId: "s9", company: "Initech", role: "Intern", authorName: "Aarav Sharma", storyStatus: "published", shownName: null, status: null, consentAt: null }],
  consent: { version: 1, text: "Show my story on the open web." },
};

export const REFERRAL: ReferralView = {
  page: page(
    [section("hero", "Bring a friend to Learn"), section("example", "One plan, worked out"), section("steps", "What happens, in order", { items: [item("", "Send your link to a friend"), item("", "They open an account and buy a plan")] }), section("terms", "What does not count", { body: t("- Your own accounts do not count.") })],
    { friendPercent: 10, rewardPercent: 15, holdDays: 15, newAccountDays: 30, monthlyCap: 20 },
  ),
  code: null,
  stopped: false,
  link: null,
  earnedPaise: 0,
  pendingPaise: 0,
  paidPaise: 0,
  history: [],
  example: { plan: "Plus, 6 months", listPaise: 118_000, friendPaysPaise: 106_200, withoutGstPaise: 90_000, rewardPaise: 13_500 },
};

export const PUBLIC_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/blog": () => ({ body: BLOG }),
  "GET /practice/demo/blog/two-pointers": () => ({ body: POST }),
  "GET /practice/demo/legal": () => ({ body: { links: [{ id: "terms", label: "Terms", href: "/site/demo/terms" }] } }),
  "GET /practice/demo/pricing": () => ({ body: { page: PRICING, callback: null } }),
  "GET /practice/demo/hall-of-fame": () => ({ body: HALL }),
  "GET /practice/demo/referral": () => ({ body: REFERRAL }),
};
