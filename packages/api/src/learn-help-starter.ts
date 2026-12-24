import type { HelpArticleDraft, HelpCategoryDraft } from "@parikshaa/store";

/**
 * Starter pages for the help centre: what learners most often ask, in English and Hinglish, about what Learn does
 * today. Staff add them as drafts from the console, read them, change them and publish them one by one; nothing here
 * is shown to a learner by itself. Lane E's own file.
 */
export const STARTER_CATEGORIES: readonly HelpCategoryDraft[] = [
  { slug: "getting-started", title: { en: "Getting started", hg: "Shuruaat" }, icon: "start", position: 1 },
  { slug: "courses-and-lessons", title: { en: "Courses and lessons", hg: "Courses aur lessons" }, icon: "lesson", position: 2 },
  { slug: "running-code", title: { en: "Running code", hg: "Code chalana" }, icon: "code", position: 3 },
  { slug: "contests", title: { en: "Contests", hg: "Contests" }, icon: "contest", position: 4 },
  { slug: "your-account", title: { en: "Your account", hg: "Aapka account" }, icon: "account", position: 5 },
  { slug: "something-is-wrong", title: { en: "Something is wrong", hg: "Kuch theek nahi chal raha" }, icon: "fix", position: 6 },
];

type Starter = Omit<HelpArticleDraft, "categoryId"> & { readonly category: string };

