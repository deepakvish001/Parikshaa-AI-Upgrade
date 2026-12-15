# TUF study, set 2 (owner ke 20 screenshots, 15 Dec 2026)

Owner ne takeUforward (TUF) ke 20 screenshots bheje: "inko yaad kar lo achhe se, aur images dunga, ek-ek detail tak". Ye file un
screens ka poora likha hua note hai, taaki agla session bina images ke bhi jaane ki unme kya tha. Pehla set
[DESIGN-STUDY.md](DESIGN-STUDY.md) me hai (20 Oct).

**Niyam (DESIGN-STUDY wala hi):** pattern aur feature seekhna theek; TUF ka logo, naam, mascot, copy, rang, content, problems ya
hubahu layout nahi. Content me TUF ka koi text ya test nahi (LEARN-HANDOFF §1, niyam 9). Screenshots repo me nahi rakhe (unme ek
asli user ka naam aur ek shikshak ka chehra hai). Hamara design ka sach [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) hi rahega.

Aage ke images aayein to isi file ke ant me naya set (jaise "Set 3") jodo. Set 2b (screens 21–40), Set 2c (41–51) aur Set 2d (Planly ki screen recording) neeche hain.

## 1. Saare screens ka dhaancha (app shell)

- **Dark theme**, lagbhag kaala background, cards thode halke, patli borders, chhote radius. Accent ek neela; difficulty ke
  liye hara/peela/laal tags.
- **Sidebar (bayen, collapsible, upar collapse icon):**
  - Group "PREP" (collapse chevron): Dashboard, Prephub, Practice (khulta: DSA, SQL, Aptitude → Quantitative, Logical,
    Verbal), Planly (planner), Blogs.
  - Group "ADDITIONAL" aur "MY SPACE" (dono collapsed).
  - Neeche user card: initials avatar, naam, plan ka naam ("PLUS CORE").
- **Top bar (card jaisa):** bayen ek pill "Your 2026 Recap is ready →" (saal ka recap); dayen search icon, aag ka streak icon
  + ginti (0).
- **Right rail (kai pages par):** Daily Planner card (upar chhoti chetavni "Daily Planner will be removed on 18 Dec"), tabs
  Ongoing (0) / Completed (1) / Missed (1), khaali haalat ("No tasks for today" + icon), dashed "+ Add tasks" button.
  Uske neeche "Problem Of The Day ↗" card: ghadi ke saath "21 hrs left" chip + "Solve Problem" button.

## 2. Naya feature modal: streak, badges, inaam (screens 1–3)

Dashboard ke upar blur ke saath modal, label "NEW FEATURE" (bayen neeli line), X close, neeche 3 dots ka pager aur button.

1. **"Start collecting rewards and badges"**: kaale panel me saanp jaisa (zig-zag) raasta, har padaav ek card:
   7 din (1 shield + badge, rangeen, khula hua), 30, 50, 100 (2 shield + badge), 180 (T-shirt + 1 shield), 270, 365 (hoodie +
   2 shield), 500, 600, 700, 800, 900 (2 shield + badge), 1000 (2 shield + badge). Band padaav dhoosar. Line par chhote
   lock/gift icons. Button "Continue".
2. **"Introducing Badges"**: chaar shield jaise badge: "100 PROBLEMS", "7 STREAK", "50 POTD", ek subject badge ("OOPS").
   Bullets: problems solve karke problem badges; roz streak se streak badges; POTD se daily challenge badges; subject poora
   karke subject badges.
3. **"Earn your T-shirt and Hoodie"**: 180 din streak = T-shirt, 365 din = hoodie (asli maal). Button "Start earning".

**Seekh:** streak ko asli inaam se jodna; "shield" = streak bachane ka token (ek din chhoot jaye to toota nahi). Hamare paas
streak + freeze ka vichaar hai (FEATURE-IDEAS); badges aur milestones ka raasta naya.

## 3. Prephub (screens 4–5)

- Tabs upar: DSA / Core CS / System Design.
- Bada headline ki "har padaav ke liye alag roadmap", neeche social proof (kitne users ne use kiya).
- **Timeline (bayen neeli dots wali line), har step ek section:**
  1. "Write your first program": bhasha cards; C++ khula (→), Java aur Python "Soon" (dashed border).
  2. "Learn DSA (language agnostic)": sheet card (logo, naam, "Most Popular" peela tag, "497 problems"), buttons "Open sheet"
     (outline) aur "Start with Plus" (neela, paid).
  3. "Revise with FAQs": do list cards (180 India, 150 US/EU), "Explore →".
  4. "Revise concepts (last moment)": 75 India, Blind 75 US, "Explore →".
  5. "Master one topic": topic chips (Arrays, Strings, Linked List, Binary Search, "+12 more") + dayen "Search topics".
  6. "Prepare for a company" (+Plus tag): company chips (Google, Amazon, Microsoft, Meta, "+12 more") + "Search companies".
