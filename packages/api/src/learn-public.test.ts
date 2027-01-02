import { describe, expect, it } from "vitest";
import { canonicalEmail, HALL_CONSENT, indianMobile, PUBLIC_PAGE_IDS, publicLinkOk, readBlogDraft, readPublicPage, referralRefusal, referralReward, unfilled } from "@parikshaa/core";
import { DEFAULT_PAGES } from "./learn-public-defaults.js";
import { markdownHtml, plainText } from "./public-markdown.js";

describe("the outside pages' rules (core learn-public.ts)", () => {
  it("accepts every page's first words as they are", () => {
    for (const id of PUBLIC_PAGE_IDS) expect(readPublicPage(id, DEFAULT_PAGES[id]), id).toEqual({ ok: true, value: DEFAULT_PAGES[id] });
  });

  it("says what is wrong and where, and never keeps a link that could run or leave by a trick", () => {
    const bad = readPublicPage("landing", {
      sections: [
        { id: "hero", on: true, title: { en: "" }, buttons: [{ label: { en: "Go" }, to: "javascript:alert(1)" }] },
        { id: "hero", on: true, title: { en: "x" } },
        { id: "nope" },
      ],
    });
    expect(bad).toEqual({ ok: false, problems: ["hero.title: write something here", expect.stringContaining("hero.buttons.1.to"), "hero: twice", "nope: not a section of this page"] });
    for (const to of ["//evil.test", "/\\evil.test", "https://user@evil.test/", "http://plain.test", "data:text/html,x", "../x", "/a\"b"]) expect(publicLinkOk(to), to).toBe(false);
    for (const to of ["practice", "sheet/arrays", "/practice/demo", "https://example.com/a?b=1"]) expect(publicLinkOk(to), to).toBe(true);
  });

  it("has no words of guidance that could go out when a section is switched on", () => {
    for (const id of ["companies", "compare", "stories"]) expect(DEFAULT_PAGES.landing.sections.find((s) => s.id === id)).toMatchObject({ on: false, body: { en: "" }, items: [] });
  });

  it("takes English alone: Hinglish is neither asked for nor kept", () => {
    const got = readPublicPage("blog", { seo: { title: { en: "Blog", hg: "Blog hai" } }, sections: [{ id: "hero", on: true, title: { en: "Blog", hg: "x".repeat(9999) } }] });
    expect(got.ok).toBe(true);
    expect(JSON.stringify(got)).not.toContain("hg");
    expect(readPublicPage("blog", { sections: [{ id: "hero", on: true, title: { en: "", hg: "Blog" } }] })).toEqual({ ok: false, problems: ["hero.title: write something here"] });
    expect(JSON.stringify(DEFAULT_PAGES)).not.toContain('"hg"');
  });

  it("tells learners in the first words what of theirs is seen, kept and sent", () => {
    const words = (id: "landing" | "terms" | "privacy") => JSON.stringify(DEFAULT_PAGES[id]);
    expect(words("landing")).toContain("You are not on the leaderboard unless you join it, under a name you choose for it.");
    // No guardian's link goes to a phone (contest.ts #sendGuardianLink).
    expect(words("terms")).toContain("a link sent to their email.");
    expect(words("terms")).not.toContain("email or phone");
    expect(words("privacy")).not.toContain("address or phone number");
    for (const told of ["year of birth", "guardian's name and their email address. We use", "postal address", "a username, a short text", "A comment you write", "like or dislike", "Sahayak", "microphone", "No sound is recorded or sent", "leaderboard", "push service", "[to fill: the company that sends text or WhatsApp messages", "The text of the comments you wrote is deleted", "cohort, attendance or lab list", "sign-in history", "code editor and save", "badges and rewards", "claim a reward", "report a problem", "only if you join it", "stays closed", "download a copy"]) {
      expect(words("privacy"), told).toContain(told);
    }
  });

  it("finds a [to fill] in any field, however it is typed, and names the place", () => {
    const page = { seo: { title: { en: "" }, description: { en: "By [To Fill]" } }, referral: null, sections: [{ id: "hero", on: false, title: { en: "x" }, body: { en: "a\\[to-fill: b\\]" }, buttons: [{ label: { en: "[ to fill ]" }, to: "practice" }], items: [{ title: { en: "ok" }, code: "// [to be filled]" }] }] };
    expect(unfilled(page)).toEqual(["seo.description", "hero.body", "hero.buttons.1.label", "hero.items.1.code"]);
    expect(unfilled({ en: "Things to fill in, and a[i] to fill" })).toEqual([]);
    // Each legal page starts with some: none can go out before a person has read it.
    for (const id of ["terms", "privacy", "refund"] as const) expect(unfilled(DEFAULT_PAGES[id]).length, id).toBeGreaterThan(3);
    for (const id of ["landing", "blog", "pricing", "hall-of-fame", "referral"] as const) expect(unfilled(DEFAULT_PAGES[id]), id).toEqual([]);
  });

  it("takes a day for when a company asked, and an Indian mobile number however it is typed", () => {
    const asked = (day: string) => readPublicPage("landing", { sections: [{ id: "companies", on: true, title: { en: "x" }, items: [{ title: { en: "q" }, asked: day }] }] }).ok;
    expect(["2026-11-20", "", "2026-02-30", "last week"].map(asked)).toEqual([true, true, false, false]);
    for (const typed of ["98765 43210", "+91-98765-43210", "09876543210", "919876543210"]) expect(indianMobile(typed), typed).toBe("+919876543210");
    for (const typed of ["12345", "1234567890", "+1 987 654 3210 9", "98765x43210", "9876543210123"]) expect(indianMobile(typed), typed).toBeNull();
  });

  it("keeps the referral's numbers inside their limits", () => {
    const page = { ...DEFAULT_PAGES.referral, referral: { ...DEFAULT_PAGES.referral.referral!, rewardPercent: 90 } };
    expect(readPublicPage("referral", page)).toEqual({ ok: false, problems: ["referral.rewardPercent: a whole number from 0 to 50"] });
  });

  it("wants a post's address, words and an author", () => {
    const got = readBlogDraft({ slug: "Two Pointers", title: { en: "T" }, summary: {}, body: { en: "x" }, tags: ["DSA", "dsa"], author: "" });
    expect(got).toEqual({ ok: false, problems: ["slug: small letters, digits and single hyphens", "author: who wrote it", "summary: write something here"] });
    expect(HALL_CONSENT.version).toBe(1);
  });
});

