import type { PublicButton, PublicItem, PublicPage, PublicPageId, PublicSection, PublicSectionId, PublicText } from "@parikshaa/core";
import { LEGAL_DRAFTS } from "./learn-public-legal.js";

/**
 * The outside pages' first words (TP8), in English only: what the console's editor opens with before staff save
 * anything, and what Learn's own Blog, Pricing, Referral and Hall of fame say until staff publish theirs. The landing
 * page is never served from here: nothing opens at the site's address until it is published, by a person or by the
 * operator's command that loads these words (learn-landing-cli.ts). Nor are the legal pages (learn-public-legal.ts).
 *
 * The landing page speaks of Learn alone (owner, 24 Dec 2026), and each sentence is something Learn does today;
 * FAANG, MAANG and ICPC are named as where the learning leads (owner, 26 Dec 2026), never as anyone's backing. What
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
  item("Problems with hidden tests", "", { tag: t("Problems"), free: "yes", plus: "yes" }),
  item("Hints, one step at a time", "", { tag: t("Problems"), free: "yes", plus: "yes" }),
  item("Problem of the day and streak", "", { tag: t("Problems"), free: "yes", plus: "yes" }),
  item("Lessons with runnable code", "", { tag: t("Lessons"), free: "First modules", plus: "yes" }),
  item("Dry runs, line by line", "", { tag: t("Lessons"), free: "First modules", plus: "yes" }),
  item("A study plan around your date", "", { tag: t("Planning"), free: "no", plus: "yes" }),
  item("Revision that comes back on time", "", { tag: t("Planning"), free: "yes", plus: "yes" }),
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

/** What the demo's program reads and prints, by the program: each output is worked out from its marks, never typed. */
export const DEMO_SAMPLES: ReadonlyMap<string, readonly { readonly input: string; readonly output: string }[]> = new Map([
  [
    DEMO_CODE,
    [
      [40, 35, 20],
      [18, 7],
    ].map((marks) => ({ input: `${marks.length}\n${marks.join(" ")}`, output: String(marks.reduce((sum, m) => sum + m, 0)) })),
  ],
]);

export const DEFAULT_PAGES: Readonly<Record<PublicPageId, PublicPage>> = {
  landing: {
    seo: {
      title: t("DSA, FAANG interviews and ICPC, from your first program"),
      description: t("Learn C++ or Java from zero, then DSA for FAANG and MAANG coding interviews and ICPC. Dry runs line by line, and a judge that checks your code on hidden tests."),
    },
    referral: null,
    sections: [
      section("hero", "Get Accepted.", {
        body: t("Start with your first program in C++ or Java. Go on to DSA for FAANG and MAANG coding interviews, then to ICPC. The judge runs your code, test by test, until it says Accepted."),
        buttons: [button("Start learning", "courses"), button("See the sheets", "sheet")],
        items: [
          item("Short chapters", "One idea at a time, from printing a line.", { to: "courses" }),
          item("A real judge", "Your code runs on tests you cannot see.", { to: "courses" }),
          item("FAANG style rounds", "Short lists and timed sets, like the real ones.", { to: "study-plans" }),
          item("Dry runs", "See each variable change, step by step.", { to: "courses" }),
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
      section("cta", "Hello, World. Hello, MAANG. Hello, World Finals.", {
        body: t("Your first program is one chapter away. Write it, submit it, and get your first Accepted."),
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
    seo: { title: t("Plans"), description: t("What is free, and what a plan adds.") },
    referral: null,
    sections: [
      section("plans", "Choose a plan", { body: t("Prices include GST. A plan starts the moment it is paid for and ends by itself: nothing renews.") }),
      section("compare", "What free covers, and what Plus adds", { items: COMPARE }),
      section("faq", "Before you pay", {
        items: [
          item("Does a plan renew by itself?", "No. It runs for the days it says and then ends. Buying again adds days to the end."),
          item("Do I get an invoice?", "Yes, a GST invoice for every payment, on the Plus page."),
          item("I already have Plus. What if I buy again?", "The new days start when the current ones end, so none are lost."),
        ],
      }),
      // Off until someone is there to ring back.
      section("callback", "Talk to us first", { on: false, body: t("Have a question before you decide? Leave your number and our team will ring you.") }),
      section("cta", "Try a chapter before you pay", { body: t("Read one and solve its problems first. What you finish stays in your account if you take a plan later."), buttons: [button("See the courses", "courses")] }),
    ],
  },
  "hall-of-fame": {
    seo: { title: t("Hall of fame"), description: t("Placement stories from learners who agreed to share them.") },
    referral: null,
    sections: [
      section("hero", "Found a job? Tell others what helped", { body: t("Say what you practised and what you would do again. Your story goes up only after you agree and our team has read it, and you can take it down at any time.") }),
    ],
  },
  referral: {
    seo: { title: t("Bring a friend"), description: t("What a friend saves on a first plan with your link, and what you get for it.") },
    referral: { friendPercent: 10, rewardPercent: 10, holdDays: 15, newAccountDays: 30, monthlyCap: 20 },
    sections: [
      section("hero", "Bring a friend to Learn", { body: t("They pay less for their first plan, and a share of what they pay comes to you.") }),
      section("example", "One plan, worked out", { body: t("The share is counted on what your friend pays, without its GST.") }),
      section("steps", "What happens, in order", {
        items: [item("Send your link to a friend"), item("They open an account and buy a plan", "Their first one, through your link."), item("We pay you your share", "Our team does it, after the waiting days.")],
      }),
      section("terms", "What does not count", {
        body: t("- Your own accounts do not count, and neither does a second plan.\n- A refunded payment earns nothing.\n- We may stop a link that is misused, and cancel what it has not yet been paid."),
      }),
    ],
  },
  ...LEGAL_DRAFTS,
};