- **Seekh:** ek page jo *raaste* dikhata hai (shuru → seekho → revise → topic → company), har raasta ek card. Hamare Learn ke
  "Courses" + track ke liye achha namoona: "kahan se shuru karun" ka jawab ek nazar me.

## 4. Sheet ka page (screen 6)

- Breadcrumb (Prep Hub / DSA / sheet), title, 2 line ka parichay + "Know more", hara "+456 online" (abhi kitne log padh rahe).
- Buttons: "Start Zen mode" (bina bhatkaav), "Plan with Planly".
- Progress card dayen: bada "0 / 495", slider jaisi bar, teen hisse Basic 0/86, Core 0/288, Pro 0/111, "Share".
- "Begin with the first problem ↓" button; toolbar: search, filter, cloud (sync), shuffle (random), menu.
- **Accordion:** bade step (Beginner Problems 0/63) → andar sub-step (Fundamentals of Programming 0/7) → table.
  Table ke column: checkbox, Topic/Article, YouTube, Practice, Blog, LC, Editorial, Video, Notes, Bookmark (icon ya "-").
  Item par difficulty tag (Basic hara, Core peela, Pro laal). Har section ki row par patli progress bar + "x / y" + chevron.
- Neeche "Know more" tabs: About this sheet / Feature comparison / FAQs. About me: kya seekhoge, "logic pehle, syntax baad",
  practise → improve → revise ka chakra (timed environment, video + editorial koshish ke baad, revision pictures, AI hint,
  notes, bookmarks, planner), kiske liye hai, ant me kya kar paoge.
- **Seekh:** teen star ki progress (Basic/Core/Pro), "online abhi" ginti, Zen mode, har item ke saath sab resources ek row me.

## 5. Lesson/theory player (screens 7–9)

- **Teen hisse:** bayen sheet ka tree (search, sheet naam + "0/494", sections khulte/band, har lesson ke neeche "▷ 8 min"
  jaisi avadhi, abhi wala highlighted); beech me video (title + bookmark), neeche footer: like ginti (789), dislike, bug
  report, notes, "Completed" checkbox, pichhla/agla; dayen "Editorial" / "Discussion" tabs, "TOC" dropdown, padhne ka "%".
- Editorial: bada title, bold pehla vaakya, H2 headings, beech me diagram cards (halki background par boxes + teer, neeche
  caption), tables, summary, key terms table.
- Lambe page par neeche discussion: comments, replies, likes.
- **Seekh:** video + likha editorial saath; TOC + padhne ka %; har diagram ke neeche caption; lesson ki avadhi tree me.

## 6. Dashboard (screen 10)

- Samay ke hisaab se greeting ("Still up, <naam>?" + raat wali line). Recap banner (saal ka saar, "View your Recap →").
- "Pin your subjects" (dashed + card), planner ka promo card ("69.5K+ plans created" + avatars, "Build my plan →").
- "Continue where you left off": resume card (sheet, aakhri lesson, "Resume →", progress bar + "0%").
- "Explore Popular Topics": cards ki row (icon, naam, "179 total topics", "65 hrs", "Explore →").
- "Must-Have for Interviews": Interview Experiences card ("615 stories", "257 companies", "Round-wise", "Read stories →").
- Dayen: "DSA Progress" donut (0 / 1479, Basic 0/300 hara, Core 0/861 peela, Pro 0/316 laal, carousel dots), POTD, planner.
- **Seekh:** "jahan chhoda wahin se" sabse upar; har card par ginti + ghante; interview experiences ek alag khazana.

## 7. Practice list: DSA aur SQL (screens 11, 13)