export const STARTER_ARTICLES: readonly Starter[] = [
  {
    slug: "where-do-i-begin",
    category: "getting-started",
    kind: "guide",
    title: { en: "Where do I begin?", hg: "Kahan se shuru karun?" },
    keywords: "start first beginner new naya",
    position: 1,
    published: true,
    body: {
      en: "Open **Courses** and pick the one that fits you. A course is a list of steps: read the lesson, then solve the problems under it.\n\n1. New to programming? Start with a language course.\n2. Know a language already? Start with data structures and algorithms.\n3. Do a little every day. Your home page always shows the step you left.\n\nYou can change your course at any time, and nothing you finished is lost.",
      hg: "**Courses** kholo aur apne hisaab ka course chuno. Course ek ke baad ek steps ki list hai: pehle lesson padho, phir uske problems solve karo.\n\n1. Programming me naye ho? Language course se shuru karo.\n2. Language aati hai? Data structures aur algorithms se shuru karo.\n3. Roz thoda karo. Home page par wahi step dikhta hai jahan chhoda tha.\n\nCourse kabhi bhi badal sakte ho; jo poora kiya hai wo rehta hai.",
    },
  },
  {
    slug: "read-in-hinglish",
    category: "getting-started",
    kind: "guide",
    title: { en: "Can I read in Hinglish?", hg: "Kya Hinglish me padh sakte hain?" },
    keywords: "language hindi english bhasha switch",
    position: 2,
    published: true,
    body: {
      en: "Yes. A lesson or a problem that has a Hinglish version shows a switch near its title: **English** and **Hinglish**. Your choice is kept for the next page too.\n\nMenus and buttons stay in English. When a page has no Hinglish version yet, you see it in English.",
      hg: "Haan. Jis lesson ya problem ka Hinglish version hai, uske title ke paas ek switch hota hai: **English** aur **Hinglish**. Jo chuna wo agle page par bhi rehta hai.\n\nMenu aur buttons English me hi rehte hain. Kisi page ka Hinglish version abhi nahi hai to wo English me dikhega.",
    },
  },
  {
    slug: "lesson-not-marked-done",
    category: "courses-and-lessons",
    kind: "fix",
    title: { en: "I read a lesson but it is not marked done", hg: "Lesson padh liya par done nahi dikh raha" },
    keywords: "progress tick complete finish",
    position: 1,
    published: true,
    body: {
      en: "A lesson is done when you press the button at its end that marks it done. Reading alone does not mark it.\n\nIf you did press it:\n\n1. Check that you are signed in, and with the same account.\n2. Check your internet connection, then reload the page.\n3. If the tick is still missing, report it from the end of the lesson.",
      hg: "Lesson tab done hota hai jab aap uske aakhir me mark-as-done button dabate ho. Sirf padhne se mark nahi hota.\n\nAgar button dabaya tha:\n\n1. Dekho ki aap signed in ho, aur usi account se.\n2. Internet check karo, phir page reload karo.\n3. Phir bhi tick nahi aaya to lesson ke aakhir se report karo.",
    },
  },
  {
    slug: "what-the-verdicts-mean",
    category: "running-code",
    kind: "guide",
    title: { en: "What the results of a submission mean", hg: "Submission ke result ka matlab" },
    keywords: "wrong answer runtime error time limit TLE compile accepted WA RE CE verdict",
    position: 1,
    published: true,
    body: {
      en: "- **Accepted**: every test passed.\n- **Wrong answer**: your code ran, but one output was not the expected one. Try small and extreme inputs by hand.\n- **Time limit exceeded**: your code was too slow. Look for a loop inside a loop you can remove.\n- **Runtime error**: your code stopped in the middle. The usual reasons are an index outside an array, a division by zero, or recursion without an end.\n- **Compile error**: the code did not build. The message names the line.",
      hg: "- **Accepted**: saare tests pass.\n- **Wrong answer**: code chala, par ek output sahi nahi tha. Chhote aur sabse bade input haath se try karo.\n- **Time limit exceeded**: code slow tha. Dekho koi loop ke andar loop hat sakta hai kya.\n- **Runtime error**: code beech me ruk gaya. Aam wajah: array ke bahar index, zero se divide, ya recursion jo rukta nahi.\n- **Compile error**: code build nahi hua. Message me line number hota hai.",
    },
  },
  {
    slug: "works-on-my-computer",
    category: "running-code",
    kind: "fix",
    title: { en: "My code works on my computer but fails here", hg: "Code mere computer par chalta hai, yahan fail hota hai" },
    keywords: "judge different output local wrong answer",
    position: 2,
    published: true,
    body: {
      en: "The judge runs your code on many inputs you cannot see. Check these first:\n\n1. Does the code print anything extra, like a prompt or a debug line? Remove it.\n2. Do you read all of the input, in the order the problem gives it?\n3. Do you use a variable before giving it a value? Your computer may start it at zero by luck.\n4. Can a number be larger than your type holds? In C++ use `long long`; in Java use `long`.\n\nIf you are sure a test is wrong, report it from the problem page and choose **A test case**.",
      hg: "Judge aapka code kai aise inputs par chalata hai jo dikhte nahi. Pehle ye dekho:\n\n1. Kya code kuch extra print karta hai, jaise prompt ya debug line? Hata do.\n2. Kya poora input padhte ho, usi order me jo problem me diya hai?\n3. Kya koi variable bina value diye use ho raha hai? Aapke computer par wo kismat se zero ho sakta hai.\n4. Kya number type se bada ho sakta hai? C++ me `long long`, Java me `long` use karo.\n\nPakka lagta hai ki test galat hai to problem page se report karo aur **A test case** chuno.",
    },
  },
  {
    slug: "code-does-not-run",
    category: "something-is-wrong",
    kind: "fix",
    title: { en: "Run or Submit does nothing", hg: "Run ya Submit dabane par kuch nahi hota" },
    keywords: "button stuck loading waiting queue cannot run",
    position: 1,
    published: true,
    body: {
      en: "1. Look at the top of the page: when something is down for everyone, a notice says so there.\n2. Check that you are signed in.\n3. Wait a few seconds and press again. At busy times your code waits its turn.\n4. Reload the page. Your code is kept in this browser.\n5. Still nothing? Report it from the problem page.",
      hg: "1. Page ke upar dekho: agar sabke liye kuch band hai to wahan notice hota hai.\n2. Dekho ki aap signed in ho.\n3. Kuch second ruk kar phir dabao. Bheed ke time code apni baari ka wait karta hai.\n4. Page reload karo. Aapka code isi browser me saved hai.\n5. Phir bhi nahi chala? Problem page se report karo.",
    },
  },
  {
    slug: "page-looks-broken",
    category: "something-is-wrong",
    kind: "fix",
    title: { en: "A page looks broken or old", hg: "Page tuta hua ya purana dikh raha hai" },
    keywords: "blank white cache refresh layout",
    position: 2,
    published: true,
    body: {
      en: "1. Reload the page.\n2. Turn off extensions that change pages, such as ad blockers or dark-mode tools, and reload.\n3. Update your browser, or try another one.\n4. If it still looks wrong, report it and say which page it was and what you saw.",
      hg: "1. Page reload karo.\n2. Page badalne wale extensions (ad blocker, dark mode) band karke reload karo.\n3. Browser update karo, ya dusra browser try karo.\n4. Phir bhi galat dikhe to report karo: kaunsa page tha aur kya dikha.",
    },
  },
  {
    slug: "contest-questions",
    category: "contests",
    kind: "guide",
    title: { en: "Before you enter a contest", hg: "Contest me jaane se pehle" },
    keywords: "camera proctored rules register screen",
    position: 1,
    published: true,
    body: {
      en: "Open the contest's page and read its rules before the day. It says when it starts, how long it runs and what it needs from you.\n\n- Register before it starts.\n- Some contests are watched and need a camera and screen sharing. Their page says so.\n- Use a computer, a charger and a steady connection.\n- Join a few minutes early.",
      hg: "Contest ka page pehle se khol kar rules padho. Usme start time, kitni der chalega aur aapse kya chahiye, sab likha hota hai.\n\n- Shuru hone se pehle register karo.\n- Kuch contests proctored hote hain: camera aur screen sharing chahiye. Unke page par likha hota hai.\n- Computer, charger aur theek internet rakho.\n- Kuch minute pehle join karo.",
    },
  },
  {
    slug: "signed-in-somewhere-else",
    category: "your-account",
    kind: "fix",
    title: { en: "I am signed in on a device I do not use", hg: "Aise device par signed in hun jo mera nahi" },
    keywords: "security logout device session password hacked",
    position: 1,
    published: true,
    body: {
      en: "1. Open **Account**, then **Devices**.\n2. Press **Sign out everywhere else**.\n3. On the same page, change your password. That also signs out every other device.\n\nIf you sign in with Google, check your Google account's security page too.",
      hg: "1. **Account** kholo, phir **Devices**.\n2. **Sign out everywhere else** dabao.\n3. Usi page par password badlo. Isse baaki sab devices bhi sign out ho jaate hain.\n\nGoogle se sign in karte ho to apne Google account ka security page bhi dekho.",
    },
  },
  {
    slug: "download-or-delete-my-data",
    category: "your-account",
    kind: "guide",
    title: { en: "Download or delete my data", hg: "Apna data download ya delete karna" },
    keywords: "privacy account close remove export",
    position: 2,
    published: true,
    body: {
      en: "Both are under **Account**, then **Privacy and data**.\n\n- **Download my data** gives you one file: your code, notes, progress, orders, reports and more. It also names what is not in it, such as contest reviews. For the rest, report a problem and ask.\n- **Delete my account** removes your name, email, notes and study record. It cannot be undone, so download first.",
      hg: "Dono **Account** me **Privacy and data** ke andar hain.\n\n- **Download my data** se ek file milti hai: code, notes, progress, orders, reports aur baaki. Jo usme nahi hai (jaise contest reviews) uska naam bhi file me likha hota hai. Wo chahiye to **Report a problem** se maango.\n- **Delete my account** se naam, email, notes aur padhai ka record hat jaata hai. Ye wapas nahi hota, isliye pehle download karo.",
    },
  },
];