describe("referral rules", () => {
  const now = Date.parse("2026-12-20T00:00:00Z");
  const friend = { id: "b", email: "b@example.com", emailVerified: true, createdAt: "2026-12-10T00:00:00Z", paidBefore: false };
  const owner = { id: "a", email: "asha@gmail.com" };
  const rules = { newAccountDays: 30, monthlyCap: 2 };
  const refused = (patch: Partial<typeof friend>, used = 0) => referralRefusal({ ...friend, ...patch }, owner, rules, used, now);

  it("lets a new, confirmed friend in and refuses the rest", () => {
    expect(refused({})).toBeNull();
    expect(refused({ id: "a" })).toMatch(/own/);
    // The inviter's second account on the same mailbox.
    expect(refused({ email: "A.sha+two@googlemail.com" })).toMatch(/own/);
    expect(refused({ emailVerified: false })).toMatch(/Confirm/);
    expect(refused({ paidBefore: true })).toMatch(/first plan/);
    expect(refused({ createdAt: "2026-10-01T00:00:00Z" })).toMatch(/new accounts/);
    expect(refused({}, 2)).toMatch(/this month/);
    expect(canonicalEmail("A.B@example.com")).toBe("a.b@example.com");
  });

  it("pays a share of the price without GST, rounded down", () => {
    expect(referralReward(118_000, 18_000, 10)).toBe(10_000);
    expect(referralReward(101, 15, 10)).toBe(8);
    expect(referralReward(100, 100, 50)).toBe(0);
  });
});

describe("Markdown as HTML", () => {
  it("draws what Learn draws and never lets a text be HTML", () => {
    const html = markdownHtml("# Hi <script>\n\nA **bold** `a<b` [ok](https://example.com/?a=1&b=2) [no](javascript:alert(1)) 10^5\n\n> [!TIP]\n> Use a map\n\n- one\n- two\n\n```py\nprint('<b>')\n```\n\n| a | b |\n|---|--:|\n| x | 1 |");
    expect(html).toContain("<h2>Hi &lt;script&gt;</h2>");
    expect(html).toContain("<strong>bold</strong> <code>a&lt;b</code>");
    expect(html).toContain('<a href="https://example.com/?a=1&amp;b=2" rel="noopener nofollow">ok</a>');
    expect(html).not.toContain("javascript:");
    expect(html).toContain("10<sup>5</sup>");
    expect(html).toContain('<aside class="call call-tip">');
    expect(html).toContain("<li>two</li>");
    expect(html).toContain("print(&#39;&lt;b&gt;&#39;)");
    expect(html).toContain('<td class="num">1</td>');
    expect(html).not.toMatch(/<\/?(?:script|b)\b/i);
  });

  it("gives a plain start for a search result", () => {
    expect(plainText("## Two & more\n\n```\ncode\n```\n\nSome **words** here to cut", 30)).toBe("Two & more Some words here…");
  });
});

describe("the default pages' buttons", () => {
  it("say what they open", () => {
    const opens: Readonly<Record<string, RegExp>> = { courses: /course|^Start learning$/, sheet: /sheet/, practice: /problem/, roadmap: /roadmap/, "plan/ask": /^Make (mine|my plan)$/, build: /project/, labs: /lab/, "ai-track": /^Work with AI$/, battles: /battle/, signup: /^Start free$/ };
    for (const [id, page] of Object.entries(DEFAULT_PAGES))
      for (const b of page.sections.flatMap((s) => s.buttons)) expect(b.label.en, `${id}: ${b.to}`).toMatch(opens[b.to] ?? /^$/);
  });
});