- Breadcrumb Practice / DSA, title "Practice Set", 3 line ka parichay.
- View badalne ke 3 button: Company Asked / Pattern Based / Asked Frequency.
- Progress card: "0 / 1479", teen bars (Basic/Core/Pro).
- Toolbar: search, "1,479 problems", filter, shuffle (random problem), menu.
- **Table:** status icon, number + title, POTD tag, Difficulty tag, Companies (pehli + "+51 more"), Topics (pehla + "+1
  more"), Resources (icon link), bookmark. Neeche "10 per page" + pagination (1 2 3 … 148).
- Dayen "Top Companies" (51 total): search, Global / Indian toggle, company chips har ek ki ginti ke saath, pagination.
- SQL list wahi dhaancha, companies column nahi, 91 problems (59/29/3).
- **Seekh:** company/pattern/frequency teen nazariye ek hi list par; random problem button; India vs global companies.

## 8. Problem workspace (screens 12, 14)

- **Bayen tabs:** Problem / Solution / Submissions / Peer Solutions, bookmark.
- Title, POTD tag, difficulty, "Hints" aur "Companies" chips. Statement me bold shabd, examples (Input/Output/Explanation),
  SQL me schema ki table (ASCII box jaisi) aur example tables.
- **"Now Your Turn!"**: code se pehle ek MCQ: diye input ka sahi output chuno (4 option). Samajh pakki karne ka check.
- **"Still unsure what the problem is asking? → Explain problem"** (AI se aur examples).
- Constraints box; Hints (accordion 1, 2); **Frequently Occurring Doubts** (accordion sawaal); **Interview Follow-up
  Questions**; **Fun Facts**; **Similar Problems** (tag chips).
- Footer: like ginti, dislike, bug report, notes, timer.
- **Dayen editor:** tabs ("Tab-1" + naya tab), bhasha dropdown (C++, MySQL), Run, Submit (hara), "Guide Me" (AI) button,
  neeche Test Case panel (Sample / Hidden), footer: reset, copy, format, save, fullscreen.
- **Seekh:** code se pehle output-predict MCQ; doubts/follow-ups/fun facts ke alag section; editor me kai tabs; Guide Me.

## 9. Aptitude (screens 15–20)

- **Quantitative list:** tabs Cheat-sheet / Practice / Mocks; progress "0 / 25"; table: topic naam, Resources (doc icon),
  Practice ke 4 set (1–4 gol buttons), Mock Test 2 (1–2), teer. 25 topic (speed-time-distance se statistics tak).
- **Theory page:** upar video, neeche lamba theory: formulas (math rendering), solved examples, callout tips.
- **Cheat sheet:** collapsible sections; "Formulas and Cheat Sheet" table (Situation / Formula / Condition); "Safe
  Shortcuts" list; "Frequently Asked Questions".
- **Practice set page:** sidebar me "Back", topic naam + "Free" tag, Resources → Theory, Practice Set → Set 1–4, Mock Test,
  neeche "0/7". Hero card "Set 1" + ek line + "Start Practicing >". Teen stat cards: "10 Ques. MCQ & Coding Tasks",
  "30 Minutes Estimated Time", "Detailed Solution". "Candidate Instructions" checklist (hare tick): dhyan se padho, bahar ki
  madad (notes, internet, AI) nahi, single-correct me ek, multi-correct me sab (partial par poore number nahi).
- **Seekh:** har topic ke liye theory → cheat sheet → 4 practice set → 2 mock ka seedha kram; set shuru karne se pehle
  saaf instructions aur kitna samay lagega.

## 10. Hamare liye sujhaav (owner ki haan ke baad hi)

Kuch bhi banane se pehle tracker "Plan" me entry aur owner ki haan. Sambhavit cheezein, hamare apne design aur shabdon me:

1. Streak milestones + badges ka raasta, aur ek din chhootne par "shield" (FEATURE-IDEAS me streak freeze ke saath).
2. Dashboard par "jahan chhoda wahin se" + progress donut (Basic/Core/Pro jaisa hamara level split).
3. Problem page par code se pehle "output predict karo" MCQ, aur doubts / follow-up sawaal ke sections.
4. Practice list par company / pattern / frequency ke nazariye aur random problem.
5. Aptitude topic ka kram: theory → cheat sheet → practice sets → mock, set ke shuru me instructions card.
6. Lesson player me TOC + padhne ka % + lesson ki avadhi.

# Set 2b (owner ke agle 20 screenshots, 15 Dec 2026, screens 21–40)

Isi din owner ne aur 20 bheje. Niyam upar wala hi. Leaderboard me dikhe logon ke naam/handle, user ka naam aur TUF ke phone/email
yahan nahi likhe.

## 11. Sidebar ka poora roop (screens 22–30)

- "ADDITIONAL" khula: **Achievements** (trophy icon), **Dev Tools** (khulta: **IDE**).
- "MY SPACE" khula: **NoteSpace**, **All Lists**, **CodeSpace**, **Buganizer** (bug), **My Drops** (posts).
- Active item: halka bhara rounded background; sub-items ke bayen patli tree line.

## 12. Planly: personal plan ka wizard (screens 21, 36–40)

- **Landing (screen 21):** headline "goals ke hisaab se roadmap" (aakhri shabd neela), neeche ek line: kuch sawaal, phir
  goals, level, subjects aur roz ke samay par daily plan. Dayen upar avatars + "68.5K+ plans created". Bada card: bayen
  vertical stepper (About you → Understanding your goals → Personalised weekly sprints → Solve & Practice → Track your time
  → Progress tracker → Missed a Day/Task?), active step upar safed + neela dot, baaki dhoosar dashed line par; dayen us step
  ka live preview (About you ke sawaal). Neeche dayen "Create my plan →" + ghadi "Takes less than 3 minutes".
- **Step 1 "About you" (screen 36):** 4 zaroori sawaal (laal *), har ek ke jawab pill buttons (chuna hua neela bhara):
  1. role: SDE Intern / Software Engineer; 2. experience: 0–2 / 2–5 / 5+ saal; 3. kis tarah ke interview: Startups / FAANG /
  All Product Based / Open to all; 4. region: India / US-Europe-Others. Upar dayen "Discard my plan" aur "Close".
  **Neeche sticky bar:** patli progress bar, "Step 1 of 5", "Draft saved", dayen "Continue >".
- **Step 2 "Build your preparation" (screen 37):** "Recommended Subjects": har subject ek card, checkbox (pehle se tick):
  DSA, OOPs, DBMS, Operating Systems, Computer Networks; har card me "What's your current level?" ke radio options (DSA:
  Start from zero / Foundations / Pattern Mastery / Quick Revision; baaki: Learn from fundamentals ya Learn in depth /
  Interview preparation), chevron se band. Neeche chhota note "humne chune, aap badal sakte ho". "Other additional subjects":
  "+ LLD" button. Ek info card (neela heading): fresher ke liye basic system design aa sakta hai, abhi cover nahi, 6–12 mahine
  me aayega (seedhi imaandari). Footer: "< Previous", "Continue" (level na chuna ho to dhoosar/band).
- **Step 3 "Review your roadmap" (screens 38–40):** upar banner (bijli icon): "hamne X ghante ki padhai planned ki", dayen
  "Already covered some topics? Remove them >". Subjects accordion, har ek ke saath "Est. 183h 27m" jaisa andaaza. Khulne par
  subject → module → lesson tak tree, har row par samay aur ek delete/remove icon (jo pehle aata ho use hatao). **Dayen "Ask
  <AI>" panel:** mascot, "is syllabus ko badalne ko kaho, jaise graphs hatao, SQL joins jodo", input box (Shift+Enter nayi
  line, @ mention, send), upar history icon. Footer wahi (Step 3 of 5, Draft saved).
