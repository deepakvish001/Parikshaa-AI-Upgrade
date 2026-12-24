import type { PublicButton, PublicItem, PublicPage, PublicPageId, PublicSection, PublicSectionId, PublicText } from "@parikshaa/core";

/**
 * The outside pages' first words (TP8): what the console's editor opens with before staff save anything, and what
 * Learn's own Blog, Pricing, Referral and Hall of fame say until staff publish theirs. The landing page is never served
 * from here: nothing opens at the site's address until a person publishes it.
 *
 * No number, no price, no person: those are read from the site itself or not shown. A section that needs something only
 * the site's team can say (a founder's note, what companies asked) starts off and empty: what belongs in it is told in
 * the console's editor (PublicPageEditor.tsx), never in words that could go out.
 */

const t = (en: string, hg = ""): PublicText => ({ en, hg });
const none = t("");
const button = (label: PublicText, to: string): PublicButton => ({ label, to });
const item = (title: PublicText, body: PublicText = none, more: Partial<PublicItem> = {}): PublicItem => ({ tag: none, title, body, to: "", code: "", free: "", plus: "", asked: "", ...more });
const section = (id: PublicSectionId, title: PublicText, more: Partial<PublicSection> = {}): PublicSection => ({ id, on: true, eyebrow: none, title, body: none, buttons: [], items: [], ...more });

const COMPARE: readonly PublicItem[] = [
  item(t("Problems with hidden tests", "Hidden tests ke saath problems"), none, { tag: t("Practise", "Practice"), free: "yes", plus: "yes" }),
  item(t("Hints, one step at a time", "Hints, ek ek karke"), none, { tag: t("Practise", "Practice"), free: "yes", plus: "yes" }),
  item(t("Problem of the day and streak", "Roz ka problem aur streak"), none, { tag: t("Practise", "Practice"), free: "yes", plus: "yes" }),
  item(t("Lessons with runnable code", "Lessons, jinka code wahin chalta hai"), none, { tag: t("Learn with clarity", "Saaf samajh"), free: "First modules", plus: "yes" }),
  item(t("Dry runs, line by line", "Line by line dry run"), none, { tag: t("Learn with clarity", "Saaf samajh"), free: "First modules", plus: "yes" }),
  item(t("A study plan around your date", "Aapki taareekh ke hisaab se plan"), none, { tag: t("Your plan", "Aapka plan"), free: "no", plus: "yes" }),
  item(t("Revision that comes back on time", "Sahi din par wapas aata revision"), none, { tag: t("Your plan", "Aapka plan"), free: "yes", plus: "yes" }),
];

const FAQ: readonly PublicItem[] = [
  item(t("Do I need to know programming first?", "Kya pehle se programming aani chahiye?"), t("No. The first lessons start at printing a line and explain each word. If you know the basics, open the sheet and start at your level.", "Nahi. Pehle lessons ek line print karne se shuru hote hain. Basics aate hain to seedha sheet kholiye."), { tag: t("Getting started", "Shuruaat") }),
  item(t("Which languages can I write in?", "Kaunsi language me likh sakte hain?"), t("Each problem lists the languages it accepts beside the editor. Lessons can be read in English or in Hinglish.", "Har problem ke editor ke paas uski languages likhi hain. Lessons English ya Hinglish me padh sakte hain."), { tag: t("Getting started", "Shuruaat") }),
  item(t("Is my work private?", "Kya mera kaam private hai?"), t("Yes. Your answers, notes and progress are yours. Nothing of yours is shown to another learner unless you choose to share it.", "Haan. Aapke jawab, notes aur progress sirf aapke hain. Aapki marzi ke bina kisi aur ko nahi dikhte."), { tag: t("Your account", "Aapka account") }),
  item(t("Can I delete my account?", "Kya account delete kar sakte hain?"), t("Yes, from your profile, at any time. What you wrote goes with it.", "Haan, profile se, kabhi bhi. Aapka likha hua bhi saath me jaata hai."), { tag: t("Your account", "Aapka account") }),
];

const CLOSING = section("cta", t("Open the first problem", "Pehla problem kholiye"), {
  body: t("It takes a minute to start, and what you do today counts tomorrow.", "Shuru karne me ek minute lagta hai, aur aaj ka kaam kal kaam aata hai."),
  buttons: [button(t("Start practising", "Practice shuru karein"), "courses"), button(t("See the sheets", "Sheets dekhein"), "sheet")],
});

