import { describe, expect, it } from "vitest";
import {
  announcementIn,
  announcementPhase,
  announcementProblems,
  cleanAnnouncement,
  EMPTY_ANNOUNCEMENT,
  liveAnnouncement,
  missingLanguages,
  type Announcement,
  type AnnouncementDraft,
} from "./learn-announcement.js";

/** Learn's announcements (migration 0098): what staff may save, and which one Learn shows. */

const draft = (change: Partial<AnnouncementDraft> = {}): AnnouncementDraft => ({ ...EMPTY_ANNOUNCEMENT, text: { en: "Contest on Sunday", hg: "Sunday ko contest", hi: "रविवार को contest" }, ...change });
const saved = (id: string, change: Partial<Announcement> = {}): Announcement => ({ ...draft(), id, version: 1, updatedBy: "Ravi", updatedAt: "2026-12-01T00:00:00.000Z", createdAt: "2026-12-01T00:00:00.000Z", ...change });
const NOW = Date.parse("2026-12-15T10:00:00.000Z");

describe("announcementProblems", () => {
  it("takes a whole announcement, English required, the other two may wait", () => {
    expect(announcementProblems(draft())).toEqual([]);
    expect(announcementProblems(draft({ text: { en: "Only English", hg: "", hi: "" } }))).toEqual([]);
    expect(announcementProblems(draft({ text: { en: "  ", hg: "x", hi: "" } }))).toContain("text.en: English is required");
    expect(announcementProblems(null)).toEqual(["The announcement is not an object"]);
  });

  it("names every problem: length, a line break, a bad link, an end before its start, audience", () => {
    const problems = announcementProblems({
      ...draft(),
      text: { en: "x".repeat(241), hg: "a\u0007b", hi: "" },
      link: { href: "javascript:alert(1)", label: { en: "", hg: "", hi: "" } },
      startsAt: "2026-12-20T00:00:00Z",
      endsAt: "2026-12-19T00:00:00Z",
      audience: "staff",
      dismissible: "yes",
    });
    expect(problems).toEqual(
      expect.arrayContaining([
        "text.en: at most 240 characters",
        "text.hg: one line of plain text",
        "link.href: an address on this site (/…) or https://…",
        "link.label.en: English is required",
        "endsAt: after it starts",
        "audience: all or signed_in",
        "dismissible: yes or no",
      ]),
    );
  });

  it("takes a link on this site or https only", () => {
    const withHref = (href: string) => announcementProblems(draft({ link: { href, label: { en: "Open", hg: "", hi: "" } } }));
    expect(withHref("/practice/nit/contests")).toEqual([]);
    expect(withHref("https://example.com/a?b=1")).toEqual([]);
    for (const bad of ["//evil.test/x", "http://example.com", "data:text/html,x", "contests", "/a b", "/\\evil.test/x", "/\\\\evil.test"]) expect(withHref(bad)).not.toEqual([]);
  });
});

describe("the rest", () => {
  it("cleans a draft: words trimmed, times as ISO", () => {
    expect(cleanAnnouncement(draft({ text: { en: " Hi ", hg: "", hi: "" }, startsAt: "2026-12-20T05:30:00+05:30" }))).toMatchObject({ text: { en: "Hi" }, startsAt: "2026-12-20T00:00:00.000Z" });
  });

  it("flags a language missing in its words or its link's", () => {
    expect(missingLanguages(draft())).toEqual([]);
    expect(missingLanguages(draft({ text: { en: "a", hg: "", hi: "b" } }))).toEqual(["hg"]);
    expect(missingLanguages(draft({ link: { href: "/x", label: { en: "Go", hg: "Jao", hi: "" } } }))).toEqual(["hi"]);
  });

  it("knows where it stands", () => {
    expect(announcementPhase(draft({ enabled: false }), NOW)).toBe("off");
    expect(announcementPhase(draft({ startsAt: "2026-12-16T00:00:00Z" }), NOW)).toBe("scheduled");
    expect(announcementPhase(draft({ endsAt: "2026-12-15T10:00:00Z" }), NOW)).toBe("ended");
    expect(announcementPhase(draft({ startsAt: "2026-12-14T00:00:00Z", endsAt: "2026-12-16T00:00:00Z" }), NOW)).toBe("live");
  });

  it("shows one: live, for this learner, not closed; the one that started last", () => {
    const all = [
      saved("a", { startsAt: "2026-12-10T00:00:00Z" }),
      saved("b", { startsAt: "2026-12-14T00:00:00Z", audience: "signed_in" }),
      saved("c", { startsAt: "2026-12-16T00:00:00Z" }),
      saved("d", { enabled: false }),
    ];
    expect(liveAnnouncement(all, NOW, true, new Set())?.id).toBe("b");
    expect(liveAnnouncement(all, NOW, false, new Set())?.id).toBe("a");
    expect(liveAnnouncement(all, NOW, true, new Set(["b"]))?.id).toBe("a");
    expect(liveAnnouncement(all, NOW, false, new Set(["a"]))).toBeNull();
    // One staff did not let learners close stays.
    expect(liveAnnouncement([saved("e", { dismissible: false })], NOW, false, new Set(["e"]))?.id).toBe("e");
  });

  it("counts one with no start from when it was written, so fixing an older one's words does not move it ahead", () => {
    const older = saved("old", { createdAt: "2026-12-01T00:00:00.000Z", updatedAt: "2026-12-15T09:00:00.000Z" });
    const newer = saved("new", { createdAt: "2026-12-10T00:00:00.000Z", updatedAt: "2026-12-10T00:00:00.000Z" });
    expect(liveAnnouncement([older, newer], NOW, false, new Set())?.id).toBe("new");
  });

  it("reads in the language asked, else English", () => {
    expect(announcementIn({ en: "Hello", hg: "Namaste", hi: "" }, "hg")).toEqual({ words: "Namaste", lang: "hg" });
    expect(announcementIn({ en: "Hello", hg: "Namaste", hi: " " }, "hi")).toEqual({ words: "Hello", lang: "en" });
  });
});
