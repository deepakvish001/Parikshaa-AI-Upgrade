import type { LegalPageId, PublicItem, PublicPage } from "@parikshaa/core";

/**
 * First drafts of the Terms, Privacy and Refund pages, for the console's editor. They are never served: each page shows
 * only what staff published, and nothing is published while a `[to fill]` stands in it (learn-public.ts). A lawyer reads
 * them first; the console says so.
 *
 * Every sentence about what the site keeps or does is what the code does today, named beside it here. What the code and
 * docs/legal do not say (the company, the addresses, ages, periods, providers, the law) is a `[to fill]`, never a guess.
 */

const clause = (title: string, body: string): PublicItem => ({ tag: { en: "" }, title: { en: title }, body: { en: body }, to: "", code: "", free: "", plus: "", asked: "" });
const page = (title: string, description: string, intro: string, clauses: readonly PublicItem[]): PublicPage => ({
  seo: { title: { en: title }, description: { en: description } },
  referral: null,
  sections: [
    { id: "hero", on: true, eyebrow: { en: "" }, title: { en: title }, body: { en: intro }, buttons: [], items: [] },
    { id: "clauses", on: true, eyebrow: { en: "" }, title: { en: "In full" }, body: { en: "" }, buttons: [], items: clauses },
  ],
});

const CONTACT = clause(
  "Contact",
  "Write to [to fill: email address] or [to fill: postal address]. Our grievance officer is [to fill: name, email and the days within which they answer].",
);

