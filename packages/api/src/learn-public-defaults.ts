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
      description: t("Learn to code from zero, then DSA for FAANG and MAANG interviews and ICPC: a plan for your date, timed rounds, and a judge that checks your code on hidden tests."),
    },
    referral: null,
    sections: [
      // The spaces that do not break keep "to final round." on one line.
      section("hero", "First line to\u00a0final\u00a0round.", {
        body: t("Win the offer. Reach the ICPC World Finals. Learn DSA in order, solve every day, and sit the round before the real one."),
        buttons: [button("Start learning", "courses"), button("See the problems", "practice")],
      }),
      section("numbers", "What is here"),
      section("plan", "Know the next problem. Always.", {
        body: t("Say your goal and your date. You get a plan, day by day, as a board or as a sheet. Tick, star and note as you go."),
        buttons: [button("Make mine", "plan/ask")],
      }),
      section("moves", "Life happens. The plan moves.", { body: t("Tell it about holidays, exams or a longer weekend. It lays the rest out again and shows you the new last day.") }),
      section("courses", "Start with a blank file.", { body: t("Each chapter is one idea, then problems that grow one step at a time.") }),
      section("sahayak", "Stuck? Get a hint, not the answer.", { body: t("Sahayak sits beside your code. It asks what you tried, gives one hint, and waits.") }),
      section("rounds", "Sit the round before the round.", { body: t("Same length, same number of problems, same clock. Written by us in the style of each company.") }),
      section("subjects", "The half most people skip.", { body: t("Aptitude comes first in campus hiring, and core CS comes right after the code. Both are here, with every answer explained.") }),
      section("contest", "Then find out where you stand.", { body: t("Everyone gets the same problems and the same clock, and each round has its own board.") }),
      section("stages", "Zero to ICPC, step by step.", { body: t("Stop at stage 8 for interviews. Keep climbing for the regionals."), buttons: [button("See the roadmap", "roadmap")] }),
      section("proof", "Learning here now", { on: false }),
      section("features", "What you get in Learn", {
        on: false,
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
        on: false,
        body: t("Try the samples first. When they pass, submit to the hidden tests."),
        items: [item("Total of the marks", "Read `n`, then `n` marks. Print their total.", { to: "courses", code: DEMO_CODE })],
      }),
      section("sheets", "Sheets to work through", { on: false, body: t("Pick one and go in order. Your progress stays with your account."), buttons: [button("All sheets", "sheet")] }),
      section("free", "Free now", {
        on: false,
        body: t("Everything open here costs nothing to use. Make an account to submit code and keep your progress."),
        buttons: [button("Start learning", "courses")],
      }),
      section("companies", "", { on: false }),
      section("compare", "", { on: false }),
      section("stories", "", { on: false }),
      section("note", "Why we built this", {
        on: false,
        body: t(
          "We built Learn so that a beginner can go from a first program to harder problems in one place. First the idea in plain words. Then a dry run, so you can see what the code does. Then a problem, so you know whether you understood it.\n\nWe want the explanation to come before the test, and the practice to come right after the explanation.\n\nTeam Parikshaa",
        ),
      }),
      section("faq", "Before you start", {
        items: [
          item("I have never written code. Where do I begin?", "At stage 0. The first problem only asks you to print a line, and each one after it adds one new idea.", { to: "courses" }),
          item("Which languages can I use?", "C, C++, Java, Python and JavaScript, and SQL for database problems.", { to: "practice" }),
          item("Do I have to install anything?", "No. You write, run and submit code in the browser."),
          item("Are the company rounds real papers?", "No. We write them in the style of each company. The names belong to them.", { to: "interview" }),
          item("What do others see of me?", "Your notes are yours alone, and other learners see your code only if you share it. You are not on the leaderboard unless you join it, under a name you choose for it. A comment says “Learner”, or your username if you made your profile public."),
        ],
      }),
      section("cta", "The offer. The World Finals. Go get both.", { buttons: [button("Make my plan", "plan/ask"), button("Start learning", "courses")] }),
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
