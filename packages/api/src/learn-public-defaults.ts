import type { PublicButton, PublicItem, PublicPage, PublicPageId, PublicSection, PublicSectionId, PublicText } from "@parikshaa/core";
import { LEGAL_DRAFTS } from "./learn-public-legal.js";

/**
 * The outside pages' first words (TP8), in English only: what the console's editor opens with before staff save
 * anything, and what Learn's own Blog, Pricing, Referral and Hall of fame say until staff publish theirs. The landing
 * page is never served from here: nothing opens at the site's address until it is published, by a person or by the
 * operator's command that loads these words (learn-landing-cli.ts). Nor are the legal pages (learn-public-legal.ts).
 *
 * The landing page speaks of Learn alone (owner, 24 Dec 2026), and each sentence is something Learn does today. What
 * depends on a screen names it (`to`) and is drawn only while that screen is on; that Learn is free is said by a section
 * that goes away once the site sells a plan. No number, no price, no person: those are read from the site itself or not
 * shown. A section only the site's team can fill (companies) starts off and empty.
 */

const t = (en: string): PublicText => ({ en });
const none = t("");
const button = (label: string, to: string): PublicButton => ({ label: t(label), to });
const item = (title: string, body = "", more: Partial<PublicItem> = {}): PublicItem => ({ tag: none, title: t(title), body: t(body), to: "", code: "", free: "", plus: "", asked: "", ...more });
const section = (id: PublicSectionId, title: string, more: Partial<PublicSection> = {}): PublicSection => ({ id, on: true, eyebrow: none, title: t(title), body: none, buttons: [], items: [], ...more });

const COMPARE: readonly PublicItem[] = [
  item("Problems with hidden tests", "", { tag: t("Practise"), free: "yes", plus: "yes" }),
  item("Hints, one step at a time", "", { tag: t("Practise"), free: "yes", plus: "yes" }),
  item("Problem of the day and streak", "", { tag: t("Practise"), free: "yes", plus: "yes" }),
  item("Lessons with runnable code", "", { tag: t("Learn with clarity"), free: "First modules", plus: "yes" }),
  item("Dry runs, line by line", "", { tag: t("Learn with clarity"), free: "First modules", plus: "yes" }),
  item("A study plan around your date", "", { tag: t("Your plan"), free: "no", plus: "yes" }),
  item("Revision that comes back on time", "", { tag: t("Your plan"), free: "yes", plus: "yes" }),
];

const DEMO_CODE = `import java.util.Scanner;

class Main {
  public static void main(String[] args) {
    Scanner in = new Scanner(System.in);
    int n = in.nextInt();
    long total = 0;
    for (int i = 0; i < n; i++) {
      total += in.nextInt();
    }
    System.out.println(total);
  }
}`;

