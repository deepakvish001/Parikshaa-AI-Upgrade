import type { HelpArticleDraft, HelpCategoryDraft } from "@parikshaa/store";

/**
 * Starter pages for the help centre: what learners most often ask, in English (the platform's language; owner, 24 Dec 2026), about what Learn does
 * today. Staff add them as drafts from the console, read them, change them and publish them one by one; nothing here
 * is shown to a learner by itself. Lane E's own file.
 */
export const STARTER_CATEGORIES: readonly HelpCategoryDraft[] = [
  { slug: "getting-started", title: { en: "Getting started", hg: "" }, icon: "start", position: 1 },
  { slug: "courses-and-lessons", title: { en: "Courses and lessons", hg: "" }, icon: "lesson", position: 2 },
  { slug: "running-code", title: { en: "Running code", hg: "" }, icon: "code", position: 3 },
  { slug: "contests", title: { en: "Contests", hg: "" }, icon: "contest", position: 4 },
  { slug: "your-account", title: { en: "Your account", hg: "" }, icon: "account", position: 5 },
  { slug: "something-is-wrong", title: { en: "Something is wrong", hg: "" }, icon: "fix", position: 6 },
];

type Starter = Omit<HelpArticleDraft, "categoryId"> & { readonly category: string };

export const STARTER_ARTICLES: readonly Starter[] = [
  {
    slug: "where-do-i-begin",
    category: "getting-started",
    kind: "guide",
    title: { en: "Where do I begin?", hg: "" },
    keywords: "start first beginner new naya",
    position: 1,
    published: true,
    body: {
      en: "Open **Courses** and pick the one that fits you. A course is a list of steps: read the lesson, then solve the problems under it.\n\n1. New to programming? Start with a language course.\n2. Know a language already? Start with data structures and algorithms.\n3. Do a little every day. Your home page always shows the step you left.\n\nYou can change your course at any time, and nothing you finished is lost.",
      hg: "",
    },
  },
  {
    slug: "read-in-hinglish",
    category: "getting-started",
    kind: "guide",
    title: { en: "Can I read in Hinglish?", hg: "" },
    keywords: "language hindi english bhasha switch",
    position: 2,
    published: true,
    body: {
      en: "Yes. A lesson or a problem that has a Hinglish version shows a switch near its title: **English** and **Hinglish**. Your choice is kept for the next page too.\n\nMenus and buttons stay in English. When a page has no Hinglish version yet, you see it in English.",
      hg: "",
    },
  },
  {
    slug: "lesson-not-marked-done",
    category: "courses-and-lessons",
    kind: "fix",
    title: { en: "I read a lesson but it is not marked done", hg: "" },
    keywords: "progress tick complete finish",
    position: 1,
    published: true,
    body: {
      en: "A lesson is done when you press the button at its end that marks it done. Reading alone does not mark it.\n\nIf you did press it:\n\n1. Check that you are signed in, and with the same account.\n2. Check your internet connection, then reload the page.\n3. If the tick is still missing, report it from the end of the lesson.",
      hg: "",
    },
  },
  {
    slug: "what-the-verdicts-mean",
    category: "running-code",
    kind: "guide",
    title: { en: "What the results of a submission mean", hg: "" },
    keywords: "wrong answer runtime error time limit TLE compile accepted WA RE CE verdict",
    position: 1,
    published: true,
    body: {
      en: "- **Accepted**: every test passed.\n- **Wrong answer**: your code ran, but one output was not the expected one. Try small and extreme inputs by hand.\n- **Time limit exceeded**: your code was too slow. Look for a loop inside a loop you can remove.\n- **Runtime error**: your code stopped in the middle. The usual reasons are an index outside an array, a division by zero, or recursion without an end.\n- **Compile error**: the code did not build. The message names the line.",
      hg: "",
    },
  },
  {
    slug: "works-on-my-computer",
    category: "running-code",
    kind: "fix",
    title: { en: "My code works on my computer but fails here", hg: "" },
    keywords: "judge different output local wrong answer",
    position: 2,
    published: true,
    body: {
      en: "The judge runs your code on many inputs you cannot see. Check these first:\n\n1. Does the code print anything extra, like a prompt or a debug line? Remove it.\n2. Do you read all of the input, in the order the problem gives it?\n3. Do you use a variable before giving it a value? Your computer may start it at zero by luck.\n4. Can a number be larger than your type holds? In C++ use `long long`; in Java use `long`.\n\nIf you are sure a test is wrong, report it from the problem page and choose **A test case**.",
      hg: "",
    },
  },
  {
    slug: "code-does-not-run",
    category: "something-is-wrong",
    kind: "fix",
    title: { en: "Run or Submit does nothing", hg: "" },
    keywords: "button stuck loading waiting queue cannot run",
    position: 1,
    published: true,
    body: {
      en: "1. Look at the top of the page: when something is down for everyone, a notice says so there.\n2. Check that you are signed in.\n3. Wait a few seconds and press again. At busy times your code waits its turn.\n4. Reload the page. Your code is kept in this browser.\n5. Still nothing? Report it from the problem page.",
      hg: "",
    },
  },
  {
    slug: "page-looks-broken",
    category: "something-is-wrong",
    kind: "fix",
    title: { en: "A page looks broken or old", hg: "" },
    keywords: "blank white cache refresh layout",
    position: 2,
    published: true,
    body: {
      en: "1. Reload the page.\n2. Turn off extensions that change pages, such as ad blockers or dark-mode tools, and reload.\n3. Update your browser, or try another one.\n4. If it still looks wrong, report it and say which page it was and what you saw.",
      hg: "",
    },
  },
  {
    slug: "contest-questions",
    category: "contests",
    kind: "guide",
    title: { en: "Before you enter a contest", hg: "" },
    keywords: "camera proctored rules register screen",
    position: 1,
    published: true,
    body: {
      en: "Open the contest's page and read its rules before the day. It says when it starts, how long it runs and what it needs from you.\n\n- Register before it starts.\n- Some contests are watched and need a camera and screen sharing. Their page says so.\n- Use a computer, a charger and a steady connection.\n- Join a few minutes early.",
      hg: "",
    },
  },
  {
    slug: "signed-in-somewhere-else",
    category: "your-account",
    kind: "fix",
    title: { en: "I am signed in on a device I do not use", hg: "" },
    keywords: "security logout device session password hacked",
    position: 1,
    published: true,
    body: {
      en: "1. Open **Account**, then **Devices**.\n2. Press **Sign out everywhere else**.\n3. On the same page, change your password. That also signs out every other device.\n\nIf you sign in with Google, check your Google account's security page too.",
      hg: "",
    },
  },
  {
    slug: "download-or-delete-my-data",
    category: "your-account",
    kind: "guide",
    title: { en: "Download or delete my data", hg: "" },
    keywords: "privacy account close remove export",
    position: 2,
    published: true,
    body: {
      en: "Both are under **Account**, then **Privacy and data**.\n\n- **Download my data** gives you one file: your code, notes, progress, orders, reports and more. It also names what is not in it, such as contest reviews. For the rest, report a problem and ask.\n- **Delete my account** removes your name, email, notes and study record. It cannot be undone, so download first.",
      hg: "",
    },
  },
];
