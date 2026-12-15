# TUF study, set 2 (owner ke 20 screenshots, 15 Dec 2026)

Owner ne takeUforward (TUF) ke 20 screenshots bheje: "inko yaad kar lo achhe se, aur images dunga, ek-ek detail tak". Ye file un
screens ka poora likha hua note hai, taaki agla session bina images ke bhi jaane ki unme kya tha. Pehla set
[DESIGN-STUDY.md](DESIGN-STUDY.md) me hai (20 Oct).

**Niyam (DESIGN-STUDY wala hi):** pattern aur feature seekhna theek; TUF ka logo, naam, mascot, copy, rang, content, problems ya
hubahu layout nahi. Content me TUF ka koi text ya test nahi (LEARN-HANDOFF §1, niyam 9). Screenshots repo me nahi rakhe (unme ek
asli user ka naam aur ek shikshak ka chehra hai). Hamara design ka sach [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md) hi rahega.

Aage ke images aayein to isi file me "Set 3" jaisa naya section jodo.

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