export const DEFAULT_PAGES: Readonly<Record<PublicPageId, PublicPage>> = {
  landing: {
    seo: {
      title: t("Learn C++ or Java from zero"),
      description: t("Chapters with line-by-line dry runs, coding problems checked by a judge, and code you write and run in your browser. Start from your first program."),
    },
    referral: null,
    sections: [
      section("hero", "Learn to code from zero, in C++ or Java", {
        eyebrow: t("Read, trace, write, check"),
        body: t("Start with your first program. Read a short chapter, follow its dry run line by line, then write the code yourself and let the judge check it."),
        buttons: [button("Start learning", "courses"), button("See the sheets", "sheet")],
        items: [
          item("Short chapters", "One idea at a time, from printing a line.", { to: "courses" }),
          item("Dry runs", "See each variable change, step by step.", { to: "courses" }),
          item("A real judge", "Your code runs on tests you cannot see.", { to: "courses" }),
          item("Revision", "Solved problems return on a later day.", { to: "revision" }),
        ],
      }),
      section("proof", "Learning here now"),
      section("features", "What you get in Learn", {
        body: t("Each part leads to the next: read an idea, trace it, then solve a problem on it."),
        items: [
          item("Chapters with dry runs", "C++ and Java from the first program: input and output, conditions, loops, then arrays, strings and more. A dry run shows what the code does at each line.", { to: "courses" }),
          item("Practice with a judge", "Write in the browser, run the sample tests, then submit. The judge runs your code on hidden tests and tells you the result.", { to: "practice" }),
          item("Sheets", "Lists of lessons and problems in an order you can follow, with your progress marked.", { to: "sheet" }),
          item("Roadmap", "See which courses and sheets come first and what follows them.", { to: "roadmap" }),
          item("Revision", "Problems you solved come back as cards. Say how well you remembered, and that sets the day you see the card again.", { to: "revision" }),
          item("Contests", "Solve a set of problems against the clock. The rules, and any proctoring, are shown before you agree to start.", { to: "contests" }),
          item("Planner", "Tell it what you want to learn and how much time you have. It lays the work out day by day.", { to: "plan" }),
        ],
      }),
      section("demo", "The question, your code and the result together", {
        body: t("Try the samples first. When they pass, submit to the hidden tests."),
        items: [item("Total of the marks", "Read `n`, then `n` marks. Print their total.", { to: "courses", code: DEMO_CODE })],
      }),
      section("sheets", "Sheets to work through", { body: t("Pick one and go in order. Your progress stays with your account."), buttons: [button("All sheets", "sheet")] }),
      section("free", "Free now", {
        body: t("Everything open here costs nothing to use. Make an account to submit code and keep your progress."),
        buttons: [button("Start learning", "courses")],
      }),
      section("companies", "", { on: false }),
      section("compare", "", { on: false }),
      section("stories", "", { on: false }),
      section("note", "Why we built this", {
        body: t(
          "We built Learn so that a beginner can go from a first program to harder problems in one place. First the idea in plain words. Then a dry run, so you can see what the code does. Then a problem, so you know whether you understood it.\n\nWe want the explanation to come before the test, and the practice to come right after the explanation.\n\nTeam Parikshaa",
        ),
      }),
      section("faq", "Questions people ask first", {
        items: [
          item("Do I need to know programming first?", "No. The first chapters start at printing a line and explain each word. If you know the basics, start at a later chapter."),
          item("Which language should I pick?", "The courses teach C++ and Java. Pick the one your college uses, or either one if you are free to choose: the ideas are the same in both."),
          item("Do I have to install anything?", "No. You write, run and submit code in the browser."),
          item("What do others see of me?", "Your notes are yours alone, and other learners see your code only if you share it. You are not on the leaderboard unless you join it, under a name you choose for it. A comment says “Learner”, or your username if you made your profile public."),
          item("What do other people see in a contest?", "A contest you register for shows the name you give when you register, with your score. A practice contest shows your username if your profile is public, and “Learner” if it is not.", { to: "contests" }),
        ],
      }),
      section("cta", "Write your first program today", {
        body: t("Open the first chapter and go at your own pace."),
        buttons: [button("Start learning", "courses")],
      }),
    ],
  },
  blog: {
    seo: { title: t("Blog"), description: t("Guides on learning to code, practice and interviews.") },
    referral: null,
    sections: [
      section("hero", "Blog", { body: t("Guides on learning to code, practice and interviews.") }),
      section("promo", "Read, then solve one", {
        body: t("Reading helps most when you try it the same day."),
        buttons: [button("Start with a course", "courses")],
      }),
    ],
  },
  pricing: {
    seo: { title: t("Plans and pricing"), description: t("What is free, and what each plan adds.") },
    referral: null,
    sections: [
      section("plans", "Upgrade your plan", { body: t("Prices include GST. A plan starts the moment it is paid for and ends by itself: nothing renews.") }),
      section("compare", "Free and Plus, side by side", { items: COMPARE }),
      section("faq", "About payments", {
        items: [
          item("Does a plan renew by itself?", "No. It runs for the days it says and then ends. Buying again adds days to the end."),
          item("Do I get an invoice?", "Yes, a GST invoice for every payment, on the Plus page."),
          item("I already have Plus. What if I buy again?", "The new days start when the current ones end, so none are lost."),
        ],
      }),
      // Off until someone is there to ring back.
      section("callback", "Request a callback", { on: false, body: t("Not sure which plan fits? Leave your number and our team will ring you.") }),
      section("cta", "Not sure yet?", { body: t("Start free. Your progress stays when you upgrade."), buttons: [button("Start for free", "courses")] }),
    ],
  },
  "hall-of-fame": {
    seo: { title: t("Hall of fame"), description: t("Placement stories from learners who agreed to share them.") },
    referral: null,
    sections: [
      section("hero", "Got placed? Take your place here", { body: t("Tell the next learner how you did it. Your story goes up only after you agree and our team has read it, and you can take it down at any time.") }),
    ],
  },
  referral: {
    seo: { title: t("Invite friends"), description: t("Invite a friend and earn when they take their first plan.") },
    referral: { friendPercent: 10, rewardPercent: 10, holdDays: 15, newAccountDays: 30, monthlyCap: 20 },
    sections: [
      section("hero", "Invite friends, earn together", { body: t("Your friend pays less for their first plan, and you earn a share of it.") }),
      section("example", "How the sum works", { body: t("The share is counted on what your friend pays, without its GST.") }),
      section("steps", "How it works", {
        items: [item("Share your link"), item("A friend takes their first plan", "With your link, on a new account."), item("Your reward is paid", "After the waiting days, by our team.")],
      }),
      section("terms", "The rules", {
        body: t("- Your own accounts do not count, and neither does a second plan.\n- A refunded payment earns nothing.\n- We may stop a link that is misused, and cancel what it has not yet been paid."),
      }),
    ],
  },
  ...LEGAL_DRAFTS,
};