- **Seekh:** plan banane ke 5 step me **har step par draft apne aap save**, sawaal pills me (type nahi karna), subject + level
  matrix, ghanton ka andaaza, "jo aata hai hatao", aur AI se plan chat me badalna. Hamare Learn ke track/plan ke liye seedha
  kaam ka namoona.

## 13. Achievements: Leaderboard / Badges / Rewards (screens 22–24)

- **Leaderboard tab:** "Top 3 streaks across the community": 3D podium (1 beech me ooncha, 2 bayen, 3 dayen; purple upar ki
  satah, bade ank), har ek ke upar avatar (rank badge, pehle par crown), naam, aag + streak ginti. Dayen table: RANK (#4…#10),
  LEARNERS (avatar/initials, naam, @handle), STREAKS (aag + ginti). Neeche apni row alag patti me: "–" rank, naam + "You"
  tag, 0; neeche line "leaderboard me aane ke liye 2 din ki streak chahiye". Pagination (10 per page, 1104 pages).
- **Badges tab:** "Look how far you've come" + "★ 0 Badges earned" pill. Chaar lambe cards: Streak / Problem Solving / Subject
  Completion / POTD Badges, har ek me "· 0 Badges earned", ek line, dayen dhoosar (band) badge shield ("7 STREAK", "50
  PROBLEMS", sheet ka logo, "50 POTD") + "Yet to start" + "→".
- **Rewards tab:** upar disclaimer (fraud/misuse par order reject), "Streak milestones" + dayen "? About Reward". Wahi saanp
  wala raasta (modal wala) bada: 7, 30, 50, 100 → 365 (hoodie + 2 shield), 270, 180 (T-shirt + 1 shield) → 500, 600, 700, 800
  → 1000+, 1000, 900; har card par shield + badge ki tasveer aur "1 Shield + Badge"; line par lock icons, 180/365 par gift icon.
- **Seekh:** community leaderboard me apni jagah hamesha dikhe, aur dakhile ki saaf shart. Badges ki shreniyaan alag cards me
  "yet to start" ke saath (khaali haalat bhi prerna de).

## 14. Dev Tools: IDE (screen 25)

- Editor tabs ("Code 1 ×", "+"), dayen settings aur fullscreen. Bhasha dropdown (C++), icons: reset, format, copy, aur neela
  "▶ Run". Hello world ka shuruaati code.
- Dayen do panel: **Input** ("Enter input…", upload, copy, reset) aur **Output** (download, copy); khaali haalat: terminal
  icon + "Ready to Run" + ek line.
- Neeche status bar: UTF-8, Spaces: 4, Ln 1, Col 1, 7 lines; dayen download, open folder, save, share.
- **Seekh:** alag khula IDE jisme input/output panel aur status bar; code save karke CodeSpace me jaata hai.

## 15. My Space ke khaali pages (screens 26–30)

- **NoteSpace:** beech me badi 3D folder tasveer, "\"NoteSpace\" is empty.", "problem par save kiye notes yahan dikhenge".
- **All Lists:** illustration, "No List yet", "problems ki list banao", do button: "+ Add List" (neela) aur "✦ Smart List"
  (outline, AI se list).
- **CodeSpace:** title + "saved code, apne tarike se", dayen "New Folder"; khaali: folder tasveer, "IDE se code yahan save
  karo", "Open IDE" button.
- **Buganizer:** "Welcome, <naam>" + "apne issues track karo", "Report Bug +" button; khaali: bug wali illustration, "No Bug
  reported yet". Dayen "Production Outages" card ("abhi koi outage nahi, sab stable"), "Still facing an issue?" →
  "Troubleshooting ↗", "Need urgent help?" ke saath phone, email, WhatsApp.
- **My Drops:** "You haven't created any posts yet." (user ke posts).
- **Seekh:** har khaali page par ek tasveer, ek line ka kaaran aur ek seedha agla kadam (button). Bugs ke liye user ka apna
  tracker + live outage status, bharosa badhata hai.

## 16. Public profile (screen 31)

- Alag top nav: Dashboard, Sheets / Courses, Upgrade / Extend, dayen Hall of Fame + avatar.
- Cover banner (edit icon), bada gol avatar (initials, neeli ring, edit), naam + @handle + "Other" tag, "On <site> since Dec
  2025 | 2 profile views", "Edit Profile" button.
- **Consistency:** "3 platforms connected", "12 Months" dropdown; filter pills All / apna site / do bahar ke coding sites;
  GitHub jaisa heatmap (Mar–Dec), neeche 4 ginti: Contributions · 12 mos, Active days, Best streak, Contests; "Less ▢▢▢ More".
- **Badges:** "★ 0 Badges earned", 4 khaane (Streak / Problem solving / Subject / POTD) har ek me dhoosar shield.
- **Featured Projects:** dashed khaali card, "+ Add projects".
- Dayen: Recap card, DSA progress donut (Basic/Core/Pro), Topic-wise problems solved (Arrays, Binary Search, … × 0, "View
  all"), Skills, Work Experience, Education (sab dashed khaali "+"), **Coding Profiles** (bahar ke sites, har ek "Synced" hara),
  Social Links, Other Links.
- **Seekh:** profile = portfolio: heatmap me bahar ke platform bhi jod kar ek jagah consistency, topic-wise ginti, projects,
  experience. Hamare "public profile + resume" vichaar ke liye (aur Hire v2 me candidate profile se juda).

## 17. Plan / pricing page (screens 32–35)

- "Your active plan": plan naam + "Lifetime" tag, Paid ₹, Purchased tareekh, "Upgrade credit" (peela), chhoti line "aapne
  diya vs aaj ki keemat, jo zyada wo lete hain".
- "Upgrade your plan" (dayen "Lifetime plans only. Your credit is ₹…"): bada plan card (keemat, kata hua MRP, "40% off" tag,
  credit ghata kar "You pay today", button) + "How your credit works" card (3 kadam + "You paid" / "Today's price" box).
- "Discover what more you get" (collapsible), **"Compare all plans"** table: 3 plan column, groups: SUBJECTS (DSA, DBMS+SQL,
  OS, CN, Aptitude, OOPs, LLD), PRACTICE (premium problems, company questions 30/60/90 din, planner), COMING SOON (har ek ke
  saath quarter), credits aur updates. Tick / cross.
- **"Free vs Plus" tabbed table:** bayen category tabs (Video Solutions, Personalised plan, Learn with clarity, Learning
  Experience, Practise; har ek ke neeche "x features"), beech me rows (feature naam), Free aur Plus column (Plus column ubhra
  hua peele label ke saath), neeche "Start for free" aur "Get Plus". Bayen neeche bada "4,000+ video solutions".
- "Request a callback" form: naam, +91 phone, "I am confused about…" textarea, button.
- Footer: 4 column links (Learn, Practice, Features, Company & Support), app store "coming soon" badges, social icons,
  policies (Privacy, Terms, Cancellation & Refund), neeche bada halka brand wordmark.
- **Seekh:** upgrade par purani payment ka credit saaf hisaab se; features ko category tabs me tod kar Free vs Paid. Hamara
  faisla 4 (launch free, paid features "Coming soon") isse takrata nahi; aage pricing page ke liye namoona.

## 18. Set 2b ke sujhaav (owner ki haan ke baad hi)

7. Planly jaisa plan wizard: 5 step, har step draft save, pills me sawaal, subject × level, ghanton ka andaaza, "jo aata hai
   hatao", AI chat se plan badlo.
8. Achievements page: leaderboard me apni jagah + dakhile ki shart, badges ki shreniyaan, streak milestones.
9. My Space: notes, lists (smart list), saved code ke folders; sab khaali pages par ek seedha agla kadam.
10. Bug report + "outage status" card (bharosa).
11. Public profile: heatmap (bahar ke coding sites ke saath), topic-wise ginti, projects; Hire v2 ke candidate profile se jodo.
12. Pricing page (jab paid aaye): credit ka saaf hisaab, Free vs Paid category tabs.

# Set 2c (owner ke agle 11 screenshots, 15 Dec 2026, screens 41–51)

Niyam upar wala hi. User ka email, login ke IP, jagah aur coordinates, referral link, Hall of Fame ke chehre aur naam yahan
nahi likhe.

## 19. Bahar ka landing page (screen 41, poora lamba page)

Upar se neeche:
1. Top nav (logo, Dashboard, Sheets/Courses, Upgrade/Extend, Hall of Fame, avatar).
2. **Hero:** chhota label (one-stop learning platform), bada headline "interview paas hai?", ek line ("apna personal plan
   lo"), do button (primary "start learning", secondary "explore plus"). Neeche 4 jhuke hue (tilted) product cards ki
   jhalak: aapka goal, customise plan, progress, weekly sprints (product ka hi UI, chhota karke).
3. **Social proof patti:** haath se likhe jaisa "X learners signed up" + "pichhle Y saal me", dayen YouTube / X / LinkedIn
   followers ki ginti.
4. **"Learn from sheets used by 1.9M+ learners":** filter tabs (sab, beginner, interview, ...), sheets ki list (icon, naam,
   "Learn" button) do column me.
5. **"The best way to learn":** asli problem workspace ka screenshot jaisa demo (problem + editor + test cases).
6. **"Practice what they actually ask":** company tabs (Amazon, Google, ...), 30/60/90 din chips, us company ke sawaalon ki
   list ka demo.
7. **"Free to learn. Plus to be ready":** wahi Free vs Plus category table (set 2b §17).
8. **Testimonials:** quote cards ki row (avatar, naam, company, ek line + "read more"), phir video stories ke lambe (portrait)
   cards (chehra, bada title, company).
9. **"A little note before you begin":** founder ka chhota khat (paragraph, ek italic sawaal) + dayen polaroid jaisi photo +
   social icons.
10. **FAQs:** bayen category list, dayen sawaal accordion; upar phone/email.
11. **Ant ka CTA:** "Head over to Prep Hub" + do button.
12. Footer (set 2b §17 wala) + bahut bada halka wordmark.
- **Seekh:** landing par product ka asli UI hi demo hai (screenshot nahi, chalta hua jaisa); "kya poochha jaata hai" company
  ke hisaab se; founder ka imaandar note bharosa banata hai.

## 20. Prephub → Core CS tab (screen 42)

- Headline: "doosre 40–50 topic chhoote hain, hum 150–300 gehre jaate", neeche "sirf interview nahi, asli engineer".
- Timeline steps: "Start with DBMS" (card: 23 modules · 147 topics · 18 quizzes · 60 hrs, "Explore →"); "Learn SQL, then
  practise it" (SQL course 21 modules · 65.7 hrs; SQL 75 sheet 75 questions · 13 hrs); "Then the systems side" (OS 14 modules
  · 28.1 hrs; CN 14 modules · 24.9 hrs); neeche "Practise more on our own platform" + search topics.
- **Seekh:** har course card par modules · topics · quizzes · ghante ek line me; kram ka naam hi seekhne ka kram batata hai.

## 21. "Choose your learning experience" modal (screen 43)

- Upar chip (course naam), title, ek line. Do bade option cards, har ek me us mode ke layout ka chhota wireframe:
  1. **Sheet:** syllabus dekho aur chuno; ticks: search/filter, notes aur progress.
  2. **Zen mode** (+Plus tag, "Recommended" ribbon): ek focused workspace me approach se code tak; ticks: video + explanation +
     coding ek jagah, agla lesson/problem tayyar. Chuna hua: peela radio + border.
- Neeche "Remember my choice" checkbox, "Cancel", primary "Open in Zen mode"; chhoti line: "har sheet par lagega, Account
  Preferences se badlo".
- **Seekh:** ek hi content ke do roop (list vs focus), choice yaad rakhna aur settings se badalna.

## 22. Account pages (screens 44–48)

- **Account Overview:** "Current Plan" + "Active" tag; card me naam + email, plan naam (purana naam bracket me), "Valid
  until ⏳ Lifetime", "Upgrade Now ↗". **Purchase History** table: Purchase, Date, Type, Status (Active hara), Invoice
  (download). **Danger zone:** "Delete your account" card: laal button, "data hamesha ke liye mitega, wapas nahi".
- **AI Credits:** title + ek line, dayen balance box "0 /25,000". "Credit history" table (Date & time, Feature, Credits, jaise
  "Wallet +25,000"), "How AI credits works" link. "Top up": 3 chhote cards (credits ginti + ₹ keemat).
- **Preferences:** "Prephub Mode" dropdown (Ask Every Time / Sheet / Zen), toggles: Hide Question Difficulty Tags, Hide
  Company Tags. AI section (mascot + "AI features credits use karte"): toggle "Generate Notes for Every Submission",
  "AI tutor personalize karo (2 minute)" + "Personalize >". **Editor:** Default Language, Editor Theme, Tab Size, Font
  Family (dropdowns).
- **Login History:** upar info patti ("subscription khatam hone ke 7 din baad history mitti hai"). Table: Device (+ "Current"
  tag), Login time (bada samay + chhoti tareekh), Sign-in method (OTP / Google), Location (pin + shahar), IP address,
  Coordinates, Reason (Current session / Signed out (new login) / No sign-out recorded). Ek hi device par ek login niti
  dikhti hai.
- **Connected apps:** info patti ("apps username aur progress dekh sakte, password kabhi nahi"), khaali haalat.
- **Seekh:** user ko apna data, purchase, AI kharcha aur logins saaf dikhna; danger zone alag; editor ki pasand settings me.
  Hamare DPDP/privacy wale kaam (data dekho, mitao) aur contest ke "ek device" niyam se mel khata.

## 23. Troubleshoot page (screen 49)

- Bada title "Troubleshoot an issue", ek line, bada search ("issue ya error message khojo").
- "Browse by Category": 6 tiles (icon + naam): Referrals, Roadmap, Upgrade, Notes, Multi-Device, TroubleShooting; chuna hua
  neeli border. Neeche us category ke sawaal accordion.
- Neeche "Still facing the issue?" card: "Report a bug ↗" link + "Chat with support" (WhatsApp) button.
- **Seekh:** madad ka pehla raasta khud-seva (search + category), phir bug report, phir insaan.

## 24. Referral / affiliate (screen 50)

- Title "Invite Friends. Get Rewarded" (aakhri hissa neela), ek line. "15% Cash Reward" card (peela heading). Note card:
  GST hata kar 15% ka udaharan hisaab ke saath.
- "Your earnings": Total Amount Earned, Pending Amount; "payout ke liye bank details jodo" + "Add bank details". Note: payout
  dost ki kharid ke 15 din baad.
- "Earning History" khaali haalat (wallet illustration, "No earnings yet").
- Dayen: "Your referral link" (copy button), "Our affiliates earned ₹X Lakhs in total", "How affiliate works" 3 step
  (link share → dost plan le → cash payout).
- **Seekh:** reward ka hisaab udaharan ke saath, payout ki shart saaf. Hamare liye abhi nahi (launch free, faisla 4).

## 25. Hall of Fame (screen 51)

- Hero card: "Hall of Fame me aao", "apni achievement share karo aur goodies lo", "Submit your achievement" button; dayen
  company logos ki patti ("+71 more").
- "Company" filter dropdown. 4 column grid: har card ek bada portrait photo, neeche company naam/logo + "↗" (kahani ka link).
- **Seekh:** placement ki asli kahaniyan company ke filter ke saath; submit ka form. Hamare liye: placements / TPO ke saath
  (consent zaroori, chehre bina ijazat nahi).

## 26. Set 2c ke sujhaav (owner ki haan ke baad hi)

13. Landing page par product ka asli UI demo, company ke hisaab se "kya poochha" section, founder note.
14. Course cards par modules · topics · quizzes · ghante.
15. "List ya Focus mode" ka chunav, yaad rakho + settings se badlo.
16. Account: purchases, AI kharcha, login history (contest ke device niyam ke saath), connected apps, danger zone.
17. Help center: search + categories → bug report → insaan.
18. Hall of Fame / placement stories (consent ke saath), TPO kaam se jodo.

# Set 2d (owner ki screen recording, 15 Dec 2026, 76 second)

Recording me awaaz nahi. Shuru me Blogs page, phir Planly ka landing (bina login), jisme **7 step ka apne aap chalne wala
demo** hai. Har step par dayen panel me pehle ek italic tagline aati hai (fade), phir us step ka chhota animated UI; bayen
stepper me active step safed ho jaata aur neeli dot line par neeche sarakti hai. Ye kram chakkar me dobara shuru hota hai.

## 27. Blogs page aur bina-login shell (recording ka shuru)

- Blogs: upar search ("tags, categories..."), "Share +", filter chips (All, Interview), "Featured blogs" aur "Latest blogs"
  list (tag chips, title, 2 line ka saar, views · padhne ke minute), dayen ek promo banner.
- Bina login sidebar: neeche "Contact support", "See plans and pricing", "Log in / Sign up"; top bar dayen search, aag, "+ Plus"
  button. Sidebar me "My Space" ke andar items band (dhoosar) dikhte.

## 28. Planly demo ke 7 step, frame dar frame

1. **About you** (tagline: "batao aap kaun ho, plan aapke aas-paas banega"): wahi 4 sawaal pills me; cursor khud ek-ek jawab
   chunta dikhta (Software Engineer → 0–2 saal → FAANG/product → India), mascot kone me.
2. **Understanding your goals** (tagline: "aapke jawab saaf disha bante"): card "Creating your *personalized* roadmap",
   "Getting ready...", mascot laptop par; 5 kadam ki checklist jo ek-ek karke neele tick hoti: Understanding your goals →
   Estimating preparation time → Arranging the topics (chal raha, highlighted row) → Organising into sprints → Crafting your
   plan. Phir **"Your personalised roadmap is ready"** card: plan ka naam (SDE Interview Preparation), chaar khaane (Start
   date, End date, Total sprints, Duration 90 days), "Go to Dashboard >".
3. **Personalised weekly sprints** (tagline: "bada lakshya halka lagta, ek sprint ek baar"): 5 sprint rows: "Sprint N" pill +
   topic (Arrays/Strings/Hashing; Sorting & Binary Search; Linked Lists, Stacks & Queues; Trees & BST; Graphs & DP), status
   tag (Completed / In progress / Upcoming), "Est. 12h–18h", chevron.
4. **Solve & Practice**: Sprint 1 khulta: Day 1 (Est. 2h 15m, "Today" tag, neela →) ke andar 4 task (concept seekho, problem,
   problem, "edge cases dekho aur notes save karo"), har ek ke minute; Day 2–7 ki rows (Day 3 = "Day off"), neeche "Wrap up your
   sprint" + "Complete sprint" button, aur "Day 7 poora karo to personalised wrap-up banega".
5. **Track your time** (tagline: "kam andaaza, zyada imaandar padhai ka samay"): problem workspace ke upar patti: "Task 2 / 4"
   dropdown, "Day · 4h 20m", chalta timer (18:03 → 18:05), pause, star. Dropdown khulne par "Today's task": pehla kaata hua
   (22m), doosra "In progress" (18m), baaki do aage. Editor me 2 tabs, C++, Run, Submit.
6. **Progress tracker** (tagline: "chhoti jeet milkar asli pragati"): "Sprint 3 · Day 4" card, "1 / 4 topics", 4 task har ek ke
   minute, pehla hara tick; phir sab hare. Phir tagline "har task dikhne wali raftaar" aur **plan dashboard**: plan naam,
   "Started on · Currently on Sprint 3", "View your plan"; OVERALL PROGRESS gol ring 46% (Sprints 2/6, Topics 68/148, Time 41h
   35m / 90h); SPRINT PROGRESS (Day 1–3 tick, Day 4 aaj, 5–7 aage, sprint badalne ke teer); TODAY'S TASK list (Est. minute);
   TODAY'S PROGRESS (Tasks 0/4, Time spent, Scheduled 2h, Progress %); neeche "Est. completion" tareekh + "Continue where you
   left off >".
7. **Missed a Day/Task?** (tagline: "din chhoota? Planly sambhalne me madad karta"): card me do button: **"Adjust plan"** aur
   **"Take a break"** (cursor dono par jaata); neeche "Sprints completed 2 of 6" aur "Est. completion 30 Aug 2026".

- Puri demo ke neeche "Create my plan →" aur "3 minute se kam" hamesha dikhta.

## 29. Recording se seekh

- Feature ko **khud chalta hua demo** dikhata hai: user ko padhna nahi padta, har step 5–8 second me samajh aata.
- Plan = goals → sprints (hafte) → din → task (minute), aur har star par andaaza + status. Din chhoote to "plan badlo" ya
  "break lo", aur khatam hone ki tareekh khud aage-peeche.
- Practice ke andar hi plan ka timer aur "aaj ke task" ka dropdown, taaki plan aur padhai ek jagah rahein.

## 30. Set 2d ke sujhaav (owner ki haan ke baad hi)

19. Hamare Learn track/plan ke liye sprint → din → task dhaancha, har star par andaaza aur status; din chhootne par "plan
    adjust" ya "break".
20. Plan ka dashboard: overall ring, sprint ke din, aaj ke task, aaj ki pragati, khatam hone ki tareekh, "jahan chhoda".
21. Workspace me "Task x / y" + aaj ka timer.
22. Naye feature ki landing par apne aap chalne wala chhota demo (asli UI, nakli data).