export const DEFAULT_PAGES: Readonly<Record<PublicPageId, PublicPage>> = {
  landing: {
    seo: {
      title: t("Practise coding and get ready for placements", "Coding practice aur placement ki taiyari"),
      description: t("Coding problems with hidden tests, lessons with code you can run, and sheets in the right order. In English and Hinglish.", "Hidden tests wale coding problems, chalne wale code ke saath lessons, aur sahi order me sheets. English aur Hinglish me."),
    },
    referral: null,
    sections: [
      section("hero", t("Practise until the interview feels familiar", "Itni practice ki interview jaana-pehchaana lage"), {
        eyebrow: t("Learn, practise, revise", "Seekho, practice karo, dohrao"),
        body: t("Read a lesson, solve the problem it leads to, and see it again on the day you would forget it.", "Lesson padho, uska problem solve karo, aur jis din bhoolne wale ho us din dobara dekho."),
        buttons: [button(t("Start learning", "Seekhna shuru karein"), "courses"), button(t("See the sheets", "Sheets dekhein"), "sheet")],
        items: [
          item(t("Your goal", "Aapka goal"), t("Pick a date and the hours you have.", "Taareekh aur apne ghante chuno.")),
          item(t("Today's tasks", "Aaj ke kaam"), t("A lesson, two problems, one revision.", "Ek lesson, do problems, ek revision.")),
          item(t("Your progress", "Aapki progress"), t("Solved by level and by topic.", "Level aur topic ke hisaab se.")),
          item(t("Revise on time", "Sahi din revision"), t("Cards come back before you forget.", "Bhoolne se pehle cards wapas aate hain.")),
        ],
      }),
      section("proof", t("Learning here now", "Yahan seekh rahe hain"), { on: false }),
      section("sheets", t("Sheets in the order that works", "Sheets, sahi order me"), { body: t("Each problem builds on the one before it.", "Har problem pichhle par tika hai."), buttons: [button(t("All sheets", "Saari sheets"), "sheet")] }),
      section("demo", t("The statement, your code and the verdict in one place", "Sawaal, code aur nateeja ek hi jagah"), {
        body: t("Run the samples, then submit to the hidden tests.", "Pehle samples chalao, phir hidden tests par submit karo."),
        items: [
          item(t("Total of the marks", "Marks ka total"), t("Read `n`, then `n` marks. Print their total.", "`n` padho, phir `n` marks. Unka total print karo."), {
            code: "n = int(input())\nmarks = list(map(int, input().split()))\nprint(sum(marks))",
          }),
        ],
      }),
      section("companies", t("Practise what interviews ask", "Wahi practice jo interview me poochha jaata hai"), { on: false }),
      section("compare", t("What is free and what Plus adds", "Kya free hai aur Plus me kya milta hai"), { on: false, items: COMPARE }),
      section("stories", t("From learners who agreed to share", "Un learners se jinhone share karne ki haan ki"), { on: false }),
      section("note", t("A note before you begin", "Shuru karne se pehle ek baat"), { on: false }),
      section("faq", t("Questions people ask first", "Pehle poochhe jaane wale sawaal"), { items: FAQ }),
      CLOSING,
    ],
  },
  blog: {
    seo: { title: t("Blog"), description: t("Guides on coding practice, interviews and placements, in English and Hinglish.") },
    referral: null,
    sections: [
      section("hero", t("Blog"), { body: t("Guides on practice, interviews and placements.", "Practice, interview aur placement par guides.") }),
      section("promo", t("Read, then solve one", "Padho, phir ek solve karo"), {
        body: t("Reading helps most when you try it the same day.", "Padha hua usi din karke dekho, tab yaad rehta hai."),
        buttons: [button(t("Start with a course", "Course se shuru karein"), "courses")],
      }),
    ],
  },
  pricing: {
    seo: { title: t("Plans and pricing"), description: t("What is free, and what each plan adds.") },
    referral: null,
    sections: [
      section("plans", t("Upgrade your plan"), { body: t("Prices include GST. A plan starts the moment it is paid for and ends by itself: nothing renews.") }),
      section("compare", t("Free and Plus, side by side"), { items: COMPARE }),
      section("faq", t("About payments"), {
        items: [
          item(t("Does a plan renew by itself?"), t("No. It runs for the days it says and then ends. Buying again adds days to the end.")),
          item(t("Do I get an invoice?"), t("Yes, a GST invoice for every payment, on the Plus page.")),
          item(t("I already have Plus. What if I buy again?"), t("The new days start when the current ones end, so none are lost.")),
        ],
      }),
      // Off until someone is there to ring back.
      section("callback", t("Request a callback"), { on: false, body: t("Not sure which plan fits? Leave your number and our team will ring you.") }),
      section("cta", t("Not sure yet?"), { body: t("Start free. Your progress stays when you upgrade."), buttons: [button(t("Start for free"), "courses")] }),
    ],
  },
  "hall-of-fame": {
    seo: { title: t("Hall of fame"), description: t("Placement stories from learners who agreed to share them.") },
    referral: null,
    sections: [
      section("hero", t("Got placed? Take your place here"), { body: t("Tell the next learner how you did it. Your story goes up only after you agree and our team has read it, and you can take it down at any time.") }),
    ],
  },
  referral: {
    seo: { title: t("Invite friends"), description: t("Invite a friend and earn when they take their first plan.") },
    referral: { friendPercent: 10, rewardPercent: 10, holdDays: 15, newAccountDays: 30, monthlyCap: 20 },
    sections: [
      section("hero", t("Invite friends, earn together"), { body: t("Your friend pays less for their first plan, and you earn a share of it.") }),
      section("example", t("How the sum works"), { body: t("The share is counted on what your friend pays, without its GST.") }),
      section("steps", t("How it works"), {
        items: [item(t("Share your link")), item(t("A friend takes their first plan"), t("With your link, on a new account.")), item(t("Your reward is paid"), t("After the waiting days, by our team."))],
      }),
      section("terms", t("The rules"), {
        body: t("- Your own accounts do not count, and neither does a second plan.\n- A refunded payment earns nothing.\n- We may stop a link that is misused, and cancel what it has not yet been paid."),
      }),
    ],
  },
};