export const LEGAL_DRAFTS: Readonly<Record<LegalPageId, PublicPage>> = {
  terms: page(
    "Terms of use",
    "The terms for using Learn.",
    "These terms are between you and [to fill: the company's registered name] of [to fill: its registered address] (\"we\"). They cover the Learn site: its lessons, problems, sheets, contests and the account you make on it.",
    [
      clause(
        "Who may use Learn",
        "[to fill: the age from which someone may open an account alone, and what a parent or guardian must do below it.]\n\nFor a proctored contest, a learner who says they are under 18 also needs a guardian's consent first. We ask the guardian through a link sent to their email.", // contest.ts askGuardian
      ),
      clause(
        "Your account",
        "You need an account to submit code and keep your progress. Give an email address that is yours, and keep your password to yourself. One email address has one account on this site.", // learners_org_email_idx (0013)
      ),
      clause("Our lessons and problems", "The lessons, problems, tests, drawings and dry runs belong to [to fill: owner of the content]. Use them for your own learning. Do not copy, sell or publish them. [to fill: any other permission or limit.]"),
      clause(
        "Your code and words",
        "What you write stays yours. We store your code and run it so that the judge can check it and you can see it again. [to fill: the permission a learner gives us for code and stories they choose to share.]",
      ),
      clause("Fair use", "Do not try to break into the site or another person's account, read the hidden tests, overload the judge, or copy the site with a program."),
      clause(
        "Battles and messages",
        "In a battle two learners solve the same problem against the clock. Solve it yourself: no help from another person, and no second account to win. Writing to friends is for learners who are 18 or older. Do not send anything rude, unlawful or meant to sell, and do not ask for or share phone numbers, addresses or passwords. You can block anyone and report a message; our team may stop someone who misuses this from writing.", // learn-friends.ts; BattleFriends.tsx, Talk.tsx Agree
      ),
      clause(
        "Contests",
        "Each contest shows its rules, and its privacy notice, before you agree to take part. A proctored contest may use your camera or your shared screen, and may submit your work by itself when a rule in its notice says so. A person, not a program, decides whether a rule was broken. You are told and may appeal.", // privacy.ts contestLines; integrity.ts
      ),
      clause("Price", "Learn is free to use now. If we sell a plan later, you will see its price and its length before you pay. [to fill: whether the refund policy page is part of these terms.]"),
      clause("Changes and breaks", "We add, change and remove lessons and features, and the site may be down at times. [to fill: what we promise about availability, and how we tell learners when these terms change.]"),
      clause(
        "Closing an account",
        "You can delete your account yourself while signed in. [to fill: when we may close an account, the notice we give, and how to object.]", // DELETE /practice/:site/account
      ),
      clause("Our responsibility", "[to fill: warranties and limits of liability, written by a lawyer.]"),
      clause("Law and courts", "[to fill: governing law and the courts that decide.]"),
      CONTACT,
    ],
  ),
  privacy: page(
    "Privacy policy",
    "What Learn keeps about you, why, and how to have it deleted.",
    "This page says what Learn keeps about you. [to fill: the company's registered name and address] decides why and how that is done.",
    [
      clause(
        "What you give us",
        "- Your name, your email address and a password. We keep only a hash of the password, not the password itself.\n- If you sign in with Google, where this site offers it, your name and email address from Google.\n- What you type into a form you send, such as a problem report, an interview experience or a success story.\n- If you register for a contest: the name you want shown and, if you are under 18, your year of birth.\n- If you are under 18 and need consent for a contest: your guardian's name and their email address. We use these to ask for the consent.\n- What you add to your profile: a username, a short text about you, and your skills, projects, work, studies and links.\n- If you join the leaderboard: the name you choose for it.\n- If you report a problem or write to our support: your messages, and the page and browser they came from.\n- If you order something by post with your coins, or claim a reward that is sent to you: your name, phone number and postal address.\n- If you ask for a call back, where this site offers it: your name, phone number and question.", // practice.ts signUp (argon2id); practice-identity.ts; contest_registrations, contest_guardian_consents (0092); prep_profiles (0045), learn_profiles (0110); learn_board_members (0102); learn_reports (0105); prep_store_orders (0021, 0101); learn_callbacks (0109)
      ),
      clause(
        "What Learn keeps as you study",
        "- The code you submit, its results and when you sent it.\n- The lessons you finish and your quiz answers.\n- The code you write in the code editor and save, and what you give it to read.\n- Your notes, lists, plan and the answers you gave to make it, revision cards, streak, coins, badges and rewards.\n- Your preferences, such as the theme, the editor's settings and what you want to be told of; and when we told you.\n- Where this site keeps a sign-in history: when you signed in, how, and the kind of browser and device. Your network address is kept there only as a code that cannot be read back.\n- How many people opened your profile, if you made it public, but not who.\n- The comments you write on problems, and what you like or dislike.\n- What you ask Sahayak, and its answers.\n- Your contests: when you registered, your score, your rank and your rating.\n- Your battles: who you played, the problem, the code you submitted in it, the result and your battle rating.\n- Your friends in Battles: who asked whom, whom you blocked, and the messages you and your friends write to each other.\n- If you turn on reminders: their time, and the address your browser gives us for sending them.", // practice_submissions, prep_* (0013 to 0054), prep_push_subscriptions; learn_* (0101 to 0110); prep_battle* (0170), learn_friend* (0171)
      ),
      clause(
        "Proctored contests",
        "Each contest shows its own notice before you agree, with everything it records. Depending on its rules, that can be photos of you, of a photo ID, of your screen and of your desk; when you left the page or full screen; copying and pasting; which keys and menus were blocked; how your code was typed; and your network address and browser. If a contest listens to the microphone, how loud it is around you is measured on your own device. No sound is recorded or sent; only that speech or noise was heard, and when, is kept. Contest photos are not recorded outside a contest.\n\nPeople look at these and decide. The notice names anything that happens by itself.", // privacy.ts contestLines, contestNoticeOf
      ),
      clause(
        "In your browser",
        "When you sign in, your browser keeps a sign-in token in its own storage. It works for up to 30 days, and we store only a hash of it. Your browser also keeps choices such as the theme and unsent code.\n\nThese pages have no advertising or analytics scripts. When a page fails, it tells our server what kind of fault it was, where in our code, on which page and in what kind of browser, and how long its loading took; never what you wrote, your name or your network address. A lesson may have a video from YouTube or Vimeo; when you open it, that company receives your network address.", // practice.ts SESSION_TTL_MS; web/index.html; sentry-tunnel.ts; learn-config video.hosts
      ),
      clause("Why we use it", "To run your account, check your code, show your progress, bring work back for revision, run contests fairly, send the emails and reminders you asked for, and keep the site safe. We use your network address to slow down too many requests. [to fill: the legal ground for each use.]"),
      clause(
        "What other people can see",
        "- The leaderboard shows you only if you join it. Then it shows the name you chose for it and your points. You can leave at any time.\n- A comment you write, and a solution you share with other learners, says \"Learner\", or your username if your profile is public.\n- The standings of a contest you register for show the name you gave when you registered, your score and your rank. A practice contest shows your username if your profile is public, else \"Learner\".\n- An interview experience or a success story shows your name once staff publish it, unless you choose to send it as \"Anonymous\".\n- A public profile, only if you turn it on, shows your name, username, the day you joined, what you wrote about yourself, your contests, your solved counts, the days you studied, your streak and your badges. You can keep a section back. If you told a contest that you are under 18, your profile stays closed.\n- Your notes are seen by no other learner. Your code is, only if you share it, or swap it after a battle.\n- Staff of the organisation that runs this site can see your account and your work.", // practice.ts leaderboard, comments (security: OPEN); prep-community.ts
      ),
      clause(
        "Battles and friends: who sees what",
        "- In a battle, the other player sees your username if your profile is public, else a name such as \"Player 48211\"; how many tests each of your tries passed; and the ready-made lines you send. They see your code only if you both say yes after the battle.\n- Once you have finished a battle with another learner, the battles' leaderboard shows that same name, your battle rating and your wins.\n- A friend in Battles sees when you are online. What you write to a friend is read by that friend alone. If one of you reports a message, our team reads that message.", // learn-battles.ts, learn-friends.ts
      ),
      clause(
        "Who else receives it",
        "- The companies that host the site, its database and its files: [to fill: names and places].\n- The company that sends our email: [to fill: name].\n- [to fill: the company that sends text or WhatsApp messages and what for, or that none are sent.]\n- Google, only if you sign in with it.\n- [to fill: Sentry, told of faults on this site, and where it is; or that it is not used.]\n- Your browser maker's push service, only if you turn on reminders in the browser. It carries the reminder to your device, encrypted.\n- Your guardian, for a contest that needs their consent: your name and the contest's.\n- Razorpay, only if you buy a plan. Your card details go to Razorpay and never reach us.\n- Sahayak, the AI tutor, is not open now, so it sends nothing to an AI company. [to fill: any feature that sends a learner's text or photos to an AI company, and its name.]", // sahayak.ts TUTOR_COMING_SOON; docs/legal/DPA.md Annex C; push.ts (RFC 8291)
      ),
      clause(
        "How long we keep it",
        "We keep your account and your work until you delete the account.\n\n- Contest photos are deleted after the results, on the day the contest's notice gives. Photos under review may be kept until the review ends, but never more than 180 days after the contest.\n- Your guardian's name and contact are kept with your registration until you delete your account.\n- Conversations with Sahayak are deleted after 180 days.\n- The sign-in history is deleted after 90 days.\n- Messages between friends are deleted after 90 days. A message that was reported is kept until our team decides, and 180 days after.\n- The address for a reward or an order is deleted [to fill: the days set in the console, 30 unless changed] days after it is closed.\n- A phone number left for a call back is deleted 30 days after the call, or 180 days after you left it.\n- [to fill: how long backups and the hosts' own logs are kept.]", // CONTEST.md 7.4; TUTOR_KEEP_DAYS; learn-public.ts CALLBACK_KEPT_MS; learn-friends-store.ts sweep
      ),
      clause(
        "When you delete your account",
        "You can do it yourself while signed in. Your name and email address are removed, and every sign-in ends. Your notes, plan, lists, revision cards, streak, coins, badges, likes, saved code, preferences, sign-in history, reports and their replies, place on the leaderboard, profile, success stories, friends, messages to and from friends and conversations with Sahayak are deleted. A battle stays in the other player's list, as one with \"A former learner\", without your code. A postal address on an order is blanked, and so are your guardian's name and contact.\n\nThe code you submitted stays, under no one's name, so that the site's counts do not change. The text of the comments you wrote is deleted; the empty place stays where others replied. An interview experience you sent stays, under \"Anonymous\", published or not. If your college put your email address on a cohort, attendance or lab list, it stays on that list until the college removes it. Contest records under review are erased once the review ends. Orders and invoices are kept for [to fill: the period the tax law asks for].", // practice-store.ts eraseLearner; prep_erase_study (0054); class_attendance (0064), class_lab_signoffs (0065); integrity.ts eraseLearner
      ),
      clause(
        "Your rights",
        "You can download a copy of your data yourself while signed in, where this site has the account page open. You may ask what we hold about you, have it corrected or erased, take back a consent, and name someone to act for you. Write to the grievance officer below. If the answer does not settle it, you may complain to the Data Protection Board of India. [to fill: how a request is made, how we check who is asking, and within how many days we answer.]",
      ),
      clause("Children", "[to fill: the age from which someone may open an account alone, how a parent's consent is taken and checked, and what is switched off for children.]"),
      clause("Keeping it safe", "Each organisation's data is kept apart in the database, passwords and sign-in tokens are stored only as hashes, and staff actions are written to a log. No system is perfectly safe. [to fill: whom we tell, and how soon, if personal data is leaked.]"),
      clause("Changes to this page", "[to fill: how learners are told when this page changes.]"),
      CONTACT,
    ],
  ),
  refund: page(
    "Refund policy",
    "When a payment for Learn is refunded, and how.",
    "Learn is free to use now, so there is nothing to pay or refund. This page is for the day a plan is sold.",
    [
      clause("What a plan is", "A plan opens parts of Learn for the number of days it names. It ends by itself: nothing renews, and nothing more is taken from you."), // prep-plus.ts
      clause("When you can have a refund", "[to fill: the cases in which we refund, the days within which to ask, and the cases in which we do not.]"),
      clause(
        "How a refund is made",
        "We refund the full amount of the order through Razorpay, to the way you paid. The days and unused credits that came with the order end then, and a credit note is issued against its invoice.", // prep-plus.ts refundOrder
      ),
      clause("How long it takes", "[to fill: the days within which we decide, and the days the bank may take after that.]"),
      clause("Paid twice, or paid without getting the plan", "[to fill: what the learner sends us, and the days within which we settle it.]"),
      CONTACT,
    ],
  ),
};
