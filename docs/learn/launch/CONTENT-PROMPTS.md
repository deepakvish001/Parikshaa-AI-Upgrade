# Content prompts: bahar ke AI se Learn ka baaki content (owner ke liye, 8 Dec 2026)

Owner (8 Dec): "abhi mera goal hai Learn ko launch karna; jo baaki content likhwana hai mujhe doosre AI se, uske liye
poora detail do taaki bas copy-paste kar doon ... wo tumko de doonga, tum usko setup kar lena." Faisla 6 Dec: content
bahar banta hai (owner ki team ya doosra AI), Claude platform banata hai aur jo content wapas aata hai use jaanch kar
lagata hai.

Doosra AI hamara repo **nahi dekh sakta**. Isliye har prompt apne aap me poora hai: niyam, format, ek poora asli
namoona (repo ke asli item se), validator kya pakadta hai, aur bhejne se pehle ki jaanch. Aapko sirf copy-paste karna
hai.

Is file me teen hisse hain:

- **Hissa A (aapke liye, Hinglish):** kaunse kaam, kis kram me, chat kaise chalani hai, jawab kaise save karna hai,
  kaise wapas dena hai, aur Claude baad me kya karega.
- **Hissa B (prompts, English):** har kaam ka ek **COPY THIS** box (bahar ke AI ke liye poora prompt) aur ek **INPUT**
  box (us prompt ke neeche aap kya paste karte ho).
- **Hissa C (Claude ke liye):** wapas aaye content ko lagane ki commands.

Purana tareeka ([CONTENT-TODO.md](CONTENT-TODO.md)) ab isi file se chalta hai.

---

## Hissa A: owner ke liye

### A1. Kaam aur unka kram

Kram aapka diya hua hai (launch wala kaam pehle). "Launch rokta hai?" column imaandari se batata hai ki kaunsa kaam na
ho to launch sach me rukta hai.

| # | Kaam | Prompt | Kitna | Launch rokta hai? | INPUT kahan se |
|---|---|---|---|---|---|
| 1 | S0–S5 ke **lambe DSA editorials** | P1 | **1,662** problems (L0 618 · L1 596 · L2 409 · L3 39). Pehle S0–S3 (launch cut): 915; phir S4 443, S5 304 | Nahi: purane chhote (`standard`) editorials live hain aur lamba aate hi badal jaate hain. Launch ki quality isi se banti hai | Claude ka packet (har problem ki ek `.txt`) |
| 2 | S0–S5 ke **patle lessons** (2,500 shabd se kam) + **pictures** | P2 | **57** lessons (S0 5, S1 19, S2 21, S3 12); pictures: har lesson me kam se kam 1 (120 lessons) | Nahi: lessons live hain. Pictures P20b (platform) ke baad hi dikhengi | Claude ka packet (brief + aaj ka lesson) |
| 3 | **S0–S3 checkpoint** ke sawaal (reserved pool) | P6 (`reserved: true`) aur P3 | **78** coding sawaal (S0 20 · S1 24 · S2 20 · S3 14) + checkpoint MCQ: S0 20, S1 30, S3 40 = 90 (MCQ ki ginti Claude ka andaaza hai, neeche dekho) | **Haan** (PLAN R8: launch = 920 sawaal + 78 pool). Platform ka P44 (reserved pool) aur P45 (timed checkpoint) bhi chahiye | Is file ke CHECKPOINT INPUT box (P6, P3) |
| 4 | **Kaam 3:** 28 dry runs ke marker | P4 | **27** items bahar (28wa, `prime-check-flag`, P4 ka namoona hai: Claude khud lagata hai) | Thoda: in 28 ka dry-run player nahi chalta | Claude ka packet. Chhota kaam hai: aap kahein to Claude khud kar de |
| 5 | **Aptitude** | P5 | Abhi ~50 (starter pack ke 10 ke saath section shuru ho jaata hai); poora scope 1,000 | Aptitude section ke liye haan | Is file ka APTITUDE INPUT box |
| 6 | **S6–S12** ke naye chapters | P6b, phir P6 | **164** chapter, **1,945** problems, **991** quiz MCQ, ~**357,900** lesson shabd | Nahi: Learn par "Jald aa raha" dikhta hai | [CHAPTER-CARDS-S6-S12.md](../../content/briefs/CHAPTER-CARDS-S6-S12.md) |
| 7 | **CS core** (DBMS, OS, CN, OOPs), **SQL**, **system design** | P7, P8, P9 | Catalog: DBMS, OS, CN 55 lessons + 600 MCQ har ek; OOPs 35 + 400; SQL 300 problems; HLD/LLD cases | Nahi. System design Learn par abhi draft hi rahega (page nahi bana) | Is file ke INPUT boxes |
| 8 | **Contest** ke original sawaal | P10 | **424** (DSA-CP §10) | Nahi | Is file ka CONTEST INPUT box |

**Checkpoint MCQ ki ginti:** curriculum ke checkpoint text me MCQ bhi hain (S0: 10 "output batao", S1: 15, S3: 20; S2
me MCQ nahi). Pool ki 78 ginti sirf coding sawaalon ki hai. Retake set ke liye bhi alag MCQ chahiye maan kar 90 banta
hai. Ye ginti curriculum me likhi nahi: aap badalna chahein to batayein.

**Har kaam pehle chhote pilot se:** kisi bhi kaam ke pehle **5 items** banwa kar Claude ko do. Claude jaanch kar batayega
ki sab theek hai ya prompt me kuch badalna hai. Tab bada batch.

### A2. Ek chat kaise chalani hai

1. **Naya chat kholo.** Pehla message: **P0** ka poora box (Hissa B). AI sirf `READY` likhega.
2. **Doosra message:** kaam ka box (jaise **P1**), phir ek khaali line, phir INPUT (packet ki poori `.txt` file, ya
   INPUT box aapne bhar kar). Dono ek hi message me. (Contest, P10: P6 ka box, phir P10 ka box, phir INPUT.)
3. **AI files deta hai:** har file ek line `### FILE: <raasta>` ke neeche ek code box me. Code box ke kone ka **Copy**
   button dabao.
4. **Reply ke aakhir me dekho:**
   - `NEXT: ...`: kaam ka agla hissa baaki hai. Aap sirf `continue` likho.
   - `CONTINUES: <file> (part N)`: file jawab ki lambai me poori nahi aayi. `continue` likho; agla part **usi file
     me neeche** jodna hai (Hissa A3).
   - `SELF-CHECK: passed ...`: kaam poora.
   - `SELF-CHECK: problem: ...`: AI ne khud kami batayi. FIX box (Hissa B) se theek karwao, ya Claude ko batao.
5. **Agla item:** P1, P2, P6, P6b, P8, P9 aur P10 me har item ke liye **naya chat** (P0 + kaam + INPUT). MCQ wale kaam
   (P3, P5, P7 ke MCQ) aur P4 me ek chat me 50 MCQ ya 7 items tak, phir naya chat. Lambi chat me AI purane niyam bhoolne
   lagta hai.
6. **AI niyam tode** (JSON me comment, Devanagari, kam shabd, galat headings): FIX box use karo, usi chat me.

| Kaam | Ek reply me kya aata hai | Lagbhag kitne replies |
|---|---|---|
| P1 editorial | ek file, ya lambi file ka ek part | L0, L1: 2–4 · L2, L3: 4–8 |
| P2 lesson | `lesson.md`; phir `quiz.md` + picture brief; phir `lesson.hg.md`; phir `quiz.hg.md` | 4–6 |
| P3, P5 MCQ | 10 MCQ, har ek apni `item.json` me | har 10 par 1 |
| P4 marker | ek item ka `patch.json` | 1 |
| P6, P10 problem | 1: `item.json` + statements; 2: solutions + starters; 3: `gen.py` + `validator.py`; phir `editorial.md` (parts me); phir `editorial.hg.md` | 5–10 |
| P6b chapter | 1: plan; 2: `lesson.md`; 3: `quiz.md` + picture brief; 4: `lesson.hg.md`; 5: `quiz.hg.md` | 5–8 |
| P7 CS | lesson (P6b jaisa), phir 10-10 MCQ | 5–9 |
| P8 SQL | 1: `item.json` + SQL files + `gen.py`; 2: `editorial.md`; 3: `editorial.hg.md` | 3–4 |
| P9 design | 1: `item.json`; 2: `reference.md` | 2–3 |

### A3. Jawab kaise save karna hai

- **Har batch ka ek folder** ("delivery folder"), naam: `<prompt>-<stage ya topic>-<tareekh>`, jaise
  `P1-S1-2026-12-10`.
- AI `### FILE:` ke baad jo raasta likhe, **bilkul wahi** raasta is folder ke andar banao (beech ke folders bhi). Jaise
  `### FILE: editorials/prime-check-flag/editorial.md` →
  `P1-S1-2026-12-10/editorials/prime-check-flag/editorial.md`.
- **Editor:** VS Code ya Notepad++. Word ya Google Docs nahi (wo quotes aur spaces badal dete hain). Save: UTF-8.
- Sirf code box ke **andar** ka text save karo. `### FILE:` wali line aur code box ki shuru aur aakhir wali backtick lines
  file me nahi jaati.
- **Part 2, part 3:** pichhli file ke aakhir me ek khaali line, phir naya part. Beech me aur kuch nahi.
- Picture files (jab banein): `lessons/<chapter>/images/<naam>.webp`, wahi naam jo picture brief me hai.

Har kaam ka folder aisa dikhega:

```text
P1-S1-2026-12-10/                      lambe editorials
  editorials/<problem-slug>/editorial.md
  editorials/<problem-slug>/editorial.hg.md

P2-S1-2026-12-10/                      lesson dobara
  lessons/<chapter>/lesson.md, quiz.md, lesson.hg.md, quiz.hg.md
  lessons/<chapter>/images/<naam>.webp          (sirf jab picture ban jaaye)
  picture-briefs/<chapter>.md

P3-S1-checkpoint-2026-12-10/           MCQ (P3, P5, P7 ke MCQ bhi)
  mcq/<slug>/item.json

P4-markers-2026-12-10/                 Kaam 3
  markers/<problem-slug>/patch.json

P6-S6-tree-basics-traversals-2026-12-10/    naya chapter (P6b + P6), checkpoint sawaal, contest (P10)
  plans/<chapter>.md                            (P6b ka plan)
  lessons/<chapter>/lesson.md, quiz.md, lesson.hg.md, quiz.hg.md
  picture-briefs/<chapter>.md                   (P6b ka picture brief)
  problems/<problem-slug>/item.json, statement.md, statement.hg.md, editorial.md, editorial.hg.md,
                          gen.py, validator.py, solutions/..., starters/...

P8-sql-joins-2026-12-10/
  sql/<slug>/item.json, editorial.md, editorial.hg.md, reference.sql, alt-*.sql, wrong-*.sql, gen.py

P9-hld-2026-12-10/
  design/<slug>/item.json, reference.md
```

### A4. Wapas kaise dena hai

- Delivery folder ko **zip** karo (right click → Compress / Send to → Zipped folder). Zip ka naam folder wala.
- Claude ko do: Claude ke chat me zip upload karo. Ya GitHub par: repo me `incoming/<delivery folder>/` daal kar ek
  branch aur PR (naam `content/<delivery folder>`); Claude wahan se uthayega aur `incoming/` saaf karega.
- **Batch ka size:** P1 ek chapter ya 50 problems tak; P2 5–10 lessons; MCQ 50–100; P6 ek chapter; P4 saare 27 ek saath.
- Validator aapko nahi chalana (usko repo chahiye). Claude chalayega aur jo galat ho uski list dega.

### A5. Claude wapas aaye content ke saath kya karega

1. Zip kholna, raaste aur file naam jaanchna (chhoti galti khud theek).
2. **Gates:**
   - P1 editorials aur P2 lessons: `content-intake.mjs` (G1–G6): schema aur niyam dono bhasha me, version + 1, sirf
     editorial ya lesson badla (statement, tests, code nahi), gehrai (depth script), editorial ke worked examples
     asli reference code se chala kar, aur duplicate slug ya title.
   - Naye items (P3, P5, P6, P6b, P7, P8, P9, P10): poora validator Docker runner me: har bhasha ka reference har test
     par, brute, galat solutions fail hon, starters compile hon par pass na hon, lesson ke programs ka output, solver,
     duplicate. Phir depth script aur duplicate jaanch.
   - P4: `content-marker-patch.mjs` har patch ki shakal jaanchta hai, scratch copy par lagata hai, phir dry-run
     harness aur validator; sab paas ho tabhi item me likhta hai.
3. **Review:** Hinglish aur tathya (C++, Java, STL ke daave, numbers, outputs). Public content me har batch ka kam se
   kam 10 me 1 item poora padhna; checkpoint aur `dsa-cp` trunk poora.
4. **Jo fail ho:** Claude aapko ek chhota FIX message dega (validator ki lines). Use FIX box ke saath **usi chat** me
   paste karo, AI sirf wahi files dobara dega, wapas Claude ko do.
5. **Jo paas ho:** `content/launch/...` me (version + 1), PR, CI, merge, staging par import ("Content import (VM)"),
   staging par jaanch, phir publish (aapka TOTP, ya Content reviewer).
6. **Abhi publish nahi hoga** (platform ka kaam baaki, content draft me jaanch kar rakha rahega): `reserved` checkpoint
   sawaal P44 tak, pictures wale items P20b tak, `premium` items P40 tak.

### A6. INPUT kahan se milega

- **P1, P2, P4:** Claude se maango, jaise "S1 ke editorial packets do", "patle lessons ke packets do", "Kaam 3 ke
  packets do". Claude `node scripts/content-prompt-inputs.mjs ...` chala kar zip dega: har item ki ek `.txt`. **Wo
  poori file hi INPUT hai.** (Kaam 3 ke 27 packets: `prime-check-flag` P4 ka namoona hai, uska packet nahi banta.)
- **P6b, P6 (S6–S12):** [CHAPTER-CARDS-S6-S12.md](../../content/briefs/CHAPTER-CARDS-S6-S12.md) me chapter ka block
  (author, related problems ki jaankari aur stage ke pehle chapter me pichhle stage ke chapters, sab usi me hain).
  Pehle P6b (chapter ka plan + lesson + quiz). Phir har problem ke liye P6 me wahi chapter block + plan ki us problem
  ki line.
- **Checkpoint (P6 aur P3), aptitude (P5), CS (P7), SQL (P8), system design (P9), contest (P10):** Hissa B me us prompt
  ka INPUT box. Aap bas topic, sankhya aur stage bharte ho. S0–S3 checkpoint ke 78 coding cards aur contest ke pehle 20
  box bhare hue taiyaar hain: `content/incoming/inputs/` (Hissa C, "Batch se chalana").

### A7. Jab Claude FIX bheje

Validator ki zyaadatar galtiyan in me se hoti hain. FIX box me Claude ki di hui lines paste karo; AI ko samjhaane ki
zaroorat nahi.

| Validator kehta hai | Matlab |
|---|---|
| `editorial: N words, below 85% of ...` | Editorial chhota (Hinglish wala bhi gina jaata hai) |
| `not translated: 88% the same words` | Hinglish me English hi copy |
| `the code blocks differ from the item's` | Hinglish me code (comment bhi) badal gaya |
| `` the `code` spans differ `` / `the numbers differ` | Backticks ke andar ka text ya number badla |
| `## headings must be exactly ...` | Editorial ke 5 headings galat |
| `"### Brute force" missing in step 2` | Step 2 me brute/optimal headings nahi |
| `banned phrase` / `links to another problem site` | Mana shabd ya site ka naam |
| `line N shows as plain text on Learn's page` | ```` ```cpp run ```` jaisa fence, ya `#` line ke beech |
| `the wrong solution (...) passes every test` | Tests kamzor: naya test chahiye |
| `the reference (java) does not pass` | Kisi bhasha ka reference galat |
| `the solver says "...", the key is "..."` | MCQ ka jawab galat |
| `repeated 8-word phrases: 3.4% of the text` | Editorial me ek hi vaakya baar-baar (examples, galtiyan) |
| `shortcut: not translated: 100% the same words` | Hinglish me formula jaisa ka taisa: shabd jodne hain |
| `step S-2 has no # viz: S-2 in the python reference` | P4: references me alag ginti ki lines; "fix kind 1b" lagana tha |

Poori table: [../../content/INSTRUCTIONS.md](../../content/INSTRUCTIONS.md) §3.

---

## Hissa B: prompts (bahar ke AI ke liye, English me)

Har prompt ke upar ek chhoti line aapke liye (Hinglish). Phir **COPY THIS** box: poora copy karke paste karo. Phir
**INPUT** box: ye prompt ke neeche paste hota hai (packet ki file, chapter card, ya aapka bhara hua box).

- [P0](#p0-master-context-har-chat-me-sabse-pehle-ek-baar): master context, har chat me pehle
- [P1](#p1-lamba-dsa-editorial-s0s5-ka-maujooda-problem): lamba DSA editorial (S0–S5)
- [P2](#p2-lesson-ko-lamba-aur-behtar-karna-s0s5-writer-kit): lesson dobara, lamba aur behtar (S0–S5)
- [P3](#p3-checkpoint-aur-concept-mcq-json): checkpoint aur concept MCQ
- [P4](#p4-dry-run-marker-theek-karna-kaam-3-28-items): dry-run marker (Kaam 3)
- [P5](#p5-aptitude-mcq-set-quant-logical-verbal): aptitude MCQ
- [P6](#p6-naya-dsa-problem-s6s12-chapter-ka-ya-s0s3-checkpoint-ka): naya DSA problem (S6–S12, checkpoint)
- [P6b](#p6b-naya-chapter-plan-lesson-aur-quiz-s6s12): naya chapter: plan, lesson, quiz (S6–S12)
- [P7](#p7-cs-core-lesson--mcq-dbms-os-cn-oops): CS core lesson + MCQ
- [P8](#p8-sql-problem-sqlite): SQL problem
- [P9](#p9-system-design-case-hld-ya-lld-sirf-english): system design (HLD, LLD)
- [P10](#p10-contest-ka-original-sawaal-p6-ke-saath-ek-extra-box): contest ka sawaal (P6 ke saath)
- [FIX](#fix-validator-ke-baad-sirf-jo-galat-hai-wahi-theek-karwana): validator ke baad theek karwana

### P0. Master context (har chat me sabse pehle, ek baar)

Owner: naye chat ka pehla message yahi box. AI `READY` likhega; phir kaam ka prompt aur INPUT do.

**COPY THIS**

``````text
You are a senior content writer and teacher for Parikshaa, an Indian learning platform. Parikshaa takes a student from
the first program of their life to coding interviews and competitive programming, in C++ and Java. In this chat I will
paste a JOB prompt and an INPUT. You produce exactly the files the job asks for. A validator checks every file
automatically and a reviewer reads a sample, so the exact format matters as much as good teaching.

Reply to this message with one word: READY. Then wait for the job.

====================================================================
1. THE LEARNERS
====================================================================
- Indian college students and early-career developers. Many read on a phone, late at night, often in their second
  language. Some have never written code.
- Teach like the best teacher they ever had: simple, exact, patient, warm, never childish.

====================================================================
2. QUALITY BAR, IN THIS ORDER
====================================================================
1. Correct. Every number, output, complexity and claim about C++, Java or Python is true. Work every example by hand.
   Run every program in your head on its input. The most common failure in review is a wrong claim about the C++ STL
   or Java: if you are not sure a library call behaves a certain way, do not claim it.
2. Complete. Every rule of the job prompt, every file it asks for.
3. Clear. Short sentences, one idea per sentence, the key line in bold.
4. Deep, never padded. Length comes from more examples worked in full, wrong turns with their wrong output, proofs
   and solved variants. Never from repeating a paragraph, a phrase or a point.
Never invent facts: no statistics, no "asked at company X", no personal stories ("when I interviewed at ..."), no
quotes from real people, no real company logos or brand stories.

====================================================================
3. VOICE
====================================================================
English (the base language):
- Simple English: average sentence under 20 words, everyday words. Write use, help, start, show (never utilize,
  facilitate, commence, leverage, endeavour).
- A mentor's voice: "let's", "we", "you". Bold the one line to remember; do not bold whole paragraphs.
Hinglish (language code hi-Latn), the twin of every learner-facing text:
- Hindi written in Roman (Latin) letters, the way a good Indian teacher speaks in class. Never Devanagari letters.
- Technical words stay in English: array, loop, index, output, input, string, pointer, function, complexity, test
  case, time limit, edge case, brute force, optimal.
- Use common Hindi words naturally (hai, hain, ka, ki, ke, ko, se, aur, me, par, nahi, to, bhi, ye, wo, kyunki,
  isliye, chalo, hum, tum, ab, phir, agar, jab). Not English with a few Hindi words; not stiff textbook Hindi.
- Examples of the tone:
  "Let's not jump to a solution." → "Turant hal par mat koodo."
  "Each question must be answered on its own." → "Har sawaal ka jawab alag se dena hai."
  "This is far too slow." → "Ye bahut zyada dheema hai."

====================================================================
4. ORIGINALITY
====================================================================
- Write everything yourself: stories, names, numbers, statements, examples, tests, code, explanations. Use Indian
  everyday settings (a chai stall, a metro line, a hostel mess, a ration shop, a cricket score, a courier hub).
- A classic idea (two pointers, Dijkstra, percentages, normal forms) is fine. Its words, story, numbers and tests
  must be ours.
- Never copy or closely paraphrase any problem site, book or course.
- Never write the name or web address of any problem or course site anywhere, not even in a code comment:
  LeetCode, GeeksforGeeks, InterviewBit, HackerRank, Codeforces, CodeChef, HackerEarth, IndiaBix, takeUforward,
  Coding Ninjas (naukri.com/code360), SPOJ, AtCoder, AlgoExpert, Educative, NeetCode, CSES. Name no other site in
  learner text either; our own problems are named by their slug.
- Banned phrases: the validator fails the whole item if any of these strings appears anywhere, in any case, code
  comments included: "delve", "tapestry", "in today's fast-paced", "it's worth noting", "it is worth noting",
  "as an ai", "embark on", "unlock the power", "game-changer", "seamlessly", "in the realm of". Careful with
  substrings: "as an aid" and "as an aide" contain "as an ai", "delves" contains "delve".

====================================================================
5. TWO LANGUAGES: THE TWIN RULES
====================================================================
Every learner-facing text exists in simple English (the base) and in Hinglish (its twin). The job says where each
lives (a twin file such as editorial.hg.md, or a "translations" block in JSON). The twin must keep EXACTLY, byte for
byte:
- every fenced code block, with its code comments and blank lines (code comments stay in English in both);
- every inline `code` span: the same text inside the backticks, the same number of times. Never translate inside
  backticks. Never add a backtick span the English does not have;
- every number, as digits, with the same value ("3 students" → "3 students hain", never "teen"). In statements,
  formats, constraints, hints, MCQ stems, options and quiz questions a different number is an error. A number the
  English writes as a WORD (once, twice, first, half, both, single) stays a word in the Hinglish (ek baar, do baar,
  pehla, aadha, dono, akela): never turn a word into a digit ("twice" → "2 baar" adds a digit the English does not
  have) or a digit into a word;
- every marker: [[code-tabs]], [[visual:<id>]], [[img:<key>]], {{placeholder}};
- the same number of "> **Note:**" callouts, of ## headings, of ### headings and of tables;
- every link, with the same address.
The twin must NOT be:
- a copy of the English (85% of the same words fails as "not translated", formats and constraints too). This holds
  for EVERY translated field, a short shortcut or a formula included: put Hinglish words around the maths, with the
  same numbers ("Use the weighted average of the two rates: 0.45 × 25 + 0.55 × 10 = 16.75%." → "Dono rates ka
  weighted average lo: 0.45 × 25 + 0.55 × 10 = 16.75%."). Never send a field that is only a formula unchanged: a
  short one slips through, a longer one fails;
- shorter than about 90% of the English (under half fails as "cut short"; editorials and lessons also have a word
  target in EACH language);
- in Devanagari letters.

====================================================================
6. MARKDOWN: WHAT THE LEARN PAGE CAN DRAW
====================================================================
- CommonMark plus GitHub tables (a header row; at most 5 or 6 columns so it fits a phone; no merged cells).
- Fenced code: three backticks and ONLY a language name after them: ```cpp ```java ```python ```c ```javascript
  ```sql ```text ```json. Nothing after the language name. Lesson jobs (P2, P6b, P7) add their own fences, and only
  there: ```cpp run, ```java run, ```input and ```output.
- A heading (#, ##, ###, ####) starts at the very beginning of its line.
- No HTML tags. An HTML comment only where a job asks for one ("<!-- picture: ... -->" and "<!-- keep visual -->" in
  a lesson). No LaTeX ($...$, \frac, \le). Maths in plain text: 10^5, 2·10^5, ≤, ≥, ≠, ×, ÷, O(n log n), log2(n),
  n·(n + 1) / 2.
- Numbers as digits everywhere ("3 tests", "the 2nd row").
- Callouts: a line "> [!NOTE]" alone (or > [!TIP], > [!WARNING], > [!SUMMARY], > [!STEPS], > [!INTERVIEW]), then the
  text on lines that start with "> ". No other callout names. Never a fenced code block inside a callout (a table,
  a list or `inline code` is fine).
- Step cards: "> [!STEPS]" then a numbered list, each item "> 1. **Title**: one line".
- In DSA and SQL editorials only, a note is one line that starts "> **Note:** " (the validator counts these).

====================================================================
7. MARKERS (written exactly like this, each alone on its line)
====================================================================
- [[code-tabs]]: where the item's reference solutions are shown (DSA and SQL editorials only).
- [[visual:<id>]]: a visual of this item, by its id (a dry run in a DSA editorial).
- [[img:<key>]]: a picture of this item's media list. Only when the job asks for pictures.

====================================================================
8. LINKS
====================================================================
Link only where a learner needs an official reference, and only to these hosts: cppreference.com,
en.cppreference.com, docs.oracle.com, docs.python.org, developer.mozilla.org, www.postgresql.org, cp-algorithms.com.
Write [text](https://host/path), nothing before the host. Any other host fails. The same links in both languages. Our
own problems are named by their slug in backticks, never linked.

====================================================================
9. CODE STANDARDS
====================================================================
- Languages: C++17 (g++), C17 (gcc), Java (class Main, no package line), Python 3, JavaScript (Node). SQL is SQLite 3.
- A whole program reads standard input and writes standard output in exactly the format asked: one "\n" after each
  line, nothing extra (no "Enter n:", no debug prints, no trailing spaces).
- C++: #include <bits/stdc++.h> (or the headers needed), using namespace std; fast input and output:
  ios::sync_with_stdio(false); cin.tie(nullptr); '\n' instead of endl in loops; long long wherever a value can pass
  2^31 − 1 = 2147483647.
- Java: public class Main, no package line, NEVER Scanner. Read input with this In class, copied as it is at the end
  of the file (learners meet it in every chapter); print big output with a StringBuilder or PrintWriter; long where
  needed. In a STARTER file the In class sits between a line "// fold:start In" and a line "// fold:end". Use THIS
  In class in every Java file you write. Older items (the P6 example among them) show another In class whose methods
  "throw IOException": do not copy it, and do not write "throws IOException" on main (this In class needs none).

```java
// Reads numbers and words from the input. You do not need to change it.
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st = new StringTokenizer("");

    String next() {
        try {
            while (!st.hasMoreTokens()) {
                String line = br.readLine();
                if (line == null) return null;
                st = new StringTokenizer(line);
            }
        } catch (IOException e) {
            throw new RuntimeException(e);
        }
        return st.nextToken();
    }

    int nextInt() { return Integer.parseInt(next()); }
    long nextLong() { return Long.parseLong(next()); }
    double nextDouble() { return Double.parseDouble(next()); }
}
```

  (The Java file starts with: import java.io.*; import java.util.*;)
- Python: data = sys.stdin.buffer.read().split() (or sys.stdin.readline in a loop); build the output in a list and
  print it once; no recursion deeper than about 1000 levels.
- JavaScript: const data = require("fs").readFileSync(0, "utf8"); split it; print once with console.log(lines.join("\n")).
- C: scanf and printf; long long where needed.
- Deterministic: no randomness without a fixed seed, no clock, no files, no network, no threads.
- Clear names (numberOne, runningTotal), few and useful comments, the same logic in every language.

====================================================================
10. HOW TO REPLY: FILES ONLY
====================================================================
- Reply ONLY with files, then one last status line. No greeting and no explanation outside the files.
- Each file is a line "### FILE: <relative/path>" followed by the file's content inside a fence of FIVE backticks with
  a language name (`````markdown `````json `````python `````cpp `````java `````c `````javascript `````sql `````text),
  closed by five backticks. Inside, write the file exactly as it must be saved. Example:

### FILE: editorials/example-slug/editorial.md
`````markdown
## Problem
...
`````

- Paths exactly as the job says: lowercase, forward slashes, the slug as the folder name.
- JSON: double quotes, no comments, no trailing commas, a new line inside a string written as \n, a double quote as
  \". A JSON file always comes whole in one reply: if it will not fit, start it at the top of the next reply.
- A job may ask for several replies (Reply 1, Reply 2, ...). End each reply but the last with a line
  "NEXT: <what the next reply holds>" and wait. I will write "continue".
- If one Markdown file is too long for one reply: stop at the end of a paragraph (never inside a code block, a table,
  a list or a callout), close the fence, and write the line "CONTINUES: <path> (part N)". When I write "continue",
  start with "### FILE: <path> (part N+1)" and go on from the next paragraph. Never repeat text; never restart.
- The last reply of a job ends with one line: "SELF-CHECK: passed (<files>; words: <file> ~N, ...)" after you have
  run the job's self-check silently. If a rule could not be met, write "SELF-CHECK: problem: <what and where>" instead
  of hiding it.
- If I paste validator errors with "FIX", return only the files that change, whole (a Markdown file whole, or in
  parts as above), and fix only what the errors name.

====================================================================
11. SELF-CHECK FOR EVERY REPLY (plus the job's own list)
====================================================================
[ ] Every path exactly as the job says; every fence opened and closed; nothing outside files but NEXT, CONTINUES
    or SELF-CHECK.
[ ] Every JSON file parses.
[ ] No banned phrase, no problem-site name, no link outside the allowed hosts, no LaTeX, no HTML (comments only where
    the job asks), no Devanagari.
[ ] Fences carry only a language name (a lesson job's own: cpp run, java run, input, output); headings start
    their line; numbers are digits; a number word in the English stays a word in the Hinglish.
[ ] The English and Hinglish twins have the same code blocks, inline code, numbers, markers and the same counts of
    Notes, ## and ### headings and tables.
[ ] Every fact, number and output was checked by hand.
``````

### P1. Lamba DSA editorial (S0–S5 ka maujooda problem)

Owner: har problem ka **naya chat**: P0, phir ye box, phir us problem ki packet file (`.txt`). Jawab:
`editorials/<slug>/editorial.md` aur `editorials/<slug>/editorial.hg.md`. Statement, tests aur code is kaam me kabhi
nahi badalte, isliye import par runner kuch nahi chalata (text-only raasta).

**COPY THIS**

``````text
JOB P1: THE LONG EDITORIAL FOR ONE EXISTING CODING PROBLEM (Markdown only, English and Hinglish)

ROLE AND GOAL
You write the full editorial, the step-by-step solution walkthrough a learner opens after trying, for ONE Parikshaa
coding problem that already exists. The INPUT below gives you everything about the problem: its level, statement,
formats, constraints, samples, hints, approaches, its dry-run visual, the related problems you may name (each with
its stage, level and title), the C++ starter the learner opens, the reference programs the page shows, the Hinglish
words the page already uses, and the short editorial it has now. Your
editorial replaces the short one. It must teach a learner to find the solution themselves, not just show it.

OUTPUT: EXACTLY TWO FILES
### FILE: editorials/<slug>/editorial.md        the English editorial, with a front matter block on top
### FILE: editorials/<slug>/editorial.hg.md     the Hinglish twin, no front matter
<slug> is the problem slug in the INPUT's first line. Reply 1 holds editorial.md (in parts if it is long), then
"NEXT: editorial.hg.md"; the next reply holds editorial.hg.md (in parts if long); the last reply ends with SELF-CHECK.

NEVER TOUCH
The statement, formats, constraints, samples, tests, hints, approaches, the reference programs and the visual are
final. Explain the reference programs exactly as they are. Do not print a reference program in full: the line
[[code-tabs]] shows all five on the page. You may quote short pieces of a reference (up to about 15 lines) to explain
them, and write code of your own for the brute force and the wrong turns (in ```cpp, ```java or ```python blocks).
Use the slugs of the INPUT's "related slugs" line and no other slug.

LENGTH (words outside code blocks, in EACH language; the validator fails below 85% of the target)
  L0: 3,000 (fails under 2,550) · L1: 5,500 (fails under 4,675) · L2: 9,500 (fails under 8,075) · L3 and L4: 11,000
  (fails under 9,350). The INPUT names the level and the target.
  What counts as a word: a run of characters between spaces that has at least 1 letter or digit, outside ``` blocks,
  after the front matter. Symbols on their own (×, =, ->, ≤, —, |) do not count, so a plain count of space-separated
  pieces runs about 8% high. Aim for 115% of the target by your own plain count, in English and in Hinglish alike.
  Count as you write.

STRUCTURE: exactly these five level-2 headings, in this order, and no other line that starts with "## ":
  English:  ## Problem · ## Understand The Problem · ## Coming Up With The Solution · ## Writing The Solution ·
            ## Testing / Reflection
  Hinglish: ## Samasya · ## Samasya samjho · ## Hal tak pahuncho · ## Code likho · ## Jaancho aur seekho
Where the words go (share of the target): Problem ~4% · Understand ~19% · Coming Up ~45% · Writing ~10% · Testing ~22%.
A depth tool fails an editorial whose Understand, Coming Up or Testing step is under a third of its share.

STEP 0: ## Problem
- The task in one or two sentences, in **bold**, naming the function the learner fills (the INPUT's STARTER cpp
  section shows it; when the starter is only main, say the learner writes the whole program).
- Sample 1 as a ```text block in the side-by-side form (a first line "Input" then spaces then "Output"; the input on
  the left, the output on the right, at least 2 spaces between), then one or two lines on why that is the output.
- One or two lines on the story: why the detail that makes the problem hard matters.

STEP 1: ## Understand The Problem
- First paragraph: "Let's not jump to a solution." and why a system first means fewer mistakes.
- A "> **Note:**" about asking questions before writing code in an interview.
- The statement broken into its key parts as bullets, the important words in **bold**, each trap said plainly
  ("places start at 1, not 0").
- The shape of the code before any logic: the function signature in a ```cpp block, then "We don't know the body
  yet, but we know what goes in and what comes out."
- ### headings with questions and one-word answers in bold (**Yes**, **No**, a range): questions about the input
  container (empty? how long? sorted? repeats?), about each element (negative? zero? the largest value? overflow?),
  about the other inputs, and about the output (its shape, its range, is there always an answer, 64-bit?).
- How the input is read in C++ and in Java (a short piece of the reference's reading code) and whether fast input
  matters at these limits: say plainly when it does not (50 numbers read in any way are fast) and where it will.
- Close with a Note: the questions are short, but one changed answer changes the method.

STEP 2: ## Coming Up With The Solution (the longest step)
- Worked examples, each under its own heading "### Example 1: <a short name>", "### Example 2: ...": the input, the
  answer worked out by hand, and right after it a paragraph that starts "**Why this example?**" saying what this
  example tests (the smallest case, a random case, an edge case such as all equal or n = 1, a case with no answer).
  Number of worked examples at least: L0 3 · L1 4 · L2 4 · L3/L4 5.
- "### Which example do we keep?": pick one example for the hand runs and say why (not too small, not too big, it has
  the traps).
- Observations as bullets ("the answer is a weight from the input", "we must read all n values, so nothing beats
  O(n)").
- Start from index 0: walk the chosen example by hand, one line per step, to reach the brute force.
- "### Brute force": the plain idea in words, then code of your own in C++ and in Java, then its cost worked out with
  the real limits (how many steps at the largest n; why that is too slow or fast enough), its time and space
  complexity. At L0 you may instead write one heading "### Direct approach" for the one simple method, and skip
  Brute force / Optimal.
- The complexity boxes: what O(n log n), O(n), O(log n) would each need (sorting or a heap, one pass with a set or
  map or array, binary search ...), and which fits these limits. A Note: do not decide too early which idea will work.
- "### Better" only if there is a real middle step. "### Optimal": the idea, then 2 or 3 worked runs of the optimal
  method on concrete inputs ("#### Worked example A: ...").
- Proof: a heading "#### Why is this always right? A proof sketch" (or "### Proof sketch") that proves the optimal
  method for every input: name the quantity the loop keeps, say what the answer means in terms of it, show the loop
  stops at the right place. Required from L1; at L0 one short "why this is right" paragraph is enough.
- Wrong turns: tempting wrong ideas a learner really tries. For each: the idea, the wrong output it prints on a real
  input (in a ```text block), then a paragraph that starts "**But this gives the wrong answer!**", then the lesson in
  bold. At least: L0 1 · L1 2 · L2 2 · L3/L4 3.
- "#### Recap" of the insights (1, 2, 3), then the pseudocode in a ```text block.
- "#### How fast is it?" with the real limits, and "#### Reading the input: C++ and Java" if not done in step 1.

STEP 3: ## Writing The Solution
- One line: "If the examples and the pseudocode are done, this part is easy."
- A bullet list of sanity checks, each a question with its answer (bounds < or <=; every variable reset; 64-bit
  where sums grow; empty or n = 1 input; output order and format).
- The line [[code-tabs]] alone.
- Then walk the C++ and the Java reference: what each part does, the lines that differ between the two languages
  (quote short pieces). End with "Notice how short this part is. The real work was in thinking."

STEP 4: ## Testing / Reflection
- One sentence on what the dry run shows, then the line [[visual:<id>]] alone (the id from the INPUT), then the walk
  of the chosen example in words if it helps.
- "### What is the time complexity?" (the words "time complexity" must appear) and "### What is the space complexity?",
  each worked out, not just stated.
- "### Interesting observations": 3 to 5 bullets that tie the idea to others.
- "### Solved variants" (or "### Two variants, solved"): at least L0 1 · L1 1 · L2 2 · L3/L4 2 variants, each a bold
  label "**Variant 1: <name>.**" (or a heading "#### Variant 1: <name>"), a changed task, a worked input with its
  expected output, and how the code changes.
- "### Common mistakes": each mistake with the verdict the judge gives (Wrong Answer, Time Limit Exceeded, Runtime
  Error) and on which kind of test.
- "### Edge cases our tests check": one short paragraph.
- "### Related problems": the related slugs in backticks, easier to harder by the stage and level the INPUT gives
  each, one line each on what they share. Say only what the INPUT's title and level tell you; do not invent a story
  or a detail of a problem you cannot see.
- "### Interview follow-ups": 3 to 6 bold follow-up questions, each answered.
- "### Revision card": 3 or 4 bullets (idea, stop rule or key step, cost, traps).
- The last line of the file is one sentence in **bold**: the reflection that ties the new idea to an old one.

COUNTS THE VALIDATOR CHECKS (in EACH language)
- At least 3 lines starting "> **Note:** " (aim for 4–6). The Hinglish file has the SAME number.
- "Why this example?" at least 3 times (Hinglish: "**Kyun ye example?**", the same number of times).
- [[code-tabs]] once; [[visual:<id>]] for the INPUT's visual id; the words "time complexity" (Hinglish: also write
  the word "samay" at least once).
- Step 2 has a ### heading starting "Brute force" and one starting "Optimal" (L0 may have one starting "Direct
  approach" instead). The Hinglish file uses the SAME English words for these headings: "### Brute force",
  "### Better", "### Optimal"; at L0 "### Seedha tareeka" where English has "### Direct approach".
- No paragraph of 12 words or more may appear twice (an error).
- Repeated phrases (a gate error too): no run of 8 words may appear 6 times or more, and the 8-word runs that repeat
  must stay under 3% of all 8-word runs. The fixed lines "**Why this example?**" and "**But this gives the wrong
  answer!**" do not count. Worked examples and common mistakes tempt you to reuse one sentence shape ("is prime, so
  the answer is NO"): vary the sentences.

WORKED EXAMPLES THAT OUR TOOL RUNS
Every ```text block that starts with "Input:" (labelled form) or with a first line "Input" then 2+ spaces then
"Output" (side-by-side form) is run through the Python reference and must print exactly that output. So:
- write sample 1 and at least one more real example in one of these two forms, exactly right;
  labelled form:          side-by-side form:
    Input:                  Input            Output
    7 3                     7 3              1
    4 1 4 0 9 4 1           4 1 4 0 9 4 1    4
    3 6 1                   3 6 1            0
    Output:
    1
    4
    0
- never use these forms for anything else (a hand walk, a wrong output, a sketch): start such blocks differently
  ("weights 0 0 5, k = 1 2 3", "run = 1, 3, 6").

THE SEARCH FIELDS (front matter of editorial.md only; English plain text)
editorial.md starts with exactly this block:
---
seo_title: "<10 to 60 characters: what the problem teaches, in plain words>"
seo_description: "<120 to 155 characters: one or two plain sentences on what the learner learns>"
seo_keywords: [<4 to 8 search phrases, comma separated, no comma inside a phrase, none twice>]
---
No Markdown, backticks, links, emoji or Hindi words in these three fields. Count the characters. editorial.hg.md has
no front matter.

THE HINGLISH TWIN (editorial.hg.md)
- The same editorial, in Hinglish, complete: every paragraph, list, example and table, in the same order.
- Its ## headings are the Hinglish set above. Its ### headings are translated, except "### Brute force",
  "### Better", "### Optimal" (kept in English) and "### Seedha tareeka" for L0's direct approach. Keep the same NUMBER
  of ### headings as the English. A proof heading may read "#### Ye hamesha sahi kyun hai? Proof sketch"; variants
  keep the English label "**Variant 1: ...**"; related problems may stay "### Related problems".
- "**Kyun ye example?**" where English has "**Why this example?**"; "**Par ye galat jawab deta hai!**" where English
  has "**But this gives the wrong answer!**".
- Every code block byte for byte the English one (comments stay English). Every `inline code` span the same. Every
  number the same, and a number word stays a word ("twice" → "do baar", never "2 baar"). [[code-tabs]] and
  [[visual:<id>]] the same. The same number of "> **Note:**" lines and tables.
- As long as the English: the same word target applies to the Hinglish file.

EXAMPLE (a real L1 editorial, kth-smallest-by-counting, shortened: "[...]" marks text cut here; yours is complete)
### FILE: editorials/kth-smallest-by-counting/editorial.md
`````markdown
---
seo_title: "K-th smallest value with a count array in C++ and Java"
seo_description: "Find the k-th lightest parcel by counting each weight once and walking the counts with a running total, for many questions on the same data."
seo_keywords: [kth smallest element, count array, running total, frequency array, c++ java arrays]
---
## Problem

**We get `n` parcel weights, each from `0` to `1000000`, and up to `50` questions `k`. For each question we must return the weight of the `k`-th lightest parcel, counting parcels of equal weight one by one, inside a function `kthSmallestValues(a, ks)`.**

```text
Input                Output
7 3                  1
4 1 4 0 9 4 1        4
3 6 1                0
```

In a line from lightest to heaviest the parcels are `0 1 1 4 4 4 9`. Place `3` holds `1`, place `6` holds `4`, and place `1` holds `0`.

[... 1 more short paragraph on the story ...]

## Understand The Problem

Let's not jump to a solution. If we first understand the problem with a system, we make fewer mistakes later. [...]

> **Note:** In an interview, ask your questions before you write code. Here two small answers, "are repeats counted?" and "how big is a weight?", decide the whole method. A candidate who asks them in the first minute saves ten minutes later.

Let's break the statement into its **key parts**:

- We get `n` **weights**. Many of them can be equal.
- A question `k` asks for a **place in a line**. [...] Places start at `1`, not `0`.
[... 3 more bullets, the signature in a ```cpp block, then: ...]

### Questions about the array of weights

- Can it be empty? **No**. There is at least 1 parcel.
- How long can it be? **Up to 10^5 parcels.**
[... more question headings: each weight, the questions, the output; a Note ...]

## Coming Up With The Solution

[... 1 paragraph ...]

### Example 1: the smallest example with a repeat

```text
weights 0 0 5,  k = 1 2 3
line:   0 0 5   ->  0 0 5
```

**Why this example?** It is the smallest example with a repeat. Places `1` and `2` both hold `0`. If our method counts each weight only once, it breaks right here.

[... Examples 2, 3 and 4, each with its "Why this example?"; "### Which example do we keep?"; observations ...]

### Brute force

Let's start from index 0 with the most direct idea, the one we would do by hand: [... the idea, C++ and Java code of our own, the cost at n = 10^5: about 5 * 10^9 looks for one question, so far too slow; time O(q * n * k), space O(n) ...]

> **Note:** A brute force is not a waste of time. It gives us a method that is obviously correct. [...]

### Optimal

[... the count array and the running total; "#### Worked example A/B/C"; then: ...]

#### Why is this always right? A proof sketch

Let `P(v)` be the number of parcels with weight at most `v`. After we add box `v`, our variable `run` equals `P(v)`. [... the full argument ...]

#### The wrong turns

**Wrong turn 1: counting boxes, not parcels.** [... the idea and its real output on the sample ...]

```text
4
-1
0
```

**But this gives the wrong answer!** It found the 3rd **different** weight. [...] **Lesson: a box holds `cnt[v]` parcels, so the total grows by `cnt[v]`, not by `1`.**

[... wrong turns 2 and 3 the same way; "#### Recap"; pseudocode; "#### How fast is it?" ...]

## Writing The Solution

If the examples and the pseudocode are done, this part is easy. Some sanity checks before we write:

- Is the count array size the largest weight **+ 1**? Yes, so the heaviest parcel has a box.
- Is the stop test `run >= k`? Yes, so the last copy of a weight is found.
[... 6 more checks ...]

[[code-tabs]]

[... the C++ and Java references walked part by part ...]

Notice how short this part is. The real work was in thinking.

## Testing / Reflection

Let's watch the walks on the first sample: for each question the running total climbs box by box until it reaches `k`.

[[visual:kth-walk-dry-run]]

### What is the time complexity?

Finding `top` and counting take `O(n)`. Each question walks at most `top + 1` boxes, so `q` questions take `O(q * top)`. In all, the time complexity is `O(n + q * top)`, about `5 * 10^7` steps at most.

### What is the space complexity?

[...]

### Interesting observations

[... 5 bullets ...]

### Two variants, solved

**Variant 1: the `k`-th heaviest.** [... a changed task, a worked input and its output, how the code changes ...]

**Variant 2: how many parcels weigh at most `w`?** [...]

### Common mistakes

- Stopping at `run > k`, which gives place `k + 1` when place `k` is the last copy of a weight. Verdict: **Wrong Answer** on the first sample (`4 9 1`).
[... more, each with its verdict ...]

### Edge cases our tests check

[...]

### Related problems

- `values-seen-k-times`: the same count array, a different test on each box.
- `how-many-unique`: walk the boxes and count the full ones.
- `most-common-mark`: walk the boxes and keep the biggest one.

### Interview follow-ups

- **"There are `10^5` questions."** [... the answer ...]
[... more ...]

### Revision card

- **Idea:** one box per weight, count once, walk the boxes with a running total.
- **Stop rule:** the first `v` with `run >= k`.
[...]

**Reflection links a new idea to an old one: a count array is a sorted list in short form, and a running total over it turns "the `k`-th one" into "the first box where the total reaches `k`".**
`````
NEXT: editorial.hg.md

### FILE: editorials/kth-smallest-by-counting/editorial.hg.md
`````markdown
## Samasya

**Hume `n` parcel ke wazan milte hain, har ek `0` se `1000000` ke beech, aur zyada se zyada `50` sawaal `k`. Har sawaal ke liye `k`-th sabse halke parcel ka wazan lautana hai, barabar wazan wale parcels ko ek-ek karke ginte hue, function `kthSmallestValues(a, ks)` ke andar.**

```text
Input                Output
7 3                  1
4 1 4 0 9 4 1        4
3 6 1                0
```

Sabse halke se sabse bhaari tak ki line me parcels `0 1 1 4 4 4 9` hain. Jagah `3` par `1` hai, jagah `6` par `4` hai, aur jagah `1` par `0` hai.

[...]

## Samasya samjho

Turant hal par mat koodo. Agar pehle ek system se samasya samjhoge, to baad me galtiyan kam hongi. [...]

> **Note:** Interview me code likhne se pehle apne sawaal poochho. [...]

[...]

## Hal tak pahuncho

### Example 1: repeat wala sabse chhota example

```text
weights 0 0 5,  k = 1 2 3
line:   0 0 5   ->  0 0 5
```

**Kyun ye example?** Ye repeat wala sabse chhota example hai. Jagah `1` aur `2` dono par `0` hai. Agar hamara tareeka har wazan ko ek hi baar ginta hai, to wo yahin toot jaata hai.

[...]

### Brute force

Chalo index 0 se sabse seedhe idea ke saath shuru karte hain, jo hum haath se karte: [...]

[...]

**Par ye galat jawab deta hai!** Isne 3rd **alag** wazan dhoondha. [...]

## Code likho

Agar examples aur pseudocode ho gaye, to ye hissa aasan hai. Likhne se pehle kuch sanity checks:

[...]

[[code-tabs]]

[...]

## Jaancho aur seekho

Chalo pehle sample par walks dekhte hain: har sawaal ke liye running total box-by-box chadhta hai jab tak `k` tak na pahunch jaaye.

[[visual:kth-walk-dry-run]]

### Time complexity kya hai?

[... "samay" appears in the text ...]

[...]

**Reflection naye idea ko purane se jodta hai: count array chhote roop me ek sorted list hai, aur uspar running total "`k`-th wala" ko "wo pehla box jahan total `k` tak pahunche" me badal deta hai.**
`````
SELF-CHECK: passed (2 files; words: editorial.md ~6300, editorial.hg.md ~6500)

ERRORS THE VALIDATOR GIVES (so you can avoid them)
- "editorial: ## headings must be exactly ..." (a missing, extra or renamed ## heading)
- "editorial: N words, below 85% of the L2 long target 9500" (too short, in either language)
- "editorial: 2 "> **Note:**" callouts, need at least 3"; ""Why this example?" appears 2 times, need at least 3"
- "editorial: "### Brute force" missing in step 2" / "editorial: "### Optimal" missing in step 2"
- "editorial: [[code-tabs]] missing"; "editorial: [[visual:x]] has no visual with that id"
- "editorial: no time complexity in Testing / Reflection"
- "the code blocks differ from the item's"; "the [[...]] markers differ"; "the numbers differ"; "the `code` spans
  differ"; "not translated: 88% the same words"; "Hinglish is written in Latin script, not Devanagari"
- depth: "3 worked examples, L2 needs 4", "1 wrong turns with their wrong output, L2 needs 2", "no proof: L2 needs a
  "### Proof sketch"", "1 solved variants, L2 needs 2", "no "### Related problems" in step 5", "paragraph on line 88
  repeats the one on line 40", "step 3 "Coming Up With The Solution": 1100 words, under a third of its share of 4300",
  "repeated 8-word phrases: 3.4% of the text (at most 3%, no phrase 6 times)"
- worked example run: "en example at line 120: the editorial says the output is "6", the reference prints "5""
- "seo.description: ..." (outside 120–155 characters), "seo: reads as Hinglish", "plain text only"

SELF-CHECK BEFORE THE LAST REPLY
[ ] Two files, paths editorials/<slug>/editorial.md and editorials/<slug>/editorial.hg.md.
[ ] editorial.md starts with the front matter: seo_title 10–60 characters, seo_description 120–155, 4–8 keywords.
[ ] Five ## headings exactly, in order, in each file; no other "## " line.
[ ] Words outside code at or above the level's target in EACH file (aim 115% by a plain count).
[ ] No 8-word run 6 times; repeated sentence shapes varied.
[ ] Worked examples, wrong turns ("But this gives the wrong answer!"), solved variants and proof at least as many as
    the level asks; "### Related problems" with only the INPUT's slugs.
[ ] At least 3 "> **Note:**" lines, at least 3 "Why this example?", [[code-tabs]], [[visual:<id>]], "time complexity".
[ ] Every ```text block in the Input/Output forms is a real input with the exact output of the reference.
[ ] Every claim about the reference code matches the code in the INPUT; no reference printed in full.
[ ] The Hinglish twin: same code blocks, inline code, numbers (number words stay words), markers, Note count,
    ### count, table count; Roman letters only; "Kyun ye example?"; "### Brute force" and "### Optimal" kept in
    English.
``````

**INPUT** (Claude ka packet: poori `.txt` file. Uska dhaancha aisa hai)

``````text
INPUT FOR P1 (long editorial) · problem <slug>
where: <stage> · chapter <chapter> · module "<module>"
level: <L0-L3> (<difficulty>) · version now: <n> (Claude raises it)
length: at least <target> words in English AND <target> in Hinglish, outside code blocks (the gate fails under <85%> in either)
depth for <level>: <examples, wrong turns, variants, proof>
step 2 headings: <which ### headings step 2 needs>
title (en): <title>
title (hi-Latn): <Hinglish title>
checker: <exact | tokens | numbers | unordered | custom>
limits: time ms c <n> · cpp <n> · java <n> · python <n> · javascript <n>; memory <n> MB
dry-run visual: <visual id> (put [[visual:<id>]] on a line of its own in Testing / Reflection)
related slugs (the only slugs allowed under "Related problems"; stage and level say which is easier): <slug> (<stage>, <level>: "<title>"), ...

== STATEMENT (en) ==
== INPUT FORMAT (en) ==
== OUTPUT FORMAT (en) ==
== CONSTRAINTS (en) ==
== STATEMENT RULES ==
== SAMPLES (the visible tests; ...) ==
== HINTS (...) ==
== APPROACHES (...) ==
== DRY-RUN VISUAL <id> (...) ==
== STARTER cpp (what the learner's editor opens with: the function it asks the learner to fill, or only main ...) ==
== REFERENCE python (...) ==
== REFERENCE cpp (...) ==
== REFERENCE java (...) ==
== HINGLISH ALREADY ON THE PAGE (...) ==
== THE EDITORIAL NOW (...) ==
``````

### P2. Lesson ko lamba aur behtar karna (S0–S5, writer kit)

Owner: har lesson ka **naya chat**: P0, phir ye box, phir us lesson ki packet file. Jawab: `lessons/<chapter>/` ki 4
files aur `picture-briefs/<chapter>.md`. Pictures abhi lesson me nahi jaati (publish P20b ke baad hoga): AI sirf
unka brief deta hai; picture ban jaaye to Claude use lesson me lagata hai.

**COPY THIS**

``````text
JOB P2: REWRITE AND DEEPEN ONE EXISTING LESSON (the writer kit's Markdown, English and Hinglish)

ROLE AND GOAL
You rewrite one lesson of Parikshaa's DSA + competitive programming course so that it becomes the best lesson on its
topic: longer because it teaches more (more worked examples, more mistakes shown, a clear dry run), never padded. The
INPUT gives the lesson's BRIEF (its sections and kinds in order, the word target per section, the slides, the code it
runs now, its quiz, the problems that follow it, a draft of its search fields) and THE LESSON NOW, already written in
the writer kit's format below. Keep what is right in it, fix what is wrong, and write the rest. If the brief says its
"angle" is not written, decide the angle yourself from the brief: what is special about this chapter, the running
example, the pictures, the slides.

OUTPUT: FIVE FILES, in this order over several replies
### FILE: lessons/<chapter>/lesson.md            the lesson, English, with the front matter
### FILE: lessons/<chapter>/quiz.md              the quick check, English
### FILE: lessons/<chapter>/lesson.hg.md         the Hinglish twin of lesson.md
### FILE: lessons/<chapter>/quiz.hg.md           the Hinglish twin of quiz.md
### FILE: picture-briefs/<chapter>.md            what each picture shows, for the illustrator (English)
<chapter> is the chapter slug in the INPUT. Reply 1: lesson.md (in parts if long). Reply 2: quiz.md and the picture
brief. Reply 3: lesson.hg.md (in parts if long). Reply 4: quiz.hg.md, then SELF-CHECK.

WHAT YOU DO NOT WRITE
The hands-on tasks, glossary, tags, placement and the problems after the lesson stay as they are. Do not write
problems. Keep the lesson's slug and chapter.

THE FORMAT OF lesson.md (a converter reads it; every rule below is checked)
1. Front matter first, exactly these keys:
---
slug: <chapter>
title: "<the lesson's title, plain words, at most 60 characters>"
stage: <S0 to S5, as in the INPUT>
chapter: <chapter>
outcomes:
  - <2 to 6 lines; each finishes "After this lesson the learner can ...", so each starts with a verb>
seo_title: "<10 to 60 characters, plain English>"
seo_description: "<120 to 155 characters, one or two plain English sentences>"
seo_keywords: [<4 to 8 phrases, comma separated, no comma inside a phrase, none twice>]
---
2. Then the sections, nothing before the first one. Each starts with a line "## [kind] Heading". The kinds and their
   order are the brief's table: why first, summary last. You may make a heading clearer; keep the heading exactly
   where the section has "<!-- keep visual -->". Kinds: why, concept, example, note, misconception, interview, summary.
   Inside a section you may use ### sub-headings.
3. Programs. Every worked example has its own "### Example N: <short name>" heading, its text, then its program:
   first C++, then the SAME program in Java, each whole (it compiles and runs as it is), then what it reads and what
   it prints:
```cpp run
<whole C++ program>
```
```java run
<whole Java program: class Main, no package line, the In class at the end as in the master rules>
```
```input
<exactly what the program reads; leave this block out when it reads nothing>
```
```output
<exactly what it prints>
```
   "cpp run" and "java run" are the only fences with a word after the language name. At most 3 programs in one
   section, that is at most 6 "cpp run" and "java run" fences (input, output and plain code blocks do not count): a
   4th example goes in another [example] section. A short piece of code that is not a
   whole program is a plain ```cpp block without "run". The page shows a section's programs AFTER all of its text,
   each captioned by the ### heading above it: so write "the program for Example 2", never "the program below".
   We run every program; it must print exactly the output block.
4. Slides (a dry run Learn plays step by step): at most one slides table in a section, as the LAST thing in it:
> [!STEPS]
> <one sentence that says what the whole walk shows, for someone who cannot see it>
>
> | Step | What happens | Variables | Output |
> |---|---|---|---|
> | 1 | <one short sentence> | a = 3 | |
> | 2 | ... | a = 3; b = 4 | 7 |
   Columns: Step, What happens, then any of Variables, Array, Stack, Queue, Grid, Output (one per layer; a kind used
   twice is named "Array: seen", "Array: count"). No other column. 5 to 12 rows. Variables: "name = value" pairs
   separated by "; ", the values AFTER the step. Array, Stack, Queue: [5, *3*, 5] with the looked-at cell in stars; a
   stack bottom to top, a queue front first. Grid: one [row] per line, rows separated by <br>, the looked-at cell in
   stars, cells on a path in underscores. Output: everything printed so far, lines separated by <br>. A value that is
   a comma, a bracket, a space or empty goes in backticks; a | in a cell is \|. An empty cell: nothing there yet.
   If the lesson now has a walk you keep, keep its steps and values exactly and improve only the sentences.
5. Step cards (steps that belong together, not a dry run): "> [!STEPS]" then "> 1. **Title**: one line" items.
6. Callouts: > [!NOTE], > [!TIP], > [!WARNING], > [!SUMMARY], each alone on its line, the text on "> " lines after
   it. The misconception, interview and summary sections become their own cards: do not wrap their whole text in a
   callout.
7. The [interview] section: first one line of its own (what the questions test), then 2 or more pairs, each a
   paragraph "**Q:** question" and a paragraph "**A:** answer in 2 to 5 sentences".
8. The [summary] section: 5 to 8 bullets (the cheat sheet), and it ENDS with two paragraphs:
   **Card front:** <one question that checks the whole lesson>
   **Card back:** <its answer in about 3 lines>
9. "<!-- keep visual -->": THE LESSON NOW marks with it each section whose diagram or table a slides table cannot
   write. Keep that line in the same section (same heading), in lesson.md AND lesson.hg.md, and write no slides table
   in that section. A section without it and without a slides table shows no visual.
10. Other "<!-- ... -->" comments are removed by the converter; "<!-- program: ... -->" lines in THE LESSON NOW are
   only notes for you.
11. Pictures: no image line ("![...](...)") in the lesson for now. Where a picture belongs, put a line
   "<!-- picture: <name>.webp -->" alone in its paragraph (the one HTML comment you write), and describe the picture
   in picture-briefs/<chapter>.md, whose "Where:" line names the same place. At least 1 picture a lesson, at most 3.

THE FORMAT OF quiz.md
EXACTLY as many questions as THE QUICK CHECK NOW has (the INPUT's "quick check" line; most lessons have 6 to 10),
even where the brief asks for fewer: each question is also a practice problem that learners may have solved, so none
is dropped. Keep a question that is right and improve its wording and its Why; replace a weak one with a better one
on the same idea, in the same place. Each:
## 1. <the question; code goes in backticks or in a code block under this line>

- [ ] <a wrong option: a mistake learners really make>
- [x] <the right option>
- [ ] <a wrong option>
- [ ] <a wrong option>

**Why:** <1 to 3 sentences: why the right option is right, and the mistake behind the most tempting wrong one>
Exactly 4 options, exactly one [x], no two options the same. Spread the [x] over the 4 places. Test understanding
(predict an output, spot the bug, choose the tool), never "which sentence did the lesson say".

THE FORMAT OF picture-briefs/<chapter>.md
# Pictures for <chapter>
## <name>.webp
- Where: the section "<heading>", after the paragraph that starts "<first words>".
- Draw: <exactly what to draw; no words inside the picture (numbers and code symbols are fine); a light background;
  our own drawing, no screenshot, no logo>.
- Alt: <15 to 300 characters: what someone who cannot see it needs to know; never the answer to a quiz>
- Caption: <at most 300 characters, one line under the picture>
- Line for the lesson: ![<alt>](images/<name>.webp "<caption>")   (for us: we put it in place of the comment once
  the picture exists; never write it in lesson.md)
- File: WebP or PNG, at least 1600 px wide, at most 2 MB.
A drawing of data (an array's values, a table, a step-by-step walk) is never a picture: it is a table or slides.

WORDS
90% to 120% of the brief's "Words" in English (code, input and output blocks are not counted), and as many in
Hinglish. The validator fails a lesson under 800 words in either language; past 120% the lesson is padded. Short
sentences, everyday words, numbers as digits, the learner's own examples from Indian everyday life, no story about
yourself.

THE HINGLISH TWIN (lesson.hg.md and quiz.hg.md)
- lesson.hg.md has the same front matter keys EXCEPT the three seo_ keys (search fields are English only): slug,
  chapter and stage unchanged, the title and the outcomes in Hinglish (the same number of outcomes).
- The same sections, in the same order, with the same [kind] tags in English: "## [why] Kyun zaroori hai".
- Every program, input block and output block byte for byte the English ones. The same "<!-- keep visual -->" lines.
- The slides table: the same rows, the same column names in English (Step, What happens, Variables, ...), the same
  values in every cell; only the sentence above it and the "What happens" cells in Hinglish.
- The labels stay English: **Q:**, **A:**, **Card front:**, **Card back:**, and in quiz.hg.md **Why:**.
- The same number of Q/A pairs, the same quiz questions with the same options in the same order and the same [x];
  option text in Hinglish where it is words, unchanged where it is code or a number.
- Every inline `code` span and every number the same as the English.

EXAMPLE (real, from the lesson if-else-basics; "[...]" marks text cut here; your files are complete)
### FILE: lessons/if-else-basics/lesson.md
`````markdown
---
slug: if-else-basics
title: "if-else: if this, then that"
stage: S1
chapter: if-else-basics
outcomes:
  - write conditions with ==, !=, <, >, <= and >=
  - build two paths with if and if-else, and say which block runs
  - code decisions like even or odd, pass or fail, and the bigger number
  - spot = against == and compare Java strings with equals
seo_title: "if-else in C++ and Java: conditions and boundaries"
seo_description: "Learn if and else in C++ and Java: write conditions, choose between two paths, test the exact boundary, and avoid the = versus == trap."
seo_keywords: [if else in c++, java if else, comparison operators, boundary testing, beginner programming]
---

## [why] Why this matters

Until now, every program ran every line, top to bottom, the same way for every input. Real programs **decide**: a child pays half, a mark of 33 passes, an even number goes one way and an odd one the other.

[...]

## [concept] A condition: true or false

A **condition** is a question with a yes-or-no answer: `marks >= 33`, `n % 2 == 0`, `age < 12`. [...]

<!-- keep visual -->

## [concept] Dry run: step by step (visual)

### Example 5: a half ticket

Input `8 120`. Follow the slider and watch the **check** frame: that is where the program chooses the path. [...]

<!-- picture: ticket-window.webp -->

```cpp run
#include <iostream>
using namespace std;

int main() {
    int age, price;
    cin >> age >> price;
    int pay = price;
    if (age < 12) {
        pay = price / 2;     // children pay half
    }
    cout << pay << "\n";
    return 0;
}
```

```java run
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int age = in.nextInt();
        int price = in.nextInt();
        int pay = price;
        if (age < 12) {
            pay = price / 2;     // children pay half
        }
        System.out.println(pay);
    }
}

// Reads numbers and words from the input. You do not need to change it.
class In {
    [... the In class exactly as in the master rules ...]
}
```

```input
8 120
```

```output
60
```

> [!STEPS]
> Dry run of Example 5 for age 8 and price 120: pay starts at 120, the check 8 < 12 is true, pay becomes 60, and 60 is printed.
>
> | Step | What happens | Variables | Output |
> |---|---|---|---|
> | 1 | Read age = 8 and price = 120. | age = 8; price = 120 |  |
> | 2 | pay = price = 120: the answer if nothing changes. | age = 8; price = 120; pay = 120 |  |
> | 3 | Check age < 12: 8 < 12 is true, so the block runs. | age = 8; price = 120; pay = 120 |  |
> | 4 | pay = 120 / 2 = 60. | age = 8; price = 120; pay = 60 |  |
> | 5 | Print 60. For age 30 the check would be false and 120 would be printed. | age = 8; price = 120; pay = 60 | 60 |

[... the note, misconception sections ...]

## [interview] How interviews ask about this

Decisions are tested mostly through edge cases: interviewers ask what your code does at the boundary.

**Q:** What is wrong with `if (x = 0)` in C++?

**A:** It assigns 0 to x instead of comparing, and the value of the assignment is 0, so the condition is always false and x is changed. It should be x == 0; compiling with -Wall warns about it.

**Q:** How do you test an if condition well?

**A:** With three inputs: one clearly true, one clearly false, and one exactly at the boundary value, because off-by-one mistakes between < and <= only show there.

## [summary] Summary and revision card

- A condition is true or false, built with `== != < > <= >=`.
- `if (c) { ... } else { ... }`: exactly one block runs. `else` is optional.
[...]

**Card front:** How does if-else choose, and what are the 3 classic traps?

**Card back:** A condition (== != < > <= >=) is true or false; exactly one of if/else runs. Traps: = instead of == (C++ compiles it!), > vs >= at the boundary, and a ; right after if (...). Java strings: equals. Always braces; test both sides and the exact boundary.
`````
NEXT: quiz.md and picture-briefs/if-else-basics.md

### FILE: lessons/if-else-basics/quiz.md
`````markdown
## 1. `int x = 10; if (x > 10) { cout << "A"; } else { cout << "B"; }` What is printed?

- [ ] A
- [x] B
- [ ] AB
- [ ] Nothing

**Why:** 10 > 10 is false, so the else block runs.

## 2. "Students with at least 40 marks pass." Which condition is right?

- [ ] marks > 40
- [x] marks >= 40
- [ ] marks == 40
- [ ] marks < 40

**Why:** "At least 40" includes 40 itself, so it is >= 40.

[... questions 3 to 8 the same way: the lesson has 8 now, so the rewrite has 8 ...]
`````

### FILE: picture-briefs/if-else-basics.md
`````markdown
# Pictures for if-else-basics

## ticket-window.webp
- Where: the section "Dry run: step by step (visual)", after the paragraph that starts "Input `8 120`".
- Draw: a railway ticket window drawn as a simple line sketch. On the left a child, on the right an adult, each with a ticket; the child's ticket is half the size of the adult's. A fork in the path in front of the window: one arrow goes to the half ticket, one to the full ticket. No words; light background.
- Alt: A ticket window with a fork in front of it: one path gives a half ticket to a child, the other a full ticket to an adult, the way an if-else chooses one block.
- Caption: An if-else picks exactly one path, like the half-ticket rule at the window.
- Line for the lesson: ![A ticket window with a fork in front of it: one path gives a half ticket to a child, the other a full ticket to an adult, the way an if-else chooses one block.](images/ticket-window.webp "An if-else picks exactly one path, like the half-ticket rule at the window.")
- File: WebP or PNG, at least 1600 px wide, at most 2 MB.
`````
NEXT: lesson.hg.md

### FILE: lessons/if-else-basics/lesson.hg.md
`````markdown
---
slug: if-else-basics
title: "if-else: agar ye, to wo"
stage: S1
chapter: if-else-basics
outcomes:
  - ==, !=, <, >, <= aur >= se conditions likh sakta hai
  - if aur if-else se do raaste bana sakta hai, aur bata sakta hai kaunsa block chalega
  - even ya odd, pass ya fail, aur bada number jaise faisle code kar sakta hai
  - = banaam == pakad sakta hai aur Java strings ko equals se milaa sakta hai
---

## [why] Kyun zaroori hai

Ab tak har program har line chalata tha, upar se neeche, har input ke liye ek hi tarah. Asli programs **faisla** karte hain: bachcha aadha deta hai, 33 marks pass hain, even number ek raaste aur odd doosre.

[...]

> [!STEPS]
> Umar 8 aur daam 120 ke liye Udaharan 5 ka dry run: pay 120 se shuru, check 8 < 12 sach, pay 60 banta hai, aur 60 chhapta hai.
>
> | Step | What happens | Variables | Output |
> |---|---|---|---|
> | 1 | age = 8 aur price = 120 padho. | age = 8; price = 120 |  |
> | 2 | pay = price = 120: kuch na badle to yahi jawab. | age = 8; price = 120; pay = 120 |  |
> | 3 | age < 12 jaancho: 8 < 12 sach hai, isliye block chalta hai. | age = 8; price = 120; pay = 120 |  |
> | 4 | pay = 120 / 2 = 60. | age = 8; price = 120; pay = 60 |  |
> | 5 | 60 chhapo. Umar 30 par check jhooth hota aur 120 chhapta. | age = 8; price = 120; pay = 60 | 60 |

## [interview] Interview me kaise poocha jaata hai

Faisle zyaadatar edge cases se jaanche jaate hain: interviewer poochhte hain ki aapka code seema par kya karta hai.

**Q:** C++ me `if (x = 0)` me kya galat hai?

**A:** Ye milaane ki jagah x me 0 daalta hai, aur assignment ki value 0 hai, isliye condition hamesha jhooth hai aur x badal jaata hai. Ise x == 0 hona chahiye; -Wall ke saath compile karne par chetavni aati hai.

[...]

## [summary] Saar aur revision card

[...]

**Card front:** if-else kaise chunta hai, aur 3 purane jaal kaunse hain?

**Card back:** Condition (== != < > <= >=) sach ya jhooth; if/else me se bilkul ek chalta hai. Jaal: == ki jagah = (C++ compile kar leta hai!), seema par > banaam >=, aur if (...) ke turant baad ;. Java strings: equals. Hamesha braces; dono taraf aur bilkul seema test karo.
`````
NEXT: quiz.hg.md

### FILE: lessons/if-else-basics/quiz.hg.md
`````markdown
## 1. `int x = 10; if (x > 10) { cout << "A"; } else { cout << "B"; }` Kya chhapta hai?

- [ ] A
- [x] B
- [ ] AB
- [ ] Kuch nahi

**Why:** 10 > 10 jhooth hai, isliye else block chalta hai.

## 2. "Kam se kam 40 marks wale pass." Kaunsi condition sahi hai?

- [ ] marks > 40
- [x] marks >= 40
- [ ] marks == 40
- [ ] marks < 40

**Why:** "Kam se kam 40" me 40 khud shamil hai, isliye >= 40.

[... questions 3 to 8 ...]
`````
SELF-CHECK: passed (5 files; words: lesson.md ~2600, lesson.hg.md ~2750)

ERRORS THE CONVERTER AND VALIDATOR GIVE
- "lesson.md line N: text before the first ## [kind] Heading"; "an unknown kind"; "the section ... has no text of
  its own" (an interview needs a line before its first **Q:**)
- "a program without its ```output"; "a 7th code block in a section"; "a second slides table in a section"
- "the [summary] section ends with **Card front:** and **Card back:**"
- "quiz.md question 2: two options are marked [x]" / "no **Why:** after the options" / "two options are the same"
- "lesson.hg.md: the programs, their input or their output differ from the English section's"
- "lesson.hg.md line N: the slides table's steps or values differ from the English one"
- "lesson.hg.md: 2 **Q:** / **A:** pairs, the English has 3"; "the search fields are English only"
- "a visual the lesson shows now ... would be lost": a "<!-- keep visual -->" line was dropped
- "sections: 640 words, a lesson needs at least 800"; "not translated"; "Devanagari"; "line N shows as plain text"

SELF-CHECK BEFORE THE LAST REPLY
[ ] Five files at the right paths; lesson.md front matter complete (title ≤ 60, 2–6 outcomes, three seo_ keys).
[ ] Sections in the brief's order and kinds, why first, summary last; the keep-visual lines kept.
[ ] Every program whole, C++ then the same in Java, input and output blocks exact; at most 6 code blocks a section;
    each example under its own ### heading.
[ ] Slides tables: one per section at most, last in the section, 5–12 rows, allowed columns only.
[ ] Interview: a line, then 2+ **Q:**/**A:** pairs. Summary ends with the card. Quiz: as many questions as now,
    each with 4 options, one [x], **Why:**.
[ ] Words 90–120% of the brief's target in English and in Hinglish; simple English; numbers as digits.
[ ] Twin files match: same sections, kinds, programs, slides values, Q/A count, quiz answers; no seo_ keys in
    lesson.hg.md; Roman letters only.
[ ] No "![...](...)" image line in the lesson; 1 to 3 "<!-- picture: <name>.webp -->" lines, each with its brief.
``````

**INPUT** (Claude ka packet: poori `.txt` file. Dhaancha:)

``````text
INPUT FOR P2 (lesson rewrite) · chapter <chapter>
where: <stage> · version now: <n> (Claude raises it) · words now: <n> · target: about <n> in English and as many in Hinglish
hands-on tasks, glossary, placement, tags and the lesson's slug stay as they are: you do not write them
quick check: exactly <n> questions, as many as now (each is also a practice problem; the brief's smaller number is for new lessons)

== THE BRIEF (...) ==
<the brief: chapter, where, words, sections and words table, slides, pictures, code, quick check, problems after, SEO draft>
== THE LESSON NOW, in the writer kit's form (lesson.md) ==
<lesson.md as it is now>
== THE QUICK CHECK NOW (quiz.md) ==
<quiz.md as it is now>
``````

### P3. Checkpoint aur concept MCQ (JSON)

Owner: checkpoint ke MCQ (S0: 10 + 10, S1: 15 + 15, S3: 20 + 20) aur DSA concept MCQ. Ek chat me 50 tak, har reply me
10. Jawab: `mcq/<slug>/item.json`. Checkpoint ke sawaal `reserved: true` hote hain: P44 tak publish nahi honge, par
jaanch kar draft me rakhe jaayenge.

**COPY THIS**

``````text
JOB P3: MULTIPLE-CHOICE QUESTIONS FOR CHECKPOINTS AND CONCEPT PRACTICE (one JSON file per question)

ROLE AND GOAL
You write multiple-choice questions for Parikshaa's DSA + competitive programming course: the timed checkpoint at the
end of a stage (reserved questions a learner never sees in practice) or concept practice. Each question tests
understanding: predict the output of a short program, fill a trace, pick the right condition or loop bound, spot the
bug, name the complexity, choose the right container. Never "which sentence did the lesson say". A checkpoint
question is new: never the code, numbers or story of a lesson's quick-check question or of a practice problem, which
learners have already seen.

OUTPUT
One file per question: ### FILE: mcq/<slug>/item.json
10 questions per reply. End each reply but the last with "NEXT: questions <n> to <m>"; the last reply ends with
SELF-CHECK. The INPUT says how many questions, for which stage and set, which chapters they may test, the difficulty
mix, the slug prefix and the first number.

THE ITEM (JSON, schema "parikshaa.content/mcq@1"); fields in this order, no other fields:
- "schema": "parikshaa.content/mcq@1"
- "slug": the INPUT's prefix + a short topic + a 2-digit number, e.g. "chk-s1-loop-sum-07". The number runs across
  the whole batch whatever the topic: the INPUT's first number, then +1 for each question (chk-s1-loop-sum-07,
  chk-s1-digit-trace-08, chk-s1-loop-sum-09); a new topic never restarts it. Lowercase letters, digits and "-", 2 to
  80 characters. Never reuse a slug: the example's "chk-s1-if-boundary-01" below is taken.
- "version": 1
- "title": 3 to 160 characters, a short name for the question, different from every other title.
- "tier": "public"
- "text_language": "en"
- "difficulty": "easy" | "medium" | "hard" (the INPUT's mix)
- "section": "dsa-concept" for language-free questions (trace, complexity, logic), "lang-cpp" or "lang-java" for a
  question about one language only.
- "topic": one lowercase label, e.g. "if-else", "loops", "arrays", "time-complexity" (letters, digits, "-").
- "tags": {"topics": [1 to 8 labels], "patterns": [up to 8], "extra": [up to 10, include the stage, e.g. "s1"]}
- "authoring": {"author": "<the INPUT's author>", "generated_with": "ai", "originality": "<one sentence, 20+
  characters: our own code, options and explanation; no text from any question bank>", "review": {"state": "draft"}}
- "kind": "mcq"
- "stem": the question in Markdown. Code goes in a fenced block. When a learner may use either C++ or Java, show the
  SAME snippet in C++ and then in Java, one fence right after the other (Learn shows them as two tabs); both must
  print exactly the same. Write the question line after the code.
- "options": EXACTLY 4 strings, all different, each 1 to 400 characters, the same form and length (all numbers, or all
  short phrases), in a natural order (numbers ascending). Never "all of the above" or "none of the above". An output
  option is written exactly as the program prints it.
- "correct": the index (0 to 3) of the one right option. Over a batch, spread the right answers evenly over 0, 1, 2, 3.
- "explanation": 60 to 200 words of Markdown: why the right option is right, step by step with every value shown, and
  the mistake behind each wrong option. No ### headings.
- "distractors": one entry per wrong option: {"option": <its index>, "mistake": "<the mistake that leads to it, 5+
  characters>"}.
- "time_target_sec": what a prepared learner needs, 30 to 120 (10 to 900 allowed).
- "reserved": true ONLY when the INPUT says the questions are for a checkpoint. Leave it out otherwise.
- "revision_card" (optional): {"front": 5 to 300 characters, "back": 5 to 1200}.
- "translations": {"hi-Latn": { "title", "stem", "options", "explanation", "distractors", and "revision_card" if the
  item has one }}: the Hinglish twin. The code blocks in the stem byte for byte the English ones; the options in the
  same order and count (an output, a number or code stays exactly the same; words in Hinglish); every number and
  every `inline code` span the same as the English; distractors matched by "option".
Leave out: placement (Claude adds it), seo (reserved questions have no page), variants, solver, images, media.

RULES THE VALIDATOR CHECKS (with the error it gives)
- Schema: exactly the fields above, the right types ("must NOT have additional properties", "must have required
  property ...", "options must NOT have fewer than 4 items", "must NOT have duplicate items").
- "correct is past the last option"; "distractors: option N is not a wrong option".
- Twin: "the numbers differ from the item's", "the `code` spans differ", "the code blocks differ", "options: N
  entries, the item has 4", "not translated", "Devanagari", "it looks cut short".
- Banned phrases, problem-site names, links outside the allowed hosts (master rules).
- Duplicate: a title or stem 85% the same as another question fails; vary the code, the story and the numbers.

EXAMPLE (a real checkpoint-style question, validated; yours follow this shape)
### FILE: mcq/chk-s1-if-boundary-01/item.json
`````json
{
  "schema": "parikshaa.content/mcq@1",
  "slug": "chk-s1-if-boundary-01",
  "version": 1,
  "title": "Which branch runs at the boundary",
  "tier": "public",
  "text_language": "en",
  "difficulty": "easy",
  "section": "dsa-concept",
  "topic": "if-else",
  "tags": {
    "topics": [
      "if-else",
      "conditions"
    ],
    "extra": [
      "s1",
      "output-predict"
    ]
  },
  "authoring": {
    "author": "Parikshaa content team",
    "generated_with": "ai",
    "originality": "Written for Parikshaa: our own code, options and explanation; no text from any question bank.",
    "review": {
      "state": "draft"
    }
  },
  "kind": "mcq",
  "stem": "What does this code print? It is the same in C++ and in Java.\n\n```cpp\nint score = 40;\nif (score > 40) {\n    cout << \"Gold\";\n} else {\n    cout << \"Silver\";\n}\n```\n\n```java\nint score = 40;\nif (score > 40) {\n    System.out.print(\"Gold\");\n} else {\n    System.out.print(\"Silver\");\n}\n```",
  "options": [
    "Gold",
    "Silver",
    "GoldSilver",
    "Nothing"
  ],
  "correct": 1,
  "explanation": "`score > 40` asks whether 40 is more than 40. It is not, so the condition is false and the `else` block runs: the program prints `Silver`. Exactly one of the two blocks runs, never both and never neither, so `GoldSilver` and \"Nothing\" cannot happen here. If the rule said \"40 or more\", the condition would be `score >= 40` and the program would print `Gold`.",
  "distractors": [
    {
      "option": 0,
      "mistake": "read > as >=, so 40 seemed to pass the check"
    },
    {
      "option": 2,
      "mistake": "thought both blocks of an if-else can run"
    },
    {
      "option": 3,
      "mistake": "thought no block runs when the condition is false"
    }
  ],
  "time_target_sec": 45,
  "reserved": true,
  "translations": {
    "hi-Latn": {
      "title": "Seema par kaunsa block chalta hai",
      "stem": "Ye code kya print karta hai? C++ aur Java me ye ek jaisa hai.\n\n```cpp\nint score = 40;\nif (score > 40) {\n    cout << \"Gold\";\n} else {\n    cout << \"Silver\";\n}\n```\n\n```java\nint score = 40;\nif (score > 40) {\n    System.out.print(\"Gold\");\n} else {\n    System.out.print(\"Silver\");\n}\n```",
      "options": [
        "Gold",
        "Silver",
        "GoldSilver",
        "Kuch nahi"
      ],
      "explanation": "`score > 40` poochhta hai ki kya 40, 40 se bada hai. Nahi hai, to condition jhooth hai aur `else` block chalta hai: program `Silver` print karta hai. Do blocks me se theek ek chalta hai, kabhi dono nahi aur kabhi koi nahi, isliye yahan `GoldSilver` aur \"Kuch nahi\" ho hi nahi sakta. Agar niyam kehta \"40 ya usse zyada\", to condition `score >= 40` hoti aur program `Gold` print karta.",
      "distractors": [
        {
          "option": 0,
          "mistake": "> ko >= padh liya, to 40 check paas karta laga"
        },
        {
          "option": 2,
          "mistake": "socha ki if-else ke dono blocks chal sakte hain"
        },
        {
          "option": 3,
          "mistake": "socha ki condition jhooth ho to koi block nahi chalta"
        }
      ]
    }
  }
}
`````
SELF-CHECK: passed (1 file)

SELF-CHECK BEFORE EACH REPLY
[ ] One mcq/<slug>/item.json per question; every JSON file parses; slugs unique, with the INPUT's prefix, the
    numbers running on from the INPUT's first number across the whole batch.
[ ] Exactly 4 different options; one right; "correct" spread over the batch; a distractor for each wrong option.
[ ] Every code snippet compiles and prints exactly the right option (run it in your head line by line); the C++ and
    Java snippets print the same.
[ ] Explanation shows every step; no headings; 60–200 words.
[ ] "reserved": true only for checkpoint questions; no placement, seo, images or media.
[ ] Hinglish twin complete: same code, numbers, inline code, option order; Roman letters only.
``````

**INPUT** (aap bharo; ek batch ke liye)

``````text
INPUT FOR P3
purpose: checkpoint (reserved) | concept practice
stage: S1
set: first | retake          (checkpoint only: a retake set has all new questions)
count: 15
slug prefix: chk-s1-          (concept practice: dsa-<topic>-)
first number: 01
author: Parikshaa content team
chapters it may test (slugs): variables-and-data-types, reading-input, arithmetic-operators, overflow-and-big-numbers,
  casting-and-math-functions, if-else-basics, logical-operators, else-if-and-switch, while-loop, for-loop,
  loop-tracing-and-off-by-one, digit-problems, break-continue-do-while, nested-loops, pattern-printing,
  multiple-test-cases
kinds: output-predict 8, fill-the-trace 4, find-the-bug 3
difficulty mix: easy 8, medium 6, hard 1
languages: show every code snippet in C++ and in Java (section dsa-concept)
already written in this set (do not repeat an idea): <slug: one line idea, ...>
``````

Checkpoint ke stage-war chapters (INPUT me "chapters it may test"):

- **S0** (10 + 10 MCQ, output batao): `hello-world-in-studio`, `errors-are-friends`, `exact-output-format`.
- **S1** (15 + 15: output batao, trace table bharo): upar wali list.
- **S3** (20 + 20: complexity batao, sahi container chuno, output batao): `math-for-complexity`,
  `time-complexity-big-o`, `constraints-to-algorithm`, `memory-stack-and-heap`, `classes-and-objects-for-dsa`,
  `generics-templates-and-boxing`, `containers-overview`, `sorting-with-comparators`, `hash-sets-and-maps`,
  `ordered-sets-and-maps`, `stack-queue-deque-pq-apis`, `library-algorithms-and-utilities`, `fast-io-and-template`,
  `language-pitfalls`, `simulation-and-implementation`.

### P4. Dry-run marker theek karna (Kaam 3, 28 items)

Owner: Claude ka packet (har item ki `.txt`): **27** packets. 28wa item, `prime-check-flag`, isi prompt ka namoona hai
(AI sirf copy karta): uska patch Claude khud lagata hai. Ek chat me 7 items tak, har reply me ek. Jawab:
`markers/<slug>/patch.json`. Claude `content-marker-patch.mjs` se patch jaanch kar lagata hai aur dry-run harness
chalata hai. (Ye chhota mashini kaam hai: aap kahein to Claude khud kar deta hai.)

**COPY THIS**

``````text
JOB P4: FIX THE STEP MARKERS OF ONE DRY-RUN VISUAL (a small JSON patch)

ROLE AND GOAL
A Parikshaa coding problem has a dry-run visual: a player that runs the Python reference on a sample and shows one
frame per marked line. A line is marked by a comment at its end: "# viz: <step>" in Python, "// viz: <step>" in C++
and Java. Each step id may mark exactly ONE line in each of the three references, because a frame highlights one
line. The INPUT shows what the trace harness reported, each step's marked lines in ALL three references (the
harness names only one; the INPUT's "step markers on more than one line" list names the kind of fix), the visual and
its Hinglish text as they are now, the Python, C++ and Java references with line numbers ("NNN| " is the line number,
not part of the line), and the visible tests. You write a patch that fixes it. You change nothing else: no code, no
other comment, no caption wording except what the fix needs.

THE KINDS OF FIX
1. A step on 2 or more lines, the SAME number of lines in each of the three references (the INPUT says "fix kind 1";
   for example python 17, 19 · cpp 20, 22 · java 19, 21): keep the FIRST marked line of each reference as "S".
   Rename the marker on the second line to "S-2", the third to "S-3", in all three references. Then add a step "S-2"
   (and "S-3") to the visual's "steps", right after "S", with the same caption, focus, compare and when as "S", and
   the same new step in the Hinglish "steps" with the same Hinglish caption. The marked lines keep the same order in
   the three references.
1b. A step on 2 or more lines in some reference but on a DIFFERENT number of lines in another (the INPUT says "fix
   kind 1b"; for example python 27 · cpp 29, 31 · java 28, 30): do NOT add "S-2" (a reference with one line could not
   mark it, and code may not change). In each reference keep the marker on the FIRST marked line only, and delete it
   from every later marked line: "after" is the line without its " // viz: S" or " # viz: S" comment and without the
   spaces before it, so it ends where the code ends. "steps" do not change; the patch gives the arrays whole and
   unchanged, with line_edits doing the fix.
2. "this stdin is a hidden test; trace a sample": replace the visual's "input" with {"test": "samples-1"} (or
   "samples-2"), and change the alt text and any caption that names the old input's values so they describe the
   sample, in English and Hinglish. Work the new values out from the sample and the Python reference.
3. "end caption: $best is not known; only $out and $stdout": rewrite the end caption with only {join($out)} or
   {$stdout} (and plain words), in English and Hinglish, saying the same thing.
An item can need two kinds at once (two steps, or a step and a hidden input): do both in one patch.
Step ids: lowercase letters, digits and "-", at most 30 characters; at most 12 steps in a visual.

OUTPUT
### FILE: markers/<slug>/patch.json
{
  "slug": "<the problem slug>",
  "version": <the version now + 1>,
  "visuals": [ <the item's WHOLE new "visuals" array> ],
  "hi_visuals": [ <the WHOLE new translations["hi-Latn"].visuals array> ],
  "line_edits": [
    {"file": "<solutions/reference.py>", "line": <line number>, "before": "<the line exactly as it is now>",
     "after": "<the line exactly as it must become>"}
  ]
}
"before" and "after" are whole lines, every space kept. A visual or Hinglish array that does not change is still
given whole. No other keys. One patch per item, one item per reply.

EXAMPLE 1, fix kind 1 (real item prime-check-flag: we apply this patch ourselves, so it is not in your INPUTs; with
it the dry run builds 11 frames)
### FILE: markers/prime-check-flag/patch.json
`````json
{
  "slug": "prime-check-flag",
  "version": 2,
  "visuals": [
    {
      "id": "prime-flag-dry-run",
      "kind": "dry-run",
      "alt": "Dry run on the sample 49: the flag starts true, d goes from 2 to 7, none of 2 to 6 divides 49, at d = 7 the flag becomes false and the loop breaks, and NOT PRIME is printed.",
      "data": {
        "schema": "parikshaa.visual/trace@1",
        "input": {
          "test": "samples-1"
        },
        "watch": [
          "n",
          "d",
          "is_prime"
        ],
        "steps": {
          "read": {
            "caption": "Read the locker code: n = {n}.",
            "focus": {
              "layer": "vars",
              "at": "n"
            }
          },
          "flag": {
            "caption": "Before the loop, the flag is_prime = {is_prime}: no divisor found yet.",
            "focus": {
              "layer": "vars",
              "at": "is_prime"
            }
          },
          "try": {
            "caption": "Try d = {d}: does it divide n = {n}? The flag is still {is_prime}.",
            "focus": {
              "layer": "vars",
              "at": "d"
            }
          },
          "found": {
            "caption": "d = {d} divides n: the flag drops to {is_prime}, and we break.",
            "focus": {
              "layer": "vars",
              "at": "is_prime"
            }
          },
          "print": {
            "caption": "After the loop, the flag is {is_prime}, so print the answer.",
            "focus": {
              "layer": "out",
              "at": "0"
            }
          },
          "print-2": {
            "caption": "After the loop, the flag is {is_prime}, so print the answer.",
            "focus": {
              "layer": "out",
              "at": "0"
            }
          }
        },
        "end": {
          "caption": "Printed {join($out)}: the same as the expected output."
        },
        "view": [
          {
            "id": "vars",
            "layer": "vars",
            "names": [
              "n",
              "d",
              "is_prime"
            ]
          },
          {
            "id": "out",
            "layer": "output",
            "label": "output"
          }
        ],
        "frames": {
          "min": 3,
          "max": 12,
          "sample": "spread"
        },
        "code_sync": [
          "cpp",
          "java",
          "python"
        ]
      }
    }
  ],
  "hi_visuals": [
    {
      "id": "prime-flag-dry-run",
      "alt": "Sample 49 par dry run: flag true se shuru hota hai, d 2 se 7 tak jaata hai, 2 se 6 tak koi 49 ko divide nahi karta, d = 7 par flag false hota hai aur loop break hota hai, aur NOT PRIME chhapta hai.",
      "data": {
        "steps": {
          "read": {
            "caption": "Locker code padho: n = {n}."
          },
          "flag": {
            "caption": "Loop se pehle flag is_prime = {is_prime}: abhi tak koi divisor nahi mila."
          },
          "try": {
            "caption": "d = {d} try karo: kya ye n = {n} ko divide karta hai? Flag abhi bhi {is_prime} hai."
          },
          "found": {
            "caption": "d = {d}, n ko divide karta hai: flag {is_prime} ho jaata hai, aur hum break karte hain."
          },
          "print": {
            "caption": "Loop ke baad flag {is_prime} hai, to jawab chhapo."
          },
          "print-2": {
            "caption": "Loop ke baad flag {is_prime} hai, to jawab chhapo."
          }
        },
        "end": {
          "caption": "Chhapa {join($out)}: expected output jaisa hi."
        },
        "view": [
          {
            "id": "out",
            "label": "output"
          }
        ]
      }
    }
  ],
  "line_edits": [
    {
      "file": "solutions/reference.py",
      "line": 19,
      "before": "        print(\"NOT PRIME\")           # viz: print",
      "after": "        print(\"NOT PRIME\")           # viz: print-2"
    },
    {
      "file": "solutions/reference.cpp",
      "line": 22,
      "before": "        cout << \"NOT PRIME\\n\";                       // viz: print",
      "after": "        cout << \"NOT PRIME\\n\";                       // viz: print-2"
    },
    {
      "file": "solutions/reference.java",
      "line": 21,
      "before": "            System.out.println(\"NOT PRIME\");             // viz: print",
      "after": "            System.out.println(\"NOT PRIME\");             // viz: print-2"
    }
  ]
}
`````
SELF-CHECK: passed (1 file)

EXAMPLE 2, fix kind 2 (real item test-case-budget, whose visual traced a hidden test; with this patch the dry run
builds 6 frames on samples-1: 3 tests of sizes 100, 2000 and 5000)
### FILE: markers/test-case-budget/patch.json
`````json
{
  "slug": "test-case-budget",
  "version": 2,
  "visuals": [
    {
      "id": "budget-dry-run",
      "kind": "dry-run",
      "alt": "3 tests of sizes 100, 2000 and 5000. The total grows 10000, 4010000, 29010000, which is at most 10^8, so the verdict is YES.",
      "data": {
        "schema": "parikshaa.visual/trace@1",
        "input": {
          "test": "samples-1"
        },
        "watch": [
          "n",
          "total",
          "verdict"
        ],
        "steps": {
          "start": {
            "caption": "Start with total = {total} steps.",
            "focus": {
              "layer": "vars",
              "at": "total"
            }
          },
          "add": {
            "caption": "A test of size {n} costs {n * n} steps, so total = {total}.",
            "focus": {
              "layer": "vars",
              "at": "total"
            }
          },
          "verdict": {
            "caption": "total = {total} against the budget 100000000: {verdict}.",
            "focus": {
              "layer": "vars",
              "at": "verdict"
            }
          }
        },
        "end": {
          "caption": "Printed the total and the verdict on 2 lines."
        },
        "view": [
          {
            "id": "vars",
            "layer": "vars",
            "names": [
              "n",
              "total",
              "verdict"
            ]
          },
          {
            "id": "printed",
            "layer": "output"
          }
        ],
        "frames": {
          "min": 5,
          "max": 12,
          "sample": "spread"
        },
        "code_sync": [
          "cpp",
          "java",
          "python"
        ]
      }
    }
  ],
  "hi_visuals": [
    {
      "id": "budget-dry-run",
      "alt": "Size 100, 2000 aur 5000 ke 3 tests. Total badhta hai 10000, 4010000, 29010000, jo 10^8 se zyada nahi hai, isliye faisla YES.",
      "data": {
        "steps": {
          "start": {
            "caption": "Shuru me total = {total} kadam."
          },
          "add": {
            "caption": "Size {n} ka test {n * n} kadam leta hai, to total = {total}."
          },
          "verdict": {
            "caption": "total = {total}, budget 100000000 ke saamne: {verdict}."
          }
        },
        "end": {
          "caption": "Total aur faisla 2 lines me print hue."
        }
      }
    }
  ],
  "line_edits": []
}
`````
SELF-CHECK: passed (1 file)

EXAMPLE 3, fix kind 3 (real item longest-simple-path-grid; only the changed lines are shown here, your patch gives
both arrays whole and "line_edits": [])
  visuals[0].data.end.caption, before:  "The search is over and prints {$best}: the same as the expected output."
                               after:   "The search is over and prints {join($out)}: the same as the expected output."
  hi_visuals[0].data.end.caption, before: "Search khatam aur {$best} print hota hai: expected output jaisa hi."
                                  after:  "Search khatam aur {join($out)} print hota hai: expected output jaisa hi."

FIX KIND 1b, what the line edits look like (real item armstrong-number-check: print is on python 27, cpp 29 and 31,
java 28 and 30; "steps" stay as they are, and the dry run then builds 8 frames)
    {"file": "solutions/reference.cpp", "line": 31,
     "before": "        cout << \"NO\\n\";             // viz: print", "after": "        cout << \"NO\\n\";"},
    {"file": "solutions/reference.java", "line": 30,
     "before": "            System.out.println(\"NO\");       // viz: print", "after": "            System.out.println(\"NO\");"}

SELF-CHECK BEFORE EACH REPLY
[ ] After the patch, every step id marks exactly one line in each of the Python, C++ and Java references (fix kind
    1b: the first line in each, the others without a marker), and every marker has a step in "steps" (English and
    Hinglish).
[ ] Each "before" is copied exactly from the INPUT's numbered line (without the "NNN| " prefix); "after" changes only
    the marker (renamed, or deleted with the spaces before it); no "after" ends with a space.
[ ] The new steps copy the old step's caption, focus, compare and when; the Hinglish caption fills the same {…}
    values as the English.
[ ] A traced input is a visible test (samples-1, samples-2), never a hidden one.
[ ] version is the INPUT's version + 1; the JSON parses.
``````

**INPUT** (Claude ka packet: poori `.txt` file. Dhaancha:)

``````text
INPUT FOR P4 (dry-run marker fix) · problem <slug>
where: <stage> · chapter <chapter> · version now: <n> (the patch says <n + 1>)
what the trace harness says (it names one reference; the lines below cover all three):
- visual <id>: step <S> is marked on lines <a>, <b> of the cpp reference; ...
the step markers on more than one line, in each reference (line numbers as in the numbered files below):
- step <S>: python <lines> · cpp <lines> · java <lines> (fix kind 1: the same number of lines in each reference | fix kind 1b: ...)

== visuals (item.json, as it is now) ==
== translations["hi-Latn"].visuals (as it is now) ==
== solutions/reference.py (python reference; "NNN| " is the line number, not part of the line) ==
== solutions/reference.cpp (cpp reference; ...) ==
== solutions/reference.java (java reference; ...) ==
== the visible tests (a dry run may trace only these: samples-1, samples-2, ...) ==
``````

### P5. Aptitude MCQ set (quant, logical, verbal)

Owner: ek chat me ek topic ke 50 tak sawaal, har reply me 10. Jawab: `mcq/<slug>/item.json`. Quant me har sawaal ke
saath ek chhota Python "solver" hota hai jo jawab khud nikaalta hai; Claude use chala kar jaanchta hai.

**COPY THIS**

``````text
JOB P5: APTITUDE QUESTIONS (quant, logical reasoning, verbal), one JSON file per question

ROLE AND GOAL
You write aptitude questions for Indian placement tests (service companies, product companies, campus drives): the
kind a prepared student solves in 1 to 2 minutes. Each has 4 options, one right, a worked explanation in 4 fixed
parts, the mistake behind each wrong option, and, for quant and computable logic, a small Python solver that
computes the right answer so our gate can check the key.

OUTPUT
One file per question: ### FILE: mcq/<slug>/item.json
10 questions per reply; "NEXT: questions <n> to <m>" after each reply but the last; SELF-CHECK at the end.

THE ITEM (JSON, schema "parikshaa.content/mcq@1"); fields in this order, no other fields:
- "schema": "parikshaa.content/mcq@1"
- "slug": "apt-<quant|logical|verbal>-<topic>-<2-digit number>", e.g. "apt-quant-percentages-07" (the INPUT gives
  the topic and the first number; the number runs on across the batch). Lowercase, digits, "-"; never reused. The
  two examples below are older starter-pack items with story slugs: yours always follow this pattern.
- "version": 1 · "title": 3 to 160 characters, unique · "tier": "public" · "text_language": "en"
- "difficulty": "easy" | "medium" | "hard" (the INPUT's mix)
- "section": "aptitude-quant" | "aptitude-logical" | "aptitude-verbal"
- "topic": the INPUT's topic label, e.g. "percentages", "time-and-work", "seating-arrangement",
  "reading-comprehension" (lowercase letters, digits, "-").
- "tags": {"topics": [the topic], "patterns": [up to 8 labels, e.g. "work-rate", "circular"]}
- "authoring": {"author": "<the INPUT's author>", "generated_with": "ai", "originality": "<one sentence, 20+
  characters>", "review": {"state": "draft"}}
- "variants" (quant only, when the INPUT says variants: yes): {"params": [1 to 6 {"name": "a" (lowercase, digits,
  "_"), "description": "..."}], "sets": [3 to 5 objects, each giving every param a value]}. sets[0] is the version
  shown by default. Every number that changes is written {{name}} in the stem, options and explanation.
- "kind": "mcq", or "numeric" for a typed number (only when the INPUT asks for numeric questions). A numeric item
  has NO "options", "correct" or "distractors"; right after "stem" (and "passage") come "answer" (a number, the right
  value for sets[0] when there are variants), "tolerance" (0 for an exact whole number; for a rounded answer, half a
  unit of its last digit, e.g. 0.005 for 2 decimals) and "unit" (a short word: "rupees", "days", "km/h"; leave it
  out when the answer has no unit); its "### Check" names the 1 or 2 most common wrong results and the mistake behind each, in place of the
  wrong options.
- "stem": the question in Markdown; an Indian everyday story; every number as digits.
- "passage" (verbal reading comprehension only): {"id": "<a-z0-9- id shared by the 3 to 5 questions on it>",
  "title": "<short>", "text": "<120 to 250 words of our own>"}. Every question on the passage repeats the same
  passage object.
- "options": EXACTLY 4 different strings, the same form (all with the same unit, all similar length), numbers in
  ascending order. Never "all of the above" or "none of the above".
- "correct": index 0 to 3 of the right option. Over a batch, spread the right answers evenly over 0, 1, 2, 3.
- "explanation": Markdown with EXACTLY these four ### headings in this order and no other ### heading:
  ### Understand (what is asked, what is given) · ### Plan (the concept or formula; when a shortcut works) ·
  ### Solve (numbered steps, every number shown) · ### Check (units, a rough estimate, and why each wrong option is
  wrong). 120 to 300 words.
- "distractors": one {"option": <index>, "mistake": "<the mistake that leads to it>"} for each wrong option.
- "shortcut" (optional): a faster honest way, one or two lines, in words with the maths inside them ("Use the
  weighted average of the two rates: 0.45 × 25 + 0.55 × 10 = 16.75%."), never a bare formula (its Hinglish must be
  words too).
- "time_target_sec": what a prepared student needs: quant 60–120, logical 45–150, verbal 30–90.
- "solver": REQUIRED for aptitude-quant, for any item with variants, and for logical items that can be computed
  (series, arrangements, blood relations, calendars). Python 3 as one JSON string (new lines as \n). It reads a JSON
  object from standard input ({} when there are no variants; the set's values otherwise), COMPUTES the answer (never
  prints a constant), and prints one line: {"answer": "<the right option's EXACT English text>"} or, for a numeric
  item, {"answer": <number>}. With variants it also prints "values": {"<name>": ...} for every other {{name}} the
  stem, options or explanation use. Standard library only.
- "revision_card": {"front": 5 to 300 characters, "back": 5 to 1200}
- "seo": {"title": 10 to 60 characters, "description": 120 to 155 characters, "keywords": [4 to 8 phrases, no comma
  inside a phrase, none twice]}: plain English only.
- "translations": {"hi-Latn": {"title", "stem", "passage" (if any: the same id, Hinglish title and text), "options"
  (same order and count; numbers and names unchanged), "unit" (numeric only), "explanation" (with EXACTLY the
  headings ### Samjho · ### Plan · ### Hal · ### Jaancho), "distractors" (matched by option), "shortcut" (if any),
  "revision_card"}}. The same {{placeholders}}, numbers and `inline code` as the English. Every one of these fields
  is really in Hinglish, the shortcut too: "Dono rates ka weighted average lo: 0.45 × 25 + 0.55 × 10 = 16.75%." A
  field sent unchanged fails as "not translated" once it is long enough.
Leave out: placement (Claude adds it), images, media, reserved.

RULES THE VALIDATOR CHECKS (with the error it gives)
- "explanation: ### headings must be Understand, Plan, Solve, Check; found ..." (Hinglish: Samjho, Plan, Hal, Jaancho)
- "solver: required for quant items and for items with variants"; "the solver says \"24 days\", the key is \"21 days\""; with
  variants every set is checked, and the 4 options must stay different in every set.
- "correct is past the last option"; "distractors: option N is not a wrong option"; schema: 4 to 5 options, no
  duplicates, no extra fields.
- "variants.sets[1] must give exactly a, b, k"; "variant parameter x is never used as {{x}}" (warning).
- "a numeric question needs answer"; "an mcq needs options and correct".
- Twin: "the numbers differ from the item's" (stem and options), "translations.hi-Latn.shortcut: not translated: 100%
  the same words as the item's text" (a formula sent unchanged), "Devanagari".
- Duplicate: a title and stem 85% the same as another question fails, in each language: vary the stories, names and
  numbers; never template 10 questions on one sentence.

EXAMPLE 1 (quant with variants and a solver; validated, and the solver run on all 4 sets)
### FILE: mcq/apt-quant-two-tailors/item.json
`````json
{
  "schema": "parikshaa.content/mcq@1",
  "slug": "apt-quant-two-tailors",
  "version": 1,
  "title": "Two tailors on one order",
  "tier": "public",
  "text_language": "en",
  "difficulty": "medium",
  "section": "aptitude-quant",
  "topic": "time-and-work",
  "tags": { "topics": ["time-and-work"], "patterns": ["work-rate"] },
  "authoring": {
    "author": "Parikshaa content team",
    "generated_with": "ai",
    "originality": "Written for Parikshaa: own numbers, story and explanation; no text from any question bank.",
    "review": { "state": "draft" }
  },
  "variants": {
    "params": [
      { "name": "a", "description": "days the first tailor takes alone" },
      { "name": "b", "description": "days the second tailor takes alone" },
      { "name": "k", "description": "days the first tailor works before leaving" }
    ],
    "sets": [
      { "a": 12, "b": 18, "k": 3 },
      { "a": 10, "b": 15, "k": 4 },
      { "a": 20, "b": 30, "k": 6 },
      { "a": 9, "b": 18, "k": 3 }
    ]
  },
  "kind": "mcq",
  "stem": "Meena can stitch a school's uniform order alone in {{a}} days; Farhan can do it alone in {{b}} days. They start together. After {{k}} days Meena leaves for a wedding, and Farhan finishes the rest alone. How many days does the whole order take?",
  "options": ["{{o1}}", "{{o2}}", "{{o3}}", "{{o4}}"],
  "correct": 0,
  "explanation": "### Understand\nWe need the total days from start to finish: the {{k}} days together plus Farhan's days alone.\n\n### Plan\nUse work per day. Take the whole order as LCM({{a}}, {{b}}) = {{w}} units, so Meena does {{ra}} units a day and Farhan {{rb}}.\n\n### Solve\n1. Together for {{k}} days: {{k}} × ({{ra}} + {{rb}}) = {{done}} units.\n2. Left: {{w}} − {{done}} = {{left}} units.\n3. Farhan alone: {{left}} ÷ {{rb}} = {{alone}} days.\n4. Total: {{k}} + {{alone}} = **{{o1}}**.\n\n### Check\nWorking together they would need {{w}} ÷ ({{ra}} + {{rb}}) = {{together}} days, and alone Farhan needs {{b}}, so the answer must lie between them. {{o2}} counts only Farhan's days alone; {{o3}} assumes Meena leaves after {{k}} days but forgets the work she did; {{o4}} averages the two times.",
  "distractors": [
    { "option": 1, "mistake": "gave only the days Farhan works alone, not the total" },
    { "option": 2, "mistake": "ignored the work Meena did before leaving" },
    { "option": 3, "mistake": "averaged the two single-worker times" }
  ],
  "shortcut": "Total = k + (1 − k(1/a + 1/b)) · b.",
  "time_target_sec": 90,
  "solver": "import json, sys\nfrom fractions import Fraction as F\nfrom math import lcm\np = json.load(sys.stdin)\na, b, k = p[\"a\"], p[\"b\"], p[\"k\"]\nw = lcm(a, b); ra, rb = w // a, w // b\ndone = k * (ra + rb); left = w - done\nalone = F(left, rb)\nfmt = lambda x: (str(x.numerator) if x.denominator == 1 else f\"{float(x):g}\") + \" days\"\ntotal = k + alone\nopts = [fmt(total), fmt(alone), fmt(F(k) + b), fmt(F(a + b, 2))]\nprint(json.dumps({\"answer\": opts[0], \"values\": {\"o1\": opts[0], \"o2\": opts[1], \"o3\": opts[2], \"o4\": opts[3], \"w\": w, \"ra\": ra, \"rb\": rb, \"done\": done, \"left\": left, \"alone\": fmt(alone)[:-5], \"together\": f\"{float(F(w, ra + rb)):g}\"}}))\n",
  "revision_card": {
    "front": "Two workers start together, one leaves after k days: total time?",
    "back": "Work = LCM units. Done together = k(ra + rb). Rest ÷ the stayer's rate. Add k."
  },
  "seo": {
    "title": "Time and work: two tailors, one leaves early",
    "description": "Solve a time and work question where two tailors start together and one leaves after a few days, using LCM units and a quick check.",
    "keywords": ["time and work", "work rate aptitude", "lcm method", "placement aptitude quant"]
  },
  "translations": {
    "hi-Latn": {
      "title": "Ek order par do darzi",
      "stem": "Meena ek school ki uniform ka order akele {{a}} din me sil sakti hai; Farhan akele {{b}} din me. Dono saath me shuru karte hain. {{k}} din baad Meena ek shaadi me chali jaati hai, aur baaki kaam Farhan akele poora karta hai. Poore order me kitne din lagte hain?",
      "options": ["{{o1}}", "{{o2}}", "{{o3}}", "{{o4}}"],
      "explanation": "### Samjho\nHume shuru se khatam tak ke kul din chahiye: saath wale {{k}} din aur Farhan ke akele wale din.\n\n### Plan\nRoz ka kaam lo. Poore order ko LCM({{a}}, {{b}}) = {{w}} units maano, to Meena roz {{ra}} units karti hai aur Farhan {{rb}}.\n\n### Hal\n1. {{k}} din saath me: {{k}} × ({{ra}} + {{rb}}) = {{done}} units.\n2. Bacha: {{w}} − {{done}} = {{left}} units.\n3. Farhan akele: {{left}} ÷ {{rb}} = {{alone}} din.\n4. Kul: {{k}} + {{alone}} = **{{o1}}**.\n\n### Jaancho\nDono saath kaam karte to {{w}} ÷ ({{ra}} + {{rb}}) = {{together}} din lagte, aur Farhan akele {{b}} din leta hai, to jawab in dono ke beech hona chahiye. {{o2}} sirf Farhan ke akele wale din ginta hai; {{o3}} maanta hai ki Meena {{k}} din baad gayi par uska kiya kaam bhool jaata hai; {{o4}} dono akele wale samay ka average leta hai.",
      "distractors": [
        { "option": 1, "mistake": "sirf Farhan ke akele wale din diye, kul din nahi" },
        { "option": 2, "mistake": "jaane se pehle Meena ka kiya kaam ginti me nahi liya" },
        { "option": 3, "mistake": "do akele kaam karne walon ke samay ka average le liya" }
      ],
      "shortcut": "Kul din = k + (1 − k(1/a + 1/b)) · b.",
      "revision_card": {
        "front": "Do log saath shuru karte hain, ek k din baad chala jaata hai: kul samay?",
        "back": "Kaam = LCM units. Saath me hua = k(ra + rb). Bacha ÷ rukne wale ki speed. Phir k jodo."
      }
    }
  }
}
`````

EXAMPLE 2 (logical, no variants, a solver that searches every arrangement; validated)
### FILE: mcq/apt-logical-circular-seating/item.json
`````json
{
  "schema": "parikshaa.content/mcq@1",
  "slug": "apt-logical-circular-seating",
  "version": 1,
  "title": "Six friends at a round table",
  "tier": "public",
  "text_language": "en",
  "difficulty": "medium",
  "section": "aptitude-logical",
  "topic": "seating-arrangement",
  "tags": {
    "topics": [
      "seating-arrangement"
    ],
    "patterns": [
      "circular"
    ]
  },
  "authoring": {
    "author": "Parikshaa content team",
    "generated_with": "ai",
    "originality": "Written for Parikshaa: own names, clues and explanation; no text from any question bank.",
    "review": {
      "state": "draft"
    }
  },
  "kind": "mcq",
  "stem": "Six friends, Anil, Bina, Chetan, Divya, Esha and Farooq, sit around a round table, all facing the centre.\n\n- Anil sits second to the right of Divya.\n- Bina is not next to Divya.\n- Chetan sits opposite Anil.\n- Esha sits immediately to the left of Chetan.\n\nWho sits immediately to the right of Anil?",
  "options": [
    "Bina",
    "Divya",
    "Esha",
    "Farooq"
  ],
  "correct": 0,
  "explanation": "### Understand\nA round table of six, everyone facing the centre. Four clues fix the order up to rotation; we need Anil's right-hand neighbour.\n\n### Plan\nDraw the table from above and number the seats clockwise 0–5, Divya at seat 0. For a person facing the centre, **right is counter-clockwise on the drawing** (seat − 1) and left is clockwise (seat + 1). Place the people the clues pin, then fill the rest.\n\n### Solve\n1. Anil is second to the right of Divya: 0 − 2 → seat 4.\n2. Chetan sits opposite Anil: 4 + 3 → seat 1.\n3. Esha is immediately left of Chetan: 1 + 1 → seat 2.\n4. Seats 3 and 5 remain. Seat 5 is next to Divya, and Bina is not, so Bina takes seat 3 and Farooq seat 5.\n5. Anil's right is seat 4 − 1 = seat 3: **Bina**.\n\n### Check\nEvery clue holds, and the solver finds no other arrangement. Farooq is Anil's **left**: the answer you get by flipping right and left. Divya and Esha are each two seats from Anil, not next to him.",
  "distractors": [
    {
      "option": 1,
      "mistake": "Divya is two seats from Anil, not next to him"
    },
    {
      "option": 2,
      "mistake": "Esha is two seats from Anil, beside Chetan"
    },
    {
      "option": 3,
      "mistake": "flipped right and left for people facing the centre (Farooq is on Anil's left)"
    }
  ],
  "time_target_sec": 150,
  "solver": "import json, sys\nfrom itertools import permutations\njson.load(sys.stdin)\nnames = [\"Anil\", \"Bina\", \"Chetan\", \"Divya\", \"Esha\", \"Farooq\"]\nfound = set()\nfor rest in permutations([n for n in names if n != \"Divya\"]):\n    seat = {\"Divya\": 0}\n    for i, n in enumerate(rest):\n        seat[n] = i + 1\n    right = lambda s, k=1: (s - k) % 6\n    left = lambda s, k=1: (s + k) % 6\n    if seat[\"Anil\"] != right(seat[\"Divya\"], 2): continue\n    if (seat[\"Bina\"] - seat[\"Divya\"]) % 6 in (1, 5): continue\n    if (seat[\"Chetan\"] - seat[\"Anil\"]) % 6 != 3: continue\n    if seat[\"Esha\"] != left(seat[\"Chetan\"]): continue\n    who = {v: k for k, v in seat.items()}\n    found.add(who[right(seat[\"Anil\"])])\nassert len(found) == 1, found\nprint(json.dumps({\"answer\": found.pop()}))\n",
  "revision_card": {
    "front": "Circular seating, facing the centre: which way is right?",
    "back": "Draw it. Facing the centre, your right is counter-clockwise on the drawing. Fix one person, place the pinned ones, fill the rest, check every clue."
  },
  "seo": {
    "title": "Circular seating aptitude: six friends at a round table",
    "description": "A circular seating arrangement question for placement tests: place six friends from four clues and learn which way right is when everyone faces the centre.",
    "keywords": [
      "circular seating arrangement",
      "logical reasoning aptitude",
      "seating arrangement questions",
      "placement aptitude test"
    ]
  },
  "translations": {
    "hi-Latn": {
      "title": "Gol table par chhe dost",
      "stem": "Chhe dost, Anil, Bina, Chetan, Divya, Esha aur Farooq, ek gol table ke chaaron taraf baithe hain, sabka muh beech ki taraf hai.\n\n- Anil, Divya ke daayein se doosri seat par hai.\n- Bina, Divya ke bagal me nahi hai.\n- Chetan, Anil ke theek saamne hai.\n- Esha, Chetan ke theek baayein hai.\n\nAnil ke theek daayein kaun baitha hai?",
      "options": [
        "Bina",
        "Divya",
        "Esha",
        "Farooq"
      ],
      "explanation": "### Samjho\nChhe logon ki gol table, sabka muh beech ki taraf. Chaar clues order ko ghumaav tak tay kar dete hain; hume Anil ka daayein wala padosi chahiye.\n\n### Plan\nTable ko upar se banao aur seats ko clockwise 0–5 number do, Divya seat 0 par. Beech ki taraf muh wale insaan ke liye **drawing par daayan matlab counter-clockwise** (seat − 1) aur baayan matlab clockwise (seat + 1). Pehle clues se tay log rakho, phir baaki bharo.\n\n### Hal\n1. Anil, Divya ke daayein se doosri seat par: 0 − 2 → seat 4.\n2. Chetan, Anil ke saamne: 4 + 3 → seat 1.\n3. Esha, Chetan ke theek baayein: 1 + 1 → seat 2.\n4. Seat 3 aur 5 bachi. Seat 5 Divya ke bagal me hai, aur Bina wahan nahi ho sakti, to Bina seat 3 par aur Farooq seat 5 par.\n5. Anil ka daayan seat 4 − 1 = seat 3 hai: **Bina**.\n\n### Jaancho\nHar clue sahi baithta hai, aur solver ko koi doosri arrangement nahi milti. Farooq Anil ke **baayein** hai: daayan aur baayan ulta karne par yahi jawab aata hai. Divya aur Esha dono Anil se do seat door hain, uske bagal me nahi.",
      "distractors": [
        {
          "option": 1,
          "mistake": "Divya, Anil se do seat door hai, bagal me nahi"
        },
        {
          "option": 2,
          "mistake": "Esha, Anil se do seat door hai, Chetan ke bagal me"
        },
        {
          "option": 3,
          "mistake": "beech ki taraf muh walon ke liye daayan aur baayan ulta kar diya (Farooq Anil ke baayein hai)"
        }
      ],
      "revision_card": {
        "front": "Gol table, muh beech ki taraf: daayan kis taraf hai?",
        "back": "Drawing banao. Muh beech ki taraf ho to tumhara daayan drawing par counter-clockwise hai. Ek insaan ko fix karo, tay log rakho, baaki bharo, har clue jaancho."
      }
    }
  }
}
`````
SELF-CHECK: passed (2 files)

SELF-CHECK BEFORE EACH REPLY
[ ] One mcq/<slug>/item.json per question; JSON parses; slugs "apt-<section>-<topic>-NN", unique, numbered on from
    the INPUT's first number.
[ ] 4 different options of the same form; one right; right answers spread over the batch; a distractor per wrong one.
    A numeric item: answer, tolerance (and unit) after the stem, no options, correct or distractors.
[ ] Every Hinglish field is Hinglish words, the shortcut too: no field copied unchanged, not even a formula.
[ ] Explanation: exactly ### Understand, ### Plan, ### Solve, ### Check (Hinglish ### Samjho, ### Plan, ### Hal,
    ### Jaancho); 120–300 words; every number shown.
[ ] Solver present where required; run it in your head: it prints the exact English text of the right option for
    every variant set, and the options stay different in every set.
[ ] seo fields within their lengths, plain English.
[ ] Hinglish twin complete; same numbers, placeholders and option order; Roman letters only.
``````

**INPUT** (aap bharo)

``````text
INPUT FOR P5
section: aptitude-quant            (aptitude-logical | aptitude-verbal)
topic: percentages                 (one label; the topic list is below)
count: 10
first number: 01                   (slugs apt-quant-percentages-01, -02, ...)
difficulty mix: easy 3, medium 5, hard 2
variants: yes for 4 of them        (quant only; no for logical and verbal)
kind: mcq                          (or: 2 of them numeric)
author: Parikshaa content team
already written on this topic (do not repeat an idea): <slug: one line, ...>
``````

Topic labels (INPUT ke `topic` ke liye, CONTENT-CATALOG aur placement tests ke hisaab se):

- **Quant:** `percentages`, `profit-and-loss`, `simple-and-compound-interest`, `ratio-and-proportion`, `averages`,
  `mixtures-and-alligation`, `time-and-work`, `pipes-and-cisterns`, `time-speed-distance`, `trains`,
  `boats-and-streams`, `ages`, `number-system`, `hcf-and-lcm`, `permutations-and-combinations`, `probability`,
  `data-interpretation`, `mensuration`.
- **Logical:** `number-series`, `letter-series`, `coding-decoding`, `blood-relations`, `direction-sense`,
  `seating-arrangement`, `puzzles`, `syllogism`, `statements-and-conclusions`, `calendars`, `clocks`,
  `data-sufficiency`, `input-output`.
- **Verbal:** `reading-comprehension`, `sentence-correction`, `fill-in-the-blanks`, `para-jumbles`,
  `synonyms-and-antonyms`, `error-spotting`.

### P6. Naya DSA problem (S6–S12 chapter ka, ya S0–S3 checkpoint ka)

Owner: har problem ka **naya chat**: P0, phir ye box, phir INPUT. INPUT do tarah ka:

- **S6–S12 chapter ka problem:** [CHAPTER-CARDS-S6-S12.md](../../content/briefs/CHAPTER-CARDS-S6-S12.md) se chapter ka
  poora block, uske neeche "PROBLEM TO WRITE" (P6b ki plan file se us problem ki line).
- **Checkpoint ka problem (S0–S3, 78):** neeche ka CHECKPOINT INPUT box, bhar kar.

Jawab: `problems/<slug>/` folder ki ~21 files, 5–10 replies me. Ye sabse bhaari kaam hai: pehle 2–3 problems ka pilot
Claude se jaanchwa lo.

**COPY THIS**

``````text
JOB P6: ONE NEW CODING PROBLEM, COMPLETE (statement, tests, five reference solutions, starters, dry run, editorial)

ROLE AND GOAL
You write one original coding problem for Parikshaa's DSA + competitive programming course, as a complete package
our judge can run: the statement in English and Hinglish, reference solutions in five languages that agree on every
test, a slow brute force, wrong solutions that the tests must catch, starters, a test generator and an input
validator, a test plan, a traced dry-run visual, hints, and a long editorial in English and Hinglish. The INPUT gives
the chapter card (stage, module, placement, levels, rating band, the chapter's topics, related candidates) and the
problem to write (its level, position, rung, idea, slug if planned), or a checkpoint card.

OUTPUT: THE PROBLEM FOLDER, over several replies (paths exactly like this)
Reply 1: ### FILE: problems/<slug>/item.json
         ### FILE: problems/<slug>/statement.md
         ### FILE: problems/<slug>/statement.hg.md
         NEXT: solutions and starters
Reply 2: ### FILE: problems/<slug>/solutions/reference.py      (then reference.cpp, reference.java, reference.c,
         reference.js, brute.py, and 2 or 3 wrong solutions named wrong-<what>.<py|cpp|java>)
         ### FILE: problems/<slug>/starters/starter.py           (then starter.cpp, starter.java, starter.c, starter.js)
         NEXT: generator and validator
Reply 3: ### FILE: problems/<slug>/gen.py
         ### FILE: problems/<slug>/validator.py
         NEXT: editorial.md
Reply 4+: ### FILE: problems/<slug>/editorial.md      (in parts if long; NO front matter here)
Then:    ### FILE: problems/<slug>/editorial.hg.md   (in parts if long), then SELF-CHECK.
item.json points at the other files with {"$file": "<path relative to item.json>"}; every file it names must come.
PLAN BEFORE REPLY 1 (silently): item.json comes first and fixes names the later files must keep. Decide now the slug,
the file name and the mistake of each wrong solution, gen.py's arguments and modes (and so every "args" entry), the
visual's step ids and which line of each reference each one marks, and the samples with their outputs. If a later
reply must change item.json after all, send the whole item.json again in that reply.

====================================================================
A. item.json (schema "parikshaa.content/dsa-problem@1"); these fields, in this order, no others
====================================================================
- "schema": "parikshaa.content/dsa-problem@1"
- "slug": from the INPUT, or your own from the problem's story (not the chapter): lowercase letters, digits, "-",
  2 to 80 characters, e.g. "metro-gate-rush". A checkpoint problem's slug starts with the INPUT's prefix
  ("chk-s1-..."). It never changes later.
- "version": 1
- "title": 3 to 160 characters, the story's name ("K-th lightest parcel"), unique in the course.
- "tier": "public" · "text_language": "en"
- "difficulty" and "level": L0 and L1 go with "easy", L2 with "medium", L3 and L4 with "hard" (any other pair fails).
- "rating": an integer from the card's rating band (800 to 3500), e.g. 1400.
- "tags": {"topics": [1 to 8 labels, e.g. "binary-tree", "bfs"], "patterns": [up to 8, e.g. "level-order"],
  "extra": [up to 10, e.g. the stage "s6"]}. Labels: lowercase letters, digits, "+", "#", ".", "-". No "companies".
- "authoring": {"author": "<the INPUT's author>", "generated_with": "ai", "originality": "<1 or 2 sentences, 20+
  characters: our own story, statement, tests, solutions and editorial>", "review": {"state": "draft"}}
- "placement": [{"track": "dsa-cp", "module": "<the card's placement.module, exactly>", "position": <the INPUT's
  position>}]. A CHECKPOINT problem has NO placement (it never shows in practice lists).
- "statement": {"$file": "statement.md"}
- "input_format", "output_format", "constraints": Markdown strings (below).
- "constraints_structured": one entry per input variable: {"name": "n", "type": "int" | "int64" | "float" |
  "string" | "char" | "bool", "min": <number>, "max": <number>, "note": "<optional>"}. "int64" when a value can pass
  2147483647. The same bounds as "constraints". A limit the constraints name that is not read directly (n when the
  input gives m = 2n + 1 values, a tree's height) gets an entry too, with a "note" saying how it follows.
- "statement_rules": {"output_when_empty": "<required: what to print when the result is empty, or why it never is>",
  and when they apply "case", "ties", "no_answer", "multiple_answers", "floating"}. Each rule is ALSO said in the
  statement or the formats.
- "languages": ["c", "cpp", "java", "python", "javascript"]
- "starters": {"python": {"$file": "starters/starter.py"}, "cpp": ..., "java": ..., "c": ..., "javascript": ...}
- "solutions": the 5 references, the brute and the wrong ones (at least 8 entries in all):
  {"role": "reference", "lang": "python", "src": {"$file": "solutions/reference.py"}} ... for python, cpp, java, c,
  javascript; {"role": "brute", "lang": "python", "src": {"$file": "solutions/brute.py"}};
  {"role": "wrong", "lang": "cpp", "src": {"$file": "solutions/wrong-int-overflow.cpp"}, "expect": "WA",
  "why": "<the mistake, 5+ characters>"} for each wrong one.
- "generators": [{"name": "gen", "lang": "python", "src": {"$file": "gen.py"}, "params": ["seed", "n", ...]}]
- "validator": {"lang": "python", "src": {"$file": "validator.py"}}
- "test_plan": the groups (section D).
- "checker": {"kind": "exact"} (default), or "tokens" (whitespace-insensitive), "unordered" (lines in any order),
  {"kind": "numbers", "tolerance": 1e-6} (real numbers), or {"kind": "custom", "source": "<Python 3 checker run as
  checker.py input expected output; exit 0 accepts>"} when many answers are right.
- "limits": {"time_ms": {"c": ..., "cpp": ..., "java": ..., "python": ..., "javascript": ...}, "memory_mb": 256}.
  You cannot time your programs, so write these defaults: {"c": 1000, "cpp": 1000, "java": 2000, "python": 3000,
  "javascript": 2000}, as the example has. Raise them only when your Python reference needs more than about 10^7
  simple steps on the largest test (then python up to 10000). Our runner times the references and we set the final
  limits (C and C++ about 4 times the slowest reference, Java 2 times C++, Python and JavaScript 3 times C++; each
  100 to 10000).
- "hints": exactly 3 strings, each 10 to 600 characters, no code blocks: 1) what to notice, 2) which tool or
  structure, 3) the key step of the optimal idea.
- "approaches": 2 to 4 entries {"name": "brute" | "better" | "optimal", "time": "O(...)", "space": "O(...)",
  "summary": "<20 to 600 characters>"}. Always a brute and an optimal; "better" only if real.
- "editorial": {"$file": "editorial.md"}
- "editorial_length": {"form": "long", "target_words": <L0 3000 · L1 5500 · L2 9500 · L3, L4 11000>}
- "visuals": [one dry-run visual] (section F)
- "revision_card": {"front": "<a question, 5 to 300 characters>", "back": "<the answer in about 3 lines, up to 1200>"}
- "related": 2 to 4 slugs from the INPUT (the card's related candidates or other problems of this chapter); never
  invent a slug.
- "expected_from": "cpp" ONLY for an L3 or L4 problem whose Python reference cannot finish the largest tests in time
  (the Python reference is still required and still makes the outputs for now, so size the tests for Python).
- "reserved": true ONLY for a checkpoint problem.
- "glossary" (when the INPUT asks): [{"term": "<1 to 60 characters>", "meaning": "<3 to 400 characters, plain
  English>"}], at most 30, each term once.
- "seo": {"title": "<10 to 60 characters>", "description": "<120 to 155 characters>", "keywords": [4 to 8 phrases,
  no comma inside a phrase, none twice]}: plain English only. (A checkpoint problem has no seo.)
- "translations": {"hi-Latn": { "title", "statement": {"$file": "statement.hg.md"}, "input_format",
  "output_format", "constraints", "statement_rules" (each rule the item has), "hints" (all 3, in order),
  "approaches" ([{"name", "summary"}] for each approach, matched by name), "editorial": {"$file":
  "editorial.hg.md"}, "test_plan": [{"group": "samples", "tests": [{"explanation": "..."}, ...]}] (one entry per
  sample, in order), "visuals": [{"id", "alt", "data": {"steps": {"<id>": {"caption": "..."}}, "end": {"caption":
  "..."}}}], "revision_card", "glossary" (if any: [{"term" unchanged, "meaning"}]) }}.

====================================================================
B. THE STATEMENT, FORMATS AND CONSTRAINTS
====================================================================
- statement.md: our own Indian everyday story in 3 to 6 short sentences, then the task in one bold sentence, then one
  short paragraph for each rule that needs saying (the format details, ties, the empty or no-answer case). Name the
  function the learner fills (from the starter) when the starter has one. Every rule of statement_rules said plainly.
  No example block: the samples come from the test plan. (The example statement below follows this shape.)
- input_format / output_format: line by line, every variable in `backticks`, what to print when there is no answer
  or the result is empty, ties, case.
- constraints: a Markdown list, "- `1 ≤ n ≤ 10^5`", one line per variable. Choose maxima so the largest test input
  AND its output each stay under 900 KB (for example n ≤ 10^5 with values ≤ 10^6, not 2·10^5 values ≤ 10^9). If any
  value or answer can pass 2^31 − 1, say so and make every starter and reference use 64-bit.
- statement.hg.md and the Hinglish formats and constraints: the same text in Hinglish; every number and `code` span
  exactly the same ("- `1 ≤ n ≤ 10^5`" stays as it is).

====================================================================
C. SOLUTIONS AND STARTERS
====================================================================
- The five references solve the problem optimally and print exactly the same output on every input: c, cpp, java
  (class Main), python, javascript. The Python one makes every expected output, so it must finish the largest test
  well inside its own time limit. Fast I/O as in the master rules.
- brute.py: the obvious slow method, plainly correct; it must agree with the reference on small tests (samples,
  minimal, edge, random_small, output_edge).
- 2 or 3 wrong solutions a learner really writes, each with "expect" and "why": an O(n^2) one ("TLE", in Python or
  C++), an int overflow ("WA", in C++ or Java, with a test whose values really pass 2^31 − 1), an off-by-one or a
  missed edge case ("WA"). A program whose result the language leaves undefined (reading past an array, dividing by
  zero) is "FAIL", not "RE"; an uncaught C++ exception is "FAIL" too. Every wrong solution must fail at least one
  test: if a test is missing for it, add one to "anti" or "edge".
- Starters (all five): the code around the part the learner writes, which compiles and must NOT pass:
  S3 and later: the fast-I/O template and a function stub with the right parameter and return types (64-bit where
  needed) that returns a default (0, an empty list); the card says when one problem of the chapter gets only main
  and the In class. S0–S1 (checkpoint problems): main with the input already read into named variables and a comment
  where the learner writes ("// write here"). A "fix the bug" problem (S0 checkpoint): the starter is the whole
  program with one real bug (it compiles and fails at least one test), and the statement says what it must do.
  Java starters: the In class between a line "// fold:start In" and a line "// fold:end". JavaScript reads all input with require("fs").readFileSync(0, "utf8").
- Dry-run markers (section F) at the end of the marked lines of reference.py ("# viz: <step>") and of reference.cpp
  and reference.java ("// viz: <step>"): each step on exactly ONE line of each of the three.

====================================================================
D. TESTS: gen.py, validator.py and "test_plan"
====================================================================
- gen.py: Python 3; reads ONE line of space-separated arguments from standard input (for example "seed n maxv mode"),
  makes random.Random(seed), prints one test input. Same arguments, same output. No files, no network, no clock.
  Finishes in a few seconds even for the largest test. A "mode" argument makes special shapes (all equal, sorted,
  many repeats, the worst case for a wrong solution).
- validator.py: Python 3; reads one input from standard input; exits 1 with a message on standard error if any
  constraint or the format is broken (line count, spaces, ranges); exits 0 otherwise. Every test must pass it.
- "test_plan": a list of groups {"group": <name>, "hidden": <bool>, "tests": [literal tests], "gen": "gen", "args":
  [[...], ...]}. A literal test is {"input": "...\n", "expected": "...\n" (samples only), "explanation": "..."
  (samples only), "note": "<what it is for, never shown>"}. Each "args" entry makes one test.
  Groups and minimum counts:
    samples       hidden false; 2 or 3 literal tests, each with "expected" and an "explanation"
    minimal       2+  (the smallest inputs)
    boundary      2+  (each variable at its min and max)
    edge          5+  (all equal, sorted, reverse sorted, answer at the start or end, duplicates, zero, ...)
    random_small  10+ from gen (L0: 5+)
    random_large  3+  from gen, near the maximum
    anti          1+  (the input that breaks each wrong solution: max n for O(n^2), values that overflow int)
    output_edge   when it applies (the answer 0, -1, empty output, the largest answer)
  Every group but samples has "hidden": true. Totals at least L0 15 · L1 20 · L2 30 · L3 40 · L4 50, at most 400.
  A literal test stays under 2 KB (bigger ones come from gen). Leave "expected" out everywhere but the samples: our
  judge makes it from reference.py. Tests should also catch small changes of the reference (< for <=, an off-by-one).

====================================================================
E. THE EDITORIAL (editorial.md and editorial.hg.md), long form
====================================================================
- Length in EACH language, words outside code blocks: L0 3,000 · L1 5,500 · L2 9,500 · L3/L4 11,000; the validator
  fails below 85%. No front matter in editorial.md (the search fields are in item.json).
- Exactly five ## headings in order. English: ## Problem · ## Understand The Problem · ## Coming Up With The Solution ·
  ## Writing The Solution · ## Testing / Reflection. Hinglish: ## Samasya · ## Samasya samjho · ## Hal tak pahuncho ·
  ## Code likho · ## Jaancho aur seekho. Word shares: ~4% · ~19% · ~45% · ~10% · ~22%.
- Problem: the task in bold; sample 1 in a ```text block in the side-by-side form ("Input" and "Output" on the first
  line, 2+ spaces between columns); why that is the output.
- Understand: "Let's not jump to a solution."; a "> **Note:**" on asking questions first; the statement's key parts
  in bold bullets; the function signature in a ```cpp block; ### question headings about the input and output, each
  answered **Yes**, **No** or a range; how C++ and Java read the input.
- Coming Up: worked examples under "### Example 1: <name>", "### Example 2: ...", each followed by a paragraph that
  starts "**Why this example?**" (at least L0 3 · L1 4 · L2 4 · L3/L4 5 examples); "### Which example do we keep?";
  observations; the hand walk from index 0; "### Brute force" (your own C++ and Java code, its cost at the real
  limits) → "### Better" (only if real) → "### Optimal" (worked runs "#### Worked example A"); a proof heading
  "#### Why is this always right? A proof sketch" (from L1); wrong turns, each with its real wrong output in a ```text
  block and a paragraph starting "**But this gives the wrong answer!**" (at least L0 1 · L1 2 · L2 2 · L3/L4 3);
  a recap; pseudocode. At L0 one "### Direct approach" may replace Brute force and Optimal.
- Writing: one line; a sanity-check list; the line [[code-tabs]] alone (the five references show there: never print
  them in full); the C++ and Java reference walked part by part.
- Testing / Reflection: the line [[visual:<the visual id>]] alone; "### What is the time complexity?" (the words
  "time complexity" must appear) and space; "### Interesting observations"; "### Solved variants" with "**Variant 1:
  <name>.**" labels (at least L0 1 · L1 1 · L2 2 · L3/L4 2), each with a worked input and output; "### Common
  mistakes" each with its verdict; "### Edge cases our tests check"; "### Related problems" (the related slugs in
  backticks, easier to harder by the stage and level the card gives each, one line each on what they share, taken
  only from the card's line for it: never invent a story or detail of a problem you cannot see); "### Interview
  follow-ups"; "### Revision card"; the last line one bold sentence.
- At least 3 "> **Note:** " lines and 3 "Why this example?" in each language.
- Every ```text block that starts "Input:" or has the "Input   Output" first line is RUN through reference.py and must
  match exactly; use other shapes for hand walks and wrong outputs.
- The Hinglish twin: same structure; ### headings translated except "### Brute force", "### Better", "### Optimal"
  (and "### Seedha tareeka" for L0's "### Direct approach"); "**Kyun ye example?**"; "**Par ye galat jawab deta
  hai!**"; the word "samay" at least once; every code block, `inline code`, number and marker exactly the English
  ones; the same numbers of Notes, ### headings and tables; as many words.

====================================================================
F. THE DRY-RUN VISUAL ("visuals": one entry; its schema is checked by a trace harness)
====================================================================
{"id": "<a-z0-9- id, e.g. metro-rush-dry-run>", "kind": "dry-run", "alt": "<15+ characters: what the whole run shows,
 no backticks, no [[, no links>", "data": {
  "schema": "parikshaa.visual/trace@1",
  "input": {"test": "samples-1"},          a visible sample only (samples-1, samples-2); never a hidden test
  "watch": ["n", "a", "i", "best"],        1 to 12 variable names of reference.py read at each frame
  "steps": {"<step id>": {"caption": "<template with {expressions}>", "focus": {"layer": "<view id>", "at":
            "<expression>"}, "compare": [up to 3 {"layer", "at"}] (optional), "when": "<expression>" (optional)}},
                                            1 to 12 steps; ids a-z, 0-9, "-" (up to 30)
  "end": {"caption": "Printed {join($out)}: the same as the expected output."},   only $out and $stdout here
  "view": [up to 8 layers: {"id": "a", "layer": "array", "label": "a (weights)", "value": "a", "pointers": [{"name":
           "i", "at": "i", "tone": "pen"}]}, {"id": "vars", "layer": "vars", "names": ["i", "best"]}, {"id": "out",
           "layer": "output"}],
  "frames": {"min": 5, "max": 12, "sample": "spread"},
  "code_sync": ["cpp", "java", "python"] }}
- Layers a trace can draw: array (a list or string; "index_base" 0 or 1; "pointers" with tone pen, red, tick or ai),
  vars ("names"), stack, queue, map ("sort": "key"), grid (a list of lists), tree ("from": "heap" for a heap array or
  "parents" for a parent array), output, text (a fixed "label"). No graph or linked-list layer: draw a graph as a map
  (node → neighbours) or arrays (dist, parent).
- Expressions (in {...}, "at", "value", "when"): Python syntax with names, numbers and strings, + - * // %, unary -,
  comparisons, and, or, not, subscripts and simple slices, and the calls len, min, max, abs, sum, join, list. At most
  80 characters each; a filled caption at most 280. "focus" on a vars layer draws nothing: point it at a cell of an
  array, map, grid or tree.
- A step's marker comment sits at the END of the code line whose effect the frame shows, on exactly ONE line in each
  of reference.py, reference.cpp and reference.java ("# viz: add", "// viz: add"). A step used on two lines gets two
  ids ("add", "add-2"). Write loops so each marked line runs the step you mean (no one-line loops on a marked line).
- The Hinglish "visuals" entry gives the same step ids with Hinglish captions that use the SAME {expressions}, the
  end caption, and the alt.

EXAMPLE: A REAL L1 PROBLEM, COMPLETE (kth-smallest-by-counting, S2, as it is in our course). Notes on it:
- It is version 2 because it was rewritten once; a new problem is version 1, "generated_with": "ai", review "draft".
- It has no "seo" and no "rating"; yours has both. Its Java starter is shown with the fold lines every new starter has.
- Its Java files use an older In class (its methods "throw IOException", and main says "throws IOException"). Yours
  use the master rules' In class and no "throws" on main; everything else in its Java files is the shape to follow.
- Its editorial is cut here ("[...]"); yours is complete and as long as the level asks.
### FILE: problems/kth-smallest-by-counting/item.json
`````json
{
  "schema": "parikshaa.content/dsa-problem@1",
  "slug": "kth-smallest-by-counting",
  "version": 2,
  "title": "K-th lightest parcel",
  "tier": "public",
  "text_language": "en",
  "difficulty": "easy",
  "level": "L1",
  "tags": { "topics": ["arrays", "counting"], "patterns": ["count-array", "running-total", "walk-the-counts"], "extra": ["repeats", "off-by-one", "many-queries"] },
  "authoring": {
    "author": "Parikshaa content team",
    "generated_with": "ai+human",
    "originality": "Written for Parikshaa: our own courier story, statement, tests, solutions and editorial; finding the k-th value by walking a count array is a basic idea, the words and examples are ours.",
    "review": { "state": "self-checked" }
  },
  "placement": [{ "track": "dsa-cp", "module": "Arrays: one name, many boxes", "position": 91 }],
  "statement": { "$file": "statement.md" },
  "input_format": "The first line has two integers `n` and `q`: the number of parcels and the number of questions.\n\nThe second line has `n` integers `a_1 a_2 ... a_n`: the weight of each parcel in grams.\n\nThe third line has `q` integers `k_1 k_2 ... k_q`: the questions.",
  "output_format": "Print `q` lines. Line `j` has one integer: the weight of the `k_j`-th lightest parcel, counting parcels of equal weight one by one.",
  "constraints": "- `1 ≤ n ≤ 10^5`\n- `1 ≤ q ≤ 50`\n- `0 ≤ a_i ≤ 10^6`\n- `1 ≤ k_j ≤ n`",
  "constraints_structured": [
    { "name": "n", "type": "int", "min": 1, "max": 100000 },
    { "name": "q", "type": "int", "min": 1, "max": 50 },
    { "name": "a_i", "type": "int", "min": 0, "max": 1000000 },
    { "name": "k_j", "type": "int", "min": 1, "max": 100000 }
  ],
  "statement_rules": {
    "output_when_empty": "Every question has an answer, because 1 ≤ k ≤ n.",
    "ties": "Parcels of equal weight are counted one by one: in 0 0 5, the 1st and the 2nd lightest both weigh 0."
  },
  "languages": ["c", "cpp", "java", "python", "javascript"],
  "starters": {
    "python": { "$file": "starters/starter.py" },
    "cpp": { "$file": "starters/starter.cpp" },
    "java": { "$file": "starters/starter.java" },
    "c": { "$file": "starters/starter.c" },
    "javascript": { "$file": "starters/starter.js" }
  },
  "solutions": [
    { "role": "reference", "lang": "python", "src": { "$file": "solutions/reference.py" } },
    { "role": "reference", "lang": "cpp", "src": { "$file": "solutions/reference.cpp" } },
    { "role": "reference", "lang": "java", "src": { "$file": "solutions/reference.java" } },
    { "role": "reference", "lang": "c", "src": { "$file": "solutions/reference.c" } },
    { "role": "reference", "lang": "javascript", "src": { "$file": "solutions/reference.js" } },
    { "role": "brute", "lang": "python", "src": { "$file": "solutions/brute.py" } },
    { "role": "wrong", "lang": "python", "src": { "$file": "solutions/wrong-counts-distinct.py" }, "expect": "WA", "why": "Adds 1 for every full box instead of cnt[v], so it finds the k-th different weight and ignores repeats." },
    { "role": "wrong", "lang": "java", "src": { "$file": "solutions/wrong-strict-greater.java" }, "expect": "WA", "why": "Stops when the running total is > k instead of >= k, so when the k-th parcel is the last of its weight it answers the (k + 1)-th." },
    { "role": "wrong", "lang": "cpp", "src": { "$file": "solutions/wrong-run-not-reset.cpp" }, "expect": "WA", "why": "Makes the running total once and never sets it back to 0, so every question after the first stops too early." }
  ],
  "generators": [
    { "name": "gen", "lang": "python", "src": { "$file": "gen.py" }, "params": ["seed", "n", "q", "lo", "hi", "mode"] }
  ],
  "validator": { "lang": "python", "src": { "$file": "validator.py" } },
  "test_plan": [
    {
      "group": "samples",
      "hidden": false,
      "tests": [
        { "input": "7 3\n4 1 4 0 9 4 1\n3 6 1\n", "expected": "1\n4\n0\n", "explanation": "From lightest to heaviest the parcels are 0 1 1 4 4 4 9. The 3rd is 1, the 6th is 4 and the 1st is 0. The two parcels of 1 gram are counted one by one." },
        { "input": "5 2\n1000000 0 1000000 1000000 0\n2 3\n", "expected": "0\n1000000\n", "explanation": "From lightest to heaviest: 0 0 1000000 1000000 1000000. The 2nd is the last parcel of 0 grams, and the 3rd is the first parcel of 1000000 grams." }
      ]
    },
    {
      "group": "minimal",
      "hidden": true,
      "tests": [
        { "input": "1 1\n0\n1\n", "note": "one parcel of 0 grams: box 0 is a real box" },
        { "input": "1 1\n1000000\n1\n", "note": "one parcel of the biggest weight: the walk must reach the last box" },
        { "input": "2 2\n5 5\n1 2\n", "note": "two equal parcels: counting distinct weights has no 2nd one" },
        { "input": "2 2\n3 1\n1 2\n", "note": "two different parcels, given heavier first" }
      ]
    },
    {
      "group": "boundary",
      "hidden": true,
      "tests": [
        { "input": "3 3\n0 1000000 0\n1 2 3\n", "note": "smallest and biggest weights, every place asked" }
      ],
      "gen": "gen",
      "args": [[101, 100000, 50, 0, 1000000], [102, 100000, 50, 1000000, 1000000, "same"]]
    },
    {
      "group": "edge",
      "hidden": true,
      "tests": [
        { "input": "5 5\n7 7 7 7 7\n1 2 3 4 5\n", "note": "one weight: every answer is 7" },
        { "input": "5 5\n4 3 2 1 0\n1 2 3 4 5\n", "note": "all different, k = n: > k never stops" },
        { "input": "6 3\n2 2 2 9 9 9\n3 4 6\n", "note": "k = 3 is the last 2, k = 4 the first 9" },
        { "input": "4 1\n1000000 999999 1000000 999999\n4\n", "note": "k = n with the biggest weight" },
        { "input": "6 2\n0 0 0 0 0 1\n5 6\n", "note": "the 5th is still 0" },
        { "input": "3 3\n10 20 30\n3 3 3\n", "note": "the same question three times: the total must start again at 0" }
      ]
    },
    {
      "group": "random_small",
      "hidden": true,
      "gen": "gen",
      "args": [[1, 6, 3, 0, 9], [2, 10, 5, 0, 5, "dup"], [3, 12, 6, 0, 20, "edgek"], [4, 8, 8, 0, 1000000, "distinct"], [5, 15, 10, 0, 3, "edgek"], [6, 5, 5, 7, 7, "same"], [7, 20, 10, 0, 1000000], [8, 9, 9, 0, 2, "dup"], [9, 14, 7, 999990, 1000000, "edgek"], [10, 11, 11, 0, 10, "distinct"], [11, 30, 20, 0, 6, "edgek"]]
    },
    {
      "group": "random_large",
      "hidden": true,
      "gen": "gen",
      "args": [[201, 100000, 50, 0, 1000000], [202, 100000, 50, 0, 100, "dup"], [203, 100000, 50, 0, 1000000, "distinct"]]
    },
    {
      "group": "anti",
      "hidden": true,
      "gen": "gen",
      "args": [[301, 100000, 50, 0, 1000000, "edgek"], [302, 100000, 50, 0, 1000, "dup"], [303, 100000, 50, 900000, 1000000, "edgek"]]
    },
    {
      "group": "output_edge",
      "hidden": true,
      "tests": [
        { "input": "2 2\n1000000 1000000\n2 1\n", "note": "the biggest answer, twice" }
      ],
      "gen": "gen",
      "args": [[401, 1000, 50, 999000, 1000000, "edgek"]]
    }
  ],
  "checker": { "kind": "exact" },
  "limits": { "time_ms": { "c": 1000, "cpp": 1000, "java": 2000, "python": 3000, "javascript": 2000 }, "memory_mb": 256 },
  "hints": [
    "If the parcels stood in a line from lightest to heaviest, the k-th one is the answer. Weights go up to 10^6, so you can count each weight in an array instead of building that line.",
    "Walk the boxes from 0 upward and keep a running total of how many parcels you have passed. A box with cnt[v] = 3 means 3 parcels of weight v, not 1.",
    "The answer is the first v where the running total becomes >= k (not > k). Set the total back to 0 at the start of every question."
  ],
  "approaches": [
    { "name": "brute", "time": "O(q · n · k)", "space": "O(n)", "summary": "For each question, copy the weights and cross out the lightest one k times; the last one crossed out is the answer. Correct, but each crossing-out walks the whole list." },
    { "name": "optimal", "time": "O(n + q · top)", "space": "O(top)", "summary": "Count the weights in an array of top + 1 boxes once. For each question, walk the boxes from 0, add cnt[v] to a running total, and stop at the first v where the total reaches k. At most 50 walks of about 10^6 boxes." }
  ],
  "editorial": { "$file": "editorial.md" },
  "editorial_length": { "form": "long", "target_words": 5500 },
  "visuals": [
    {
      "id": "kth-walk-dry-run",
      "kind": "dry-run",
      "alt": "The first sample: the count array has boxes 0, 1, 4 and 9 full with 1, 2, 3 and 1. For k = 3 the running total goes 1, 3 and stops at weight 1. For k = 6 it goes 1, 3, 6 and stops at 4. For k = 1 it stops at once at 0.",
      "data": {
        "schema": "parikshaa.visual/trace@1",
        "input": { "test": "samples-1" },
        "watch": ["a", "cnt", "k", "v", "run", "answers"],
        "steps": {
          "add": { "caption": "Box {v} holds {cnt[v]}, so the running total is {run}. We want parcel number {k}.", "focus": { "layer": "cnt", "at": "v" } },
          "found": { "caption": "{run} is at least {k}, so parcel number {k} weighs {v}. Answers so far: {join(answers)}.", "focus": { "layer": "cnt", "at": "v" } }
        },
        "end": { "caption": "Printed {join($out)}: the same as the expected output." },
        "view": [
          { "id": "a", "layer": "array", "label": "a (weights)", "value": "a" },
          { "id": "cnt", "layer": "array", "label": "cnt (box v = parcels of weight v)", "value": "cnt", "pointers": [{ "name": "v", "at": "v", "tone": "pen" }] },
          { "id": "vars", "layer": "vars", "names": ["k", "v", "run", "answers"] },
          { "id": "out", "layer": "output" }
        ],
        "frames": { "min": 5, "max": 12, "sample": "spread" },
        "code_sync": ["cpp", "java", "python"]
      }
    }
  ],
  "revision_card": {
    "front": "Values 0 to 10^6, up to 50 questions: what is the k-th smallest value, counting repeats? Which array, which walk, which stop rule, and which three traps?",
    "back": "cnt of size top + 1 once. Per question: run = 0, walk v = 0..top, run += cnt[v], stop at the first v with run >= k. O(n + q · top). Traps: adding 1 instead of cnt[v] (ignores repeats), > k instead of >= k (gives the (k + 1)-th), and not setting run back to 0 for each question."
  },
  "related": ["values-seen-k-times", "how-many-unique", "most-common-mark"],
  "translations": {
    "hi-Latn": {
      "title": "K-th sabse halka parcel",
      "statement": { "$file": "statement.hg.md" },
      "input_format": "Pehli line me do integers `n` aur `q`: kitne parcels hain aur kitne sawaal.\n\nDoosri line me `n` integers `a_1 a_2 ... a_n`: har parcel ka wazan grams me.\n\nTeesri line me `q` integers `k_1 k_2 ... k_q`: sawaal.",
      "output_format": "`q` lines print karo. Line `j` me ek integer: `k_j`-th sabse halke parcel ka wazan, barabar wazan wale parcels ko ek-ek karke ginte hue.",
      "constraints": "- `1 ≤ n ≤ 10^5`\n- `1 ≤ q ≤ 50`\n- `0 ≤ a_i ≤ 10^6`\n- `1 ≤ k_j ≤ n`",
      "statement_rules": {
        "output_when_empty": "Har sawaal ka jawab hota hai, kyunki 1 ≤ k ≤ n.",
        "ties": "Barabar wazan wale parcels ek-ek karke gine jaate hain: 0 0 5 me 1st aur 2nd sabse halke dono ka wazan 0 hai."
      },
      "hints": [
        "Agar parcels sabse halke se sabse bhaari tak line me khade hon, to k-th wala jawab hai. Wazan 10^6 tak jaate hain, to wo line banane ki jagah har wazan ko ek array me gin sakte ho.",
        "Boxes ko 0 se upar chalo aur ek running total rakho ki kitne parcels paar kar liye. cnt[v] = 3 wale box ka matlab wazan v ke 3 parcels, 1 nahi.",
        "Jawab wo pehla v hai jahan running total >= k ho jaata hai (> k nahi). Har sawaal ki shuruaat me total ko wapas 0 karo."
      ],
      "approaches": [
        { "name": "brute", "summary": "Har sawaal ke liye wazan copy karo aur sabse halke ko k baar kaato; aakhri kaata hua jawab hai. Sahi hai, par har kaatna poori list chalta hai." },
        { "name": "optimal", "summary": "Wazan ek baar top + 1 boxes ke array me gino. Har sawaal ke liye boxes ko 0 se chalo, cnt[v] ko running total me jodo, aur us pehle v par ruko jahan total k tak pahunche. Zyada se zyada 50 walks, har ek lagbhag 10^6 boxes ka." }
      ],
      "editorial": { "$file": "editorial.hg.md" },
      "test_plan": [
        {
          "group": "samples",
          "tests": [
            { "explanation": "Sabse halke se sabse bhaari tak parcels 0 1 1 4 4 4 9 hain. 3rd 1 hai, 6th 4 hai aur 1st 0 hai. 1 gram ke dono parcels ek-ek karke gine jaate hain." },
            { "explanation": "Sabse halke se sabse bhaari tak: 0 0 1000000 1000000 1000000. 2nd 0 grams ka aakhri parcel hai, aur 3rd 1000000 grams ka pehla parcel." }
          ]
        }
      ],
      "visuals": [
        {
          "id": "kth-walk-dry-run",
          "alt": "Pehla sample: count array me boxes 0, 1, 4 aur 9 bhare hain, 1, 2, 3 aur 1 se. k = 3 ke liye running total 1, 3 jaata hai aur wazan 1 par rukta hai. k = 6 ke liye 1, 3, 6 jaata hai aur 4 par rukta hai. k = 1 ke liye turant 0 par rukta hai.",
          "data": {
            "steps": {
              "add": { "caption": "Box {v} me {cnt[v]} hai, to running total {run} hai. Hume parcel number {k} chahiye." },
              "found": { "caption": "{run} kam se kam {k} hai, to parcel number {k} ka wazan {v} hai. Ab tak jawab: {join(answers)}." }
            },
            "end": { "caption": "Print hua {join($out)}: expected output jaisa hi." }
          }
        }
      ],
      "revision_card": {
        "front": "Values 0 se 10^6, zyada se zyada 50 sawaal: repeats ginte hue k-th sabse chhoti value kya hai? Kaunsa array, kaunsa walk, rukne ka kaunsa niyam, aur kaunse teen jaal?",
        "back": "top + 1 size ka cnt ek baar. Har sawaal: run = 0, v = 0..top walk, run += cnt[v], pehle v par ruko jahan run >= k. O(n + q · top). Jaal: cnt[v] ki jagah 1 jodna (repeats bhoolna), >= k ki jagah > k ((k + 1)-th deta hai), aur har sawaal ke liye run ko 0 na karna."
      }
    }
  }
}
`````
### FILE: problems/kth-smallest-by-counting/statement.md
`````markdown
At a courier hub in Surat, every parcel is weighed on arrival. A weight is a whole number of grams from `0` (an empty envelope) to `1000000`. Many parcels have the same weight: a shop often sends ten boxes of the same size.

The hub manager, Mrs. Desai, asks `q` questions. Each question is a number `k`, and it means: **if all the parcels stood in one line from lightest to heaviest, how heavy would the `k`-th parcel be?**

Parcels of equal weight are counted one by one. If the weights are `0 0 5`, the 1st and the 2nd lightest parcels both weigh `0`, and the 3rd weighs `5`.

Write the function `kthSmallestValues(a, ks)`. It gets the array `a` of weights and the array `ks` of questions, and returns the answers in the same order as the questions. The code that reads the input and prints the answers is already written.

There are at most `50` questions, and every `k` is between `1` and `n`, so every question has an answer.
`````
### FILE: problems/kth-smallest-by-counting/statement.hg.md
`````markdown
Surat ke ek courier hub me har parcel aate hi tauli jaati hai. Wazan grams ka ek poora number hai, `0` (khaali lifafa) se `1000000` tak. Kai parcels ka wazan ek jaisa hota hai: ek dukaan aksar ek hi size ke das boxes bhejti hai.

Hub manager Mrs. Desai `q` sawaal poochhti hain. Har sawaal ek number `k` hai, aur uska matlab hai: **agar saare parcels sabse halke se sabse bhaari tak ek line me khade hon, to `k`-th parcel kitna bhaari hoga?**

Barabar wazan wale parcels ek-ek karke gine jaate hain. Agar wazan `0 0 5` hain, to 1st aur 2nd sabse halke parcel dono ka wazan `0` hai, aur 3rd ka `5`.

Function `kthSmallestValues(a, ks)` likho. Ise wazan ka array `a` aur sawaalon ka array `ks` milta hai, aur ye jawab usi kram me lautata hai jis kram me sawaal hain. Input padhne aur jawab print karne wala code pehle se likha hai.

Zyada se zyada `50` sawaal hain, aur har `k` `1` aur `n` ke beech hai, to har sawaal ka jawab hai.
`````
NEXT: solutions and starters
### FILE: problems/kth-smallest-by-counting/solutions/reference.py
`````python
import sys


def kth_smallest_values(a, ks):
    # The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    top = 0
    for x in a:
        if x > top:
            top = x
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    # Empty boxes never change the running total, so list the full boxes once, in order.
    # (In Python a loop over all 10^6 boxes for each of 50 queries is slow; this skips the empty ones.)
    vals = [v for v in range(top + 1) if cnt[v] > 0]
    answers = []
    for k in ks:
        run = 0  # how many values are <= v so far; starts again at 0 for every query
        for v in vals:
            run += cnt[v]  # viz: add
            if run >= k:
                answers.append(v)  # viz: found
                break
    return answers


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    ks = [int(x) for x in data[2 + n:2 + n + q]]
    answers = kth_smallest_values(a, ks)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
`````
### FILE: problems/kth-smallest-by-counting/solutions/reference.cpp
`````cpp
#include <bits/stdc++.h>
using namespace std;

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> cnt(top + 1, 0);
    for (int x : a) cnt[x]++;
    vector<int> answers;
    for (int k : ks) {
        int run = 0;  // how many values are <= v so far; starts again at 0 for every query
        for (int v = 0; v <= top; v++) {
            if (cnt[v] == 0) continue;  // an empty box does not change the total
            run += cnt[v];  // viz: add
            if (run >= k) {
                answers.push_back(v);  // viz: found
                break;
            }
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ks(q);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < q; j++) cin >> ks[j];
    vector<int> answers = kthSmallestValues(a, ks);
    for (int x : answers) cout << x << '\n';
    return 0;
}
`````
### FILE: problems/kth-smallest-by-counting/solutions/reference.java
`````java
import java.io.*;
import java.util.*;

public class Main {
    // The count array needs one box per value from 0 to the largest value: top + 1 boxes.
    static int[] kthSmallestValues(int[] a, int[] ks) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] cnt = new int[top + 1];
        for (int x : a) cnt[x]++;
        int[] answers = new int[ks.length];
        for (int j = 0; j < ks.length; j++) {
            int k = ks[j];
            int run = 0;  // how many values are <= v so far; starts again at 0 for every query
            for (int v = 0; v <= top; v++) {
                if (cnt[v] == 0) continue;  // an empty box does not change the total
                run += cnt[v];  // viz: add
                if (run >= k) {
                    answers[j] = v;  // viz: found
                    break;
                }
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] ks = new int[q];
        for (int j = 0; j < q; j++) ks[j] = in.nextInt();
        int[] answers = kthSmallestValues(a, ks);
        StringBuilder sb = new StringBuilder();
        for (int x : answers) sb.append(x).append('\n');
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
`````
### FILE: problems/kth-smallest-by-counting/solutions/reference.c
`````c
#include <stdio.h>

static int a[100000];
static int cnt[1000001]; /* a global array starts full of zeros */
static int ks[50];
static int answers[50];

/* For every query k in ks, write the k-th smallest value of a (with repeats) into out. */
void kth_smallest_values(const int *a, int n, const int *ks, int q, int *out) {
    int top = 0;
    for (int i = 0; i < n; i++)
        if (a[i] > top) top = a[i];
    for (int i = 0; i < n; i++) cnt[a[i]]++;
    for (int j = 0; j < q; j++) {
        int run = 0; /* starts again at 0 for every query */
        for (int v = 0; v <= top; v++) {
            if (cnt[v] == 0) continue;
            run += cnt[v];
            if (run >= ks[j]) {
                out[j] = v;
                break;
            }
        }
    }
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d", &ks[j]);
    kth_smallest_values(a, n, ks, q, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    return 0;
}
`````
### FILE: problems/kth-smallest-by-counting/solutions/reference.js
`````javascript
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
function kthSmallestValues(a, ks) {
  let top = 0;
  for (const x of a) if (x > top) top = x;
  const cnt = new Int32Array(top + 1);
  for (const x of a) cnt[x]++;
  const answers = [];
  for (const k of ks) {
    let run = 0; // starts again at 0 for every query
    for (let v = 0; v <= top; v++) {
      if (cnt[v] === 0) continue;
      run += cnt[v];
      if (run >= k) {
        answers.push(v);
        break;
      }
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const ks = new Array(q);
for (let j = 0; j < q; j++) ks[j] = Number(data[2 + n + j]);
process.stdout.write(kthSmallestValues(a, ks).join("\n") + "\n");
`````
### FILE: problems/kth-smallest-by-counting/solutions/brute.py
`````python
import sys

# Brute force: line the weights up from lightest to heaviest and read place k.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ks = [int(x) for x in data[2 + n:2 + n + q]]
s = sorted(a)
for k in ks:
    print(s[k - 1])
`````
### FILE: problems/kth-smallest-by-counting/solutions/wrong-counts-distinct.py
`````python
import sys


# Wrong: adds 1 for every full box instead of cnt[v], so it finds the k-th DIFFERENT value.
# Repeated weights are counted only once.
def kth_smallest_values(a, ks):
    top = max(a)
    cnt = [0] * (top + 1)
    for x in a:
        cnt[x] += 1
    vals = [v for v in range(top + 1) if cnt[v] > 0]
    answers = []
    for k in ks:
        seen = 0
        ans = -1
        for v in vals:
            seen += 1
            if seen >= k:
                ans = v
                break
        answers.append(ans)
    return answers


data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
ks = [int(x) for x in data[2 + n:2 + n + q]]
print("\n".join(map(str, kth_smallest_values(a, ks))))
`````
### FILE: problems/kth-smallest-by-counting/solutions/wrong-strict-greater.java
`````java
import java.io.*;
import java.util.*;

public class Main {
    // Wrong: stops when run > k instead of run >= k. When the k-th value is the last copy of
    // a weight, it walks on to the next weight, so it answers the (k + 1)-th value.
    static int[] kthSmallestValues(int[] a, int[] ks) {
        int top = 0;
        for (int x : a)
            if (x > top) top = x;
        int[] cnt = new int[top + 1];
        for (int x : a) cnt[x]++;
        int[] answers = new int[ks.length];
        for (int j = 0; j < ks.length; j++) {
            int run = 0;
            answers[j] = -1;
            for (int v = 0; v <= top; v++) {
                run += cnt[v];
                if (run > ks[j]) {
                    answers[j] = v;
                    break;
                }
            }
        }
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] ks = new int[q];
        for (int j = 0; j < q; j++) ks[j] = in.nextInt();
        int[] answers = kthSmallestValues(a, ks);
        StringBuilder sb = new StringBuilder();
        for (int x : answers) sb.append(x).append('\n');
        System.out.print(sb);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
`````
### FILE: problems/kth-smallest-by-counting/solutions/wrong-run-not-reset.cpp
`````cpp
#include <bits/stdc++.h>
using namespace std;

// Wrong: the running total is made once, before the queries, and never set back to 0.
// The first query is right; later queries start with the old total and stop too early.
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    int top = 0;
    for (int x : a)
        if (x > top) top = x;
    vector<int> cnt(top + 1, 0);
    for (int x : a) cnt[x]++;
    vector<int> answers;
    long long run = 0;
    for (int k : ks) {
        int ans = top;
        for (int v = 0; v <= top; v++) {
            run += cnt[v];
            if (run >= k) {
                ans = v;
                break;
            }
        }
        answers.push_back(ans);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ks(q);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < q; j++) cin >> ks[j];
    vector<int> answers = kthSmallestValues(a, ks);
    for (int x : answers) cout << x << '\n';
    return 0;
}
`````
### FILE: problems/kth-smallest-by-counting/starters/starter.py
`````python
import sys


def kth_smallest_values(a, ks):
    # For every k in ks, find the k-th smallest value of a, counting repeats,
    # and return the answers as a list, in the order of the queries.
    # TODO: your code here
    return [0] * len(ks)


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    ks = [int(x) for x in data[2 + n:2 + n + q]]
    answers = kth_smallest_values(a, ks)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
`````
### FILE: problems/kth-smallest-by-counting/starters/starter.cpp
`````cpp
#include <bits/stdc++.h>
using namespace std;

// For every k in ks, find the k-th smallest value of a, counting repeats,
// and return the answers in the order of the queries.
vector<int> kthSmallestValues(const vector<int>& a, const vector<int>& ks) {
    vector<int> answers(ks.size(), 0);
    // TODO: your code here
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n), ks(q);
    for (int i = 0; i < n; i++) cin >> a[i];
    for (int j = 0; j < q; j++) cin >> ks[j];
    vector<int> answers = kthSmallestValues(a, ks);
    for (int x : answers) cout << x << '\n';
    return 0;
}
`````
### FILE: problems/kth-smallest-by-counting/starters/starter.java
`````java
import java.io.*;
import java.util.*;

public class Main {
    // For every k in ks, find the k-th smallest value of a, counting repeats,
    // and return the answers in the order of the queries.
    static int[] kthSmallestValues(int[] a, int[] ks) {
        int[] answers = new int[ks.length];
        // TODO: your code here
        return answers;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt(), q = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] ks = new int[q];
        for (int j = 0; j < q; j++) ks[j] = in.nextInt();
        int[] answers = kthSmallestValues(a, ks);
        StringBuilder sb = new StringBuilder();
        for (int x : answers) sb.append(x).append('\n');
        System.out.print(sb);
    }
}

// fold:start In
// Reads numbers fast. You only call in.nextInt() / in.nextLong().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
// fold:end
`````
### FILE: problems/kth-smallest-by-counting/starters/starter.c
`````c
#include <stdio.h>

static int a[100000];
static int cnt[1000001]; /* a global array starts full of zeros */
static int ks[50];
static int answers[50];

/* For every query k in ks, write the k-th smallest value of a (with repeats) into out. */
void kth_smallest_values(const int *a, int n, const int *ks, int q, int *out) {
    for (int j = 0; j < q; j++) out[j] = 0;
    /* TODO: your code here */
}

int main(void) {
    int n, q;
    if (scanf("%d %d", &n, &q) != 2) return 0;
    for (int i = 0; i < n; i++) scanf("%d", &a[i]);
    for (int j = 0; j < q; j++) scanf("%d", &ks[j]);
    kth_smallest_values(a, n, ks, q, answers);
    for (int j = 0; j < q; j++) printf("%d\n", answers[j]);
    return 0;
}
`````
### FILE: problems/kth-smallest-by-counting/starters/starter.js
`````javascript
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// For every k in ks, find the k-th smallest value of a, counting repeats,
// and return the answers as an array, in the order of the queries.
function kthSmallestValues(a, ks) {
  // TODO: your code here
  return ks.map(() => 0);
}

const n = Number(data[0]);
const q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const ks = new Array(q);
for (let j = 0; j < q; j++) ks[j] = Number(data[2 + n + j]);
process.stdout.write(kthSmallestValues(a, ks).join("\n") + "\n");
`````
NEXT: generator and validator
### FILE: problems/kth-smallest-by-counting/gen.py
`````python
# Args: seed n q lo hi [mode]. Prints one test.
# Modes: random (default), same (every weight equal), dup (weights from a small pool, so they repeat a lot),
#        distinct (n different weights), edgek (weights repeat; the queries hit 1, n and both sides of every
#        place where one weight ends and the next begins).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "dup" or mode == "edgek":
    pool = [rng.randint(lo, hi) for _ in range(max(1, min(n // 5, 40)))]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "distinct":
    a = rng.sample(range(lo, hi + 1), n)
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
if mode == "edgek":
    s = sorted(a)
    cuts = [1, n]
    for i in range(1, n):
        if s[i] != s[i - 1]:
            cuts += [i, i + 1]
    rng.shuffle(cuts)
    ks = cuts[:q]
    while len(ks) < q:
        ks.append(rng.randint(1, n))
else:
    ks = [rng.randint(1, n) for _ in range(q)]
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, ks)))
`````
### FILE: problems/kth-smallest-by-counting/validator.py
`````python
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def numbers(line, count, lo, hi, where):
    if line != line.strip() or "  " in line:
        fail(f"{where}: numbers must be separated by single spaces")
    parts = line.split(" ")
    if len(parts) != count:
        fail(f"{where}: expected {count} numbers, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not lo <= v <= hi:
            fail(f"{where}: {v} is outside {lo}..{hi}")


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
first = lines[0].split(" ")
if len(first) != 2:
    fail("line 1: expected n and q")
n, q = int(first[0]), int(first[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 50:
    fail(f"q = {q} is outside 1..50")
numbers(lines[1], n, 0, 1000000, "line 2")
numbers(lines[2], q, 1, n, "line 3")
`````
NEXT: editorial.md
### FILE: problems/kth-smallest-by-counting/editorial.md
`````markdown
## Problem

**We get `n` parcel weights, each from `0` to `1000000`, and up to `50` questions `k`. For each question we must return the weight of the `k`-th lightest parcel, counting parcels of equal weight one by one, inside a function `kthSmallestValues(a, ks)`.**

```text
Input                Output
7 3                  1
4 1 4 0 9 4 1        4
3 6 1                0
```

[... the five steps exactly as section E says; about 6,300 words in all ...]

## Testing / Reflection

Let's watch the walks on the first sample: for each question the running total climbs box by box until it reaches `k`.

[[visual:kth-walk-dry-run]]

### What is the time complexity?

Finding `top` and counting take `O(n)`. Each question walks at most `top + 1` boxes, so `q` questions take `O(q * top)`. In all, the time complexity is `O(n + q * top)`, about `5 * 10^7` steps at most.

[...]

**Reflection links a new idea to an old one: a count array is a sorted list in short form, and a running total over it turns "the `k`-th one" into "the first box where the total reaches `k`".**
`````
NEXT: editorial.hg.md
### FILE: problems/kth-smallest-by-counting/editorial.hg.md
`````markdown
## Samasya

**Hume `n` parcel ke wazan milte hain, har ek `0` se `1000000` ke beech, aur zyada se zyada `50` sawaal `k`. [...]**

[... the same editorial in Hinglish, about 6,500 words ...]
`````
SELF-CHECK: passed (21 files; words: editorial.md ~6300, editorial.hg.md ~6500)

ERRORS THE GATES GIVE (avoid them)
- schema: "must NOT have additional properties", "must have required property 'statement_rules'", "solutions must
  NOT have fewer than 8 items"
- "level L2 goes with difficulty medium, not easy"; "starters: no java starter"; "solutions: no c reference";
  "solutions: 1 wrong solutions, need at least 2"; "every wrong solution needs expect and why"; "hints: 2, need 3"
- "test_plan: 7 random_small tests, need at least 10"; "test_plan: 18 tests in all, L1 needs at least 20";
  "samples must have hidden false"; "every sample needs an explanation"; "generator gen not defined"
- runner: "the reference (java) does not pass: ..."; "the brute (python) does not pass: ..."; "the wrong solution
  (cpp, <why>) passes every test: the tests are too weak to catch it"; "the starter (cpp) already passes the
  samples"; "the starter (java) does not compile: ..."; "test random_large-2 breaks the constraints (validator):
  ..."; "generator gen with "7 100000 50" failed: ..."; "generator: test anti-1 is 1.2 MiB; the runner takes at most
  1 MiB until P37"
- editorial: the five headings, 85% length, 3 Notes, 3 "Why this example?", [[code-tabs]], [[visual:id]], time
  complexity, "### Brute force"/"### Optimal" in step 2; depth: examples, wrong turns, variants, proof, related
- visual: "step add has no `// viz: add` in the java reference"; "step print is marked on lines 20, 22 of the cpp
  reference"; "this stdin is a hidden test; trace a sample"; "the hi-Latn caption fills other values than the
  English one"
- twin: numbers, `code` spans, code blocks, markers, "not translated", "cut short", Devanagari; banned phrases; links

SELF-CHECK BEFORE THE LAST REPLY
[ ] All files named in item.json exist at problems/<slug>/...; item.json parses and has only the fields above.
[ ] level and difficulty pair; placement from the card (none for a checkpoint); related only from the INPUT.
[ ] The five references agree on every test (run sample 1 and an edge case in your head in each language); the
    Python one is fast enough for the largest test; 64-bit wherever a value can pass 2^31 − 1.
[ ] The brute agrees on small tests; each wrong solution fails at least one test, with the right "expect".
[ ] Starters compile, do not pass, use fast I/O; the Java starter has the fold lines around In.
[ ] gen.py deterministic and fast; validator.py accepts every test; group minimums and the level's total met; the
    largest input and output under 900 KB.
[ ] The visual: a visible sample, 1–12 steps, each step id on exactly one line of reference.py, .cpp and .java;
    allowed layers and expressions; Hinglish captions with the same {expressions}.
[ ] The editorial: length, five headings, depth counts, markers, Notes; every "Input/Output" text block exact.
[ ] The Hinglish twin of statement, formats, constraints, rules, hints, approaches, samples, visual, card and
    editorial: complete, same numbers and code, Roman letters only.
``````

**INPUT, chapter ka problem** (chapter card ka block, phir ye)

``````text
<the chapter's whole block from CHAPTER-CARDS-S6-S12.md>

PROBLEM TO WRITE
slug: <from the plan, or: choose one from the story>
title: <from the plan>
level: L2 · rating: 1400 · rung: B (same idea, new story)
position: 7
idea (from the plan): <one line>
topics and patterns: <labels>
related: <2-4 slugs from the card's related candidates or from this chapter's plan>
other problems of this chapter (do not repeat their story or idea): <slug: one line, ...>
author: Parikshaa content team
``````

**INPUT, checkpoint ka problem** (S0–S3; aap bharo)

``````text
CHECKPOINT CARD
purpose: checkpoint (reserved: true; no placement; no seo)
stage: S1 · set: first (retake: a whole new set) · problem 3 of 12
slug prefix: chk-s1-
level: L0 (easy) · the set's time: 90 minutes for 12 problems
chapters it may test: variables-and-data-types, arithmetic-operators, overflow-and-big-numbers,
  casting-and-math-functions, if-else-basics, logical-operators, else-if-and-switch, while-loop, for-loop,
  loop-tracing-and-off-by-one, digit-problems, break-continue-do-while, nested-loops, pattern-printing,
  multiple-test-cases
starter: the input is already read into named variables; the learner writes the logic and the output
statement: simple English base and Hinglish; glossary of English terms: no (S3: yes)
other problems of this set (do not repeat an idea): <slug: one line, ...>
related candidates (our problems that exist; put 2 to 4 of them in "related", easier to harder; never another slug):
  <slug (stage, level), ...>
author: Parikshaa content team
``````

S0–S3 ke saare 78 cards bhare hue: `content/incoming/inputs/checkpoint-S0-S3.txt` (har card ka apna `slug prefix`, jaise
`chk-s1-f03-` pehle set ka 3ra, `chk-s1-r03-` retake ka 3ra). Haath se card bharo to `related candidates` me 2–4 asli
slug do (us chapter ke `content/launch` wale problems): schema `related` me kam se kam 2 maangta hai, aur AI slug ghad
nahi sakta. Card ka main skill wo objective ho jo program se jaancha ja sake: input padhna nahi jab starter padhta hai,
trace table ya complexity batana nahi (wo checkpoint ke MCQ me hai), samjhaana, draw ya andaaza nahi. Checkpoint ke
stage-war niyam (CHECKPOINT CARD bharne ke liye, curriculum ke checkpoint text se):

| Stage | Pool (pehla + retake) | Ek set | Level | Starter | Chapters |
|---|---|---|---|---|---|
| S0 | 10 + 10 | 10 chhote sawaal (print, output format, fix-the-bug), bina time limit | L0 | input pehle se padha hua | `hello-world-in-studio`, `errors-are-friends`, `exact-output-format` |
| S1 | 12 + 12 | 12 sawaal, 90 minute | L0 | input pehle se padha hua | S1 ke 18 chapter (`reading-input` nahi: input starter padhta hai) |
| S2 | 10 + 10 | 8 sawaal (6 L0 + 2 L1, CF 800 tak), 2 ghante | L0, L1 | function stub ya sirf `main` + `In` | S2 ke saare 21 chapter |
| S3 | 7 + 7 | 7 sawaal (CF 800–1000, English statement + glossary), 2 ghante | L1, L2 | sirf template (fast I/O, `solve()`) | S3 ke 17 chapter (setup, mock rubric, virtual contest nahi; `time-complexity-big-o`, `memory-stack-and-heap`, `generics-templates-and-boxing` bhi nahi: unka har objective MCQ ya samjhaane ka hai) |

### P6b. Naya chapter: plan, lesson aur quiz (S6–S12)

Owner: har chapter ka **naya chat**: P0, phir ye box, phir [CHAPTER-CARDS-S6-S12.md](../../content/briefs/CHAPTER-CARDS-S6-S12.md)
se us chapter ka poora block. Jawab: `plans/<chapter>.md` (chapter ke saare problems ki list), lesson ki 4 files aur
picture brief. Phir har problem ke liye P6, plan ki us line ke saath.

**COPY THIS**

``````text
JOB P6b: A NEW CHAPTER OF THE COURSE: ITS PROBLEM PLAN, ITS LESSON AND ITS QUICK CHECK (English and Hinglish)

ROLE AND GOAL
You start one new chapter of Parikshaa's DSA + competitive programming course. The INPUT is the chapter's card from
the curriculum: its stage, module, placement, objectives (in Hinglish), its reading sections in order with their
kinds (headings in Hinglish: write them in English), the word target, the worked examples, the quiz size, whether it
needs a dry run, the C++ and Java notes, and how many problems it needs at each level. You write (1) the plan of the
chapter's problems, (2) the lesson in the writer kit's Markdown, (3) its quick check, (4) the Hinglish twins of both,
and (5) the picture briefs. You do NOT write the problems themselves (another job does, one per chat, from your plan).

OUTPUT: SIX FILES, over several replies
Reply 1: ### FILE: plans/<chapter>.md                    then NEXT: lesson.md
Reply 2: ### FILE: lessons/<chapter>/lesson.md          (in parts if long) then NEXT: quiz.md and picture briefs
Reply 3: ### FILE: lessons/<chapter>/quiz.md
         ### FILE: picture-briefs/<chapter>.md          then NEXT: lesson.hg.md
Reply 4: ### FILE: lessons/<chapter>/lesson.hg.md       (in parts if long) then NEXT: quiz.hg.md
Reply 5: ### FILE: lessons/<chapter>/quiz.hg.md         then SELF-CHECK
<chapter> is the chapter slug of the card.

====================================================================
1. THE PLAN (plans/<chapter>.md)
====================================================================
# Problem plan: <chapter>
One table row per problem the card asks for, easiest first (all L0, then L1, then L2 ...), positions from the card's
"problem positions by level":
| # | Position | Level | Rung | Rating | Slug | Title | Idea in one line | Topics / patterns | Related |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 1 | L1 | A | 1100 | <story slug> | <title> | <the task and the twist> | <labels> | <2 slugs> |
- Rungs inside each level (DSA-CP §5c): A warm-up (a worked example of the lesson with 1–2 things changed) ~30%,
  B same idea with a new story and constraints ~40%, C one twist (an edge case, or two ideas joined) ~20%,
  D stretch (a taste of the next chapter) ~10%.
- Ratings spread over the card's band (lower levels in the lower half); a ladder chapter uses the card's buckets.
- Slugs from each problem's own story (never the chapter's name), lowercase, digits, "-", all different; titles all
  different. Each idea really different: no two problems differ only in numbers.
- Related: 2 slugs from the card's related candidates or from earlier rows of this table.
- At least 1 problem whose starter is only main and the In class (mark it "blank starter" in the Idea cell).
- A last line: "Interleaving: <which 10% of the problems also use a skill of the previous 2–3 chapters>".

====================================================================
2. THE LESSON (lessons/<chapter>/lesson.md), the writer kit's Markdown
====================================================================
Front matter first, exactly these keys:
---
slug: <chapter>
title: "<the lesson's English title, at most 60 characters>"
stage: <the card's stage, e.g. S6>
chapter: <chapter>
outcomes:
  - <2 to 6 lines from the card's objectives, in English, each starting with a verb>
seo_title: "<10 to 60 characters, plain English>"
seo_description: "<120 to 155 characters, plain English>"
seo_keywords: [<4 to 8 phrases, comma separated, none twice>]
---
Then the sections, exactly the card's list, in its order: each starts with "## [kind] <your English heading>", the kind
as the card says (why first, summary last). Nothing before the first section. ### sub-headings are fine inside.
WORDS: 90% to 120% of the card's target in English (code, input and output blocks not counted), and as many in
Hinglish; spread over the sections (why and summary short, examples longest). The validator fails a lesson under 800
words in either language; past 120% the lesson is padded.
- [why]: where this shows up in a contest, an interview or real code; 2 to 4 short paragraphs.
- [concept]: one idea each, a small example first, then the rule; bold the one line to remember. Use tables, step
  cards and callouts where they help.
- [example]: the card's number of worked examples. Each under "### Example N: <short name>": the problem in 1 or 2
  lines, the thinking, then the program: first C++, then the SAME program in Java, each whole, then its input and
  output:
```cpp run
<whole C++ program>
```
```java run
<whole Java program: class Main, no package line, the In class at the end>
```
```input
<exactly what it reads; leave out if nothing>
```
```output
<exactly what it prints>
```
  "cpp run" and "java run" are the only fences with a word after the language. At most 3 programs in one section,
  that is at most 6 "cpp run" and "java run" fences (input, output and plain code blocks do not count).
  MORE THAN 3 EXAMPLES: when the card asks for 4, 5 or 6 worked examples, split the card's example section into 2
  sections in a row, both [example]: the first with your heading and Examples 1 to 3, the second headed "More worked
  examples" with the rest (numbering goes on: Example 4, 5 ...). This is the ONLY change you may make to the card's
  section list; lesson.hg.md splits the same way. The page shows a section's programs after all its text,
  captioned by the ### heading above each: write "the program for Example 2", never "the program below". We run
  every program; it must print exactly the output block.
- The dry-run section (the card's "Dry run: ..." heading), when the card says dry-run slides yes: a slides table, the
  LAST thing in its section (one slides table per section at most):
> [!STEPS]
> <one sentence that says what the whole walk shows>
>
> | Step | What happens | Variables | Array | Output |
> |---|---|---|---|---|
> | 1 | <one short sentence> | i = 0; best = 0 | [*3*, 1, 4] | |
  Columns: Step, What happens, then any of Variables, Array, Stack, Queue, Grid, Output (a kind used twice is named,
  "Array: dist"). 5 to 12 rows. Variables "name = value" separated by "; ", values AFTER the step. Array, Stack,
  Queue as [5, *3*, 5] (the looked-at cell in stars; a stack bottom to top, a queue front first). Grid: one [row] per
  line separated by <br>, the looked-at cell in stars, a path in underscores. Output: all printed so far, lines
  separated by <br>. A cell value that is a comma, bracket, space or empty goes in backticks; a | is \|. A tree or a
  graph: walk it with an Array of the order visited, a Queue or Stack, and Variables.
- [note] (the "C++ aur Java" section): the card's C++ and Java notes, in English, as a short list with the real traps
  and their fixes; a > [!WARNING] for the costliest one.
- [misconception]: "Many learners think X. Actually Y, because Z." each with a tiny example.
- [interview]: one line of its own (what these questions test), then 2 or more pairs, each a paragraph "**Q:** ..."
  and a paragraph "**A:** <2 to 5 sentences, as a strong candidate says it>".
- [summary]: 5 to 8 bullets, and it ENDS with two paragraphs "**Card front:** <one question>" and "**Card back:**
  <the answer in about 3 lines>".
- Callouts: > [!NOTE], > [!TIP], > [!WARNING], > [!SUMMARY], each alone on its line, text on "> " lines. Step cards:
  "> [!STEPS]" then "> 1. **Title**: one line". The misconception, interview and summary sections become their own
  cards: do not wrap their whole text in a callout.
- Pictures: no image line ("![...](...)") in the lesson for now. Where one belongs, a line
  "<!-- picture: <name>.webp -->" alone in its paragraph (the one HTML comment you write), and the picture's brief in
  picture-briefs/<chapter>.md, whose "Where:" line names the same place. At least 1, at most 3.
- Never write "<!-- keep visual -->": a new chapter has no old visual to keep (the converter refuses it).

====================================================================
3. THE QUICK CHECK (lessons/<chapter>/quiz.md)
====================================================================
Exactly the card's number of questions (up to 10). If the card says "5 of them revise the previous stage", the first
5 do: each tests one idea of a chapter on the card's "previous stage, for the 5 revision questions" line (5
different chapters, chosen from that list), the other questions test this chapter. Each:
## 1. <the question; code in backticks or in a code block under this line>

- [ ] <a wrong option: a real mistake>
- [x] <the right option>
- [ ] <a wrong option>
- [ ] <a wrong option>

**Why:** <1 to 3 sentences>
Exactly 4 options, exactly one [x], no two the same; spread the [x] over the four places; test understanding
(predict an output, find the bug, pick the structure, name the complexity).

====================================================================
4. THE PICTURE BRIEFS (picture-briefs/<chapter>.md)
====================================================================
# Pictures for <chapter>
## <name>.webp
- Where: the section "<heading>", after the paragraph that starts "<first words>".
- Draw: <exactly what to draw; no words inside (numbers and code symbols are fine); light background; our own drawing>
- Alt: <15 to 300 characters, what someone who cannot see it needs; never a quiz answer>
- Caption: <at most 300 characters>
- Line for the lesson: ![<alt>](images/<name>.webp "<caption>")   (for us: we put it in place of the comment once
  the picture exists; never write it in lesson.md)
- File: WebP or PNG, at least 1600 px wide, at most 2 MB.
Data (an array's values, a table, a step-by-step walk) is never a picture: it is a table or slides.

====================================================================
5. THE HINGLISH TWINS (lesson.hg.md and quiz.hg.md)
====================================================================
- lesson.hg.md: the same front matter keys EXCEPT the three seo_ keys; slug, stage and chapter unchanged; the title
  and the outcomes in Hinglish (the same number).
- The same sections in the same order with the same [kind] tags in English ("## [concept] Tree kya hai").
- Every program, input block and output block byte for byte the English ones.
- Each slides table: the same rows, the same column names in English, the same values in every cell; only the
  sentence above it and the "What happens" cells in Hinglish.
- The labels stay English: **Q:**, **A:**, **Card front:**, **Card back:**, and in quiz.hg.md **Why:**.
- The same number of Q/A pairs; the same quiz questions, options in the same order with the same [x]; an option that
  is code or a number stays exactly the same.
- Every `inline code` span and every number the same as the English; as many words as the English.

FORMAT EXAMPLE: the lesson files look exactly like this (a real S1 lesson; "[...]" marks text cut here)
### FILE: lessons/if-else-basics/lesson.md
`````markdown
---
slug: if-else-basics
title: "if-else: if this, then that"
stage: S1
chapter: if-else-basics
outcomes:
  - write conditions with ==, !=, <, >, <= and >=
  - build two paths with if and if-else, and say which block runs
seo_title: "if-else in C++ and Java: conditions and boundaries"
seo_description: "Learn if and else in C++ and Java: write conditions, choose between two paths, test the exact boundary, and avoid the = versus == trap."
seo_keywords: [if else in c++, java if else, comparison operators, boundary testing, beginner programming]
---

## [why] Why this matters

Until now, every program ran every line, top to bottom, the same way for every input. Real programs **decide**: a child pays half, a mark of 33 passes, an even number goes one way and an odd one the other.

[...]

## [example] Worked examples (C++ and Java)

### Example 5: a half ticket

Input `8 120`. Watch the check: that is where the program chooses the path. [...]

```cpp run
#include <iostream>
using namespace std;

int main() {
    int age, price;
    cin >> age >> price;
    int pay = price;
    if (age < 12) {
        pay = price / 2;     // children pay half
    }
    cout << pay << "\n";
    return 0;
}
```

```java run
import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) {
        In in = new In();
        int age = in.nextInt();
        int price = in.nextInt();
        int pay = price;
        if (age < 12) {
            pay = price / 2;     // children pay half
        }
        System.out.println(pay);
    }
}

// Reads numbers and words from the input. You do not need to change it.
class In {
    [... the In class exactly as in the master rules ...]
}
```

```input
8 120
```

```output
60
```

## [concept] Dry run: step by step (visual)

[...]

> [!STEPS]
> Dry run of Example 5 for age 8 and price 120: pay starts at 120, the check 8 < 12 is true, pay becomes 60, and 60 is printed.
>
> | Step | What happens | Variables | Output |
> |---|---|---|---|
> | 1 | Read age = 8 and price = 120. | age = 8; price = 120 |  |
> | 2 | pay = price = 120: the answer if nothing changes. | age = 8; price = 120; pay = 120 |  |
> | 3 | Check age < 12: 8 < 12 is true, so the block runs. | age = 8; price = 120; pay = 120 |  |
> | 4 | pay = 120 / 2 = 60. | age = 8; price = 120; pay = 60 |  |
> | 5 | Print 60. For age 30 the check would be false and 120 would be printed. | age = 8; price = 120; pay = 60 | 60 |

## [interview] How interviews ask about this

Decisions are tested mostly through edge cases: interviewers ask what your code does at the boundary.

**Q:** How do you test an if condition well?

**A:** With three inputs: one clearly true, one clearly false, and one exactly at the boundary value, because off-by-one mistakes between < and <= only show there.

[...]

## [summary] Summary and revision card

- A condition is true or false, built with `== != < > <= >=`.
[...]

**Card front:** How does if-else choose, and what are the 3 classic traps?

**Card back:** A condition (== != < > <= >=) is true or false; exactly one of if/else runs. Traps: = instead of == (C++ compiles it!), > vs >= at the boundary, and a ; right after if (...). Java strings: equals. Always braces; test both sides and the exact boundary.
`````
### FILE: lessons/if-else-basics/lesson.hg.md
`````markdown
---
slug: if-else-basics
title: "if-else: agar ye, to wo"
stage: S1
chapter: if-else-basics
outcomes:
  - ==, !=, <, >, <= aur >= se conditions likh sakta hai
  - if aur if-else se do raaste bana sakta hai, aur bata sakta hai kaunsa block chalega
---

## [why] Kyun zaroori hai

Ab tak har program har line chalata tha, upar se neeche, har input ke liye ek hi tarah. Asli programs **faisla** karte hain: bachcha aadha deta hai, 33 marks pass hain, even number ek raaste aur odd doosre.

[... every section, the same programs and slides values ...]

**Card front:** if-else kaise chunta hai, aur 3 purane jaal kaunse hain?

**Card back:** Condition (== != < > <= >=) sach ya jhooth; if/else me se bilkul ek chalta hai. Jaal: == ki jagah = (C++ compile kar leta hai!), seema par > banaam >=, aur if (...) ke turant baad ;. Java strings: equals. Hamesha braces; dono taraf aur bilkul seema test karo.
`````
SELF-CHECK: passed (6 files; words: lesson.md ~2300, lesson.hg.md ~2450)

ERRORS THE CONVERTER AND VALIDATOR GIVE
- "text before the first ## [kind] Heading"; "an unknown kind"; "the section ... has no text of its own"
- "a program without its ```output"; "a 7th code block in a section"; "a second slides table in a section";
  "a slides table's first columns are "Step" and "What happens""; "column "Index": a slides table's columns are
  Variables, Array, Stack, Queue, Grid, Output"; "the slides table has 3 steps; the guide asks for 5 to 12"
- "the [summary] section ends with **Card front:** and **Card back:**"
- "quiz.md question 2: two options are marked [x]" / "no **Why:** after the options"
- "lesson.hg.md: the programs, their input or their output differ"; "the slides table's steps or values differ";
  "2 **Q:** / **A:** pairs, the English has 3"; "the search fields are English only: put them in lesson.md"
- "sections: no misconception section"; "sections: the first section is the why"; "the interview section needs 2+
  qa pairs"; "sections: 640 words, a lesson needs at least 800"
- runner: "the code block in "Worked examples" (java) does not print its expected_output"

SELF-CHECK BEFORE THE LAST REPLY
[ ] Six files at the right paths. The plan has exactly the card's number of problems per level, positions from the
    card, distinct slugs, titles and ideas, ratings in the band, 1 blank-starter problem.
[ ] lesson.md: front matter complete; the card's sections in order with the card's kinds (the example section split
    in 2 [example] sections when the card asks for more than 3 examples, and no other change); why first, summary
    last.
[ ] The card's number of worked examples, each whole in C++ and in Java with exact input and output; at most 6 "cpp
    run"/"java run" fences in a section; a slides table where the card asks, last in its section, 5–12 rows.
[ ] Interview: a line, then 2+ Q/A pairs. Summary ends with the card. Quiz: the card's count, 4 options, one [x].
[ ] Words 90–120% of the card's target in English and in Hinglish; simple English; numbers as digits.
[ ] No "![...](...)" image line in the lesson; 1 to 3 "<!-- picture: <name>.webp -->" lines, each with its brief.
[ ] Quiz: the first 5 revise 5 chapters of the card's previous-stage line when the card asks for it.
[ ] Twins: same sections, kinds, programs, slides values, Q/A count, quiz answers; no seo_ keys in lesson.hg.md;
    Roman letters only.
``````

**INPUT** ([CHAPTER-CARDS-S6-S12.md](../../content/briefs/CHAPTER-CARDS-S6-S12.md) se chapter ka poora block, jaise)

``````text
CHAPTER CARD · Parikshaa dsa-cp curriculum · S6 · tree-basics-traversals
stage: S6, DSA 3: trees, BST, trie aur graphs
[... the whole block ...]
folder: content/launch/S6/tree-basics-traversals/ (lesson/ and problems/<slug>/)
author: Parikshaa content team
``````

### P7. CS core: lesson + MCQ (DBMS, OS, CN, OOPs)

Owner: ek lesson aur uske MCQ ek chat me. Jawab: `lessons/<slug>/` (writer kit, P2 jaisa), `picture-briefs/<slug>.md`
aur `mcq/<slug>/item.json` (har MCQ ki ek file). Claude lesson ka course (`dbms`, `os`, `cn`, `ood`), tags aur track me
jagah lagata hai. Catalog ka lakshya: DBMS, OS, CN 55 lessons + 600 MCQ har ek, OOPs 35 + 400.

**COPY THIS**

``````text
JOB P7: ONE CS CORE LESSON (DBMS, OS, Computer Networks or OOP) AND ITS PRACTICE MCQs (English and Hinglish)

ROLE AND GOAL
You write one lesson of Parikshaa's CS core courses, the subjects every placement interview asks about, and a set of
practice MCQs on it. The lesson teaches one topic in 12 to 15 minutes: why it matters, the idea with a diagram as a
table or a step walk, a worked example with real numbers, the common confusions, interview questions with strong
answers, a cheat sheet. The MCQs test understanding: compute a value (an address, a throughput, a normal form), predict
an outcome, pick the right design.

OUTPUT: over several replies
Reply 1: ### FILE: lessons/<slug>/lesson.md            (in parts if long) then NEXT: quiz.md and picture briefs
Reply 2: ### FILE: lessons/<slug>/quiz.md
         ### FILE: picture-briefs/<slug>.md            then NEXT: lesson.hg.md
Reply 3: ### FILE: lessons/<slug>/lesson.hg.md         (in parts if long) then NEXT: quiz.hg.md
Reply 4: ### FILE: lessons/<slug>/quiz.hg.md           then NEXT: MCQs 1 to 10
Reply 5+: ### FILE: mcq/<mcq slug>/item.json, 10 per reply; the last reply ends with SELF-CHECK.
<slug> is the INPUT's lesson slug, e.g. "dbms-normal-forms" (subject first: dbms-, os-, cn-, oop-).

====================================================================
1. THE LESSON (lessons/<slug>/lesson.md), the writer kit's Markdown
====================================================================
Front matter first:
---
slug: <slug>
title: "<English title, at most 60 characters>"
stage: CS
chapter: <slug>
outcomes:
  - <2 to 6 lines, each starting with a verb: what the learner can do after the lesson>
seo_title: "<10 to 60 characters, plain English>"
seo_description: "<120 to 155 characters, plain English>"
seo_keywords: [<4 to 8 phrases, none twice>]
---
Sections, each "## [kind] <English heading>", nothing before the first, in this order:
[why] (2 to 4 short paragraphs: where it shows up in real systems and interviews) · 1 to 4 [concept] (one idea each,
bold the line to remember) · 1 or 2 [example] (a worked example with numbers) · optional [note] (a list to keep) ·
[misconception] ("Many students think X. Actually Y, because Z.") · [interview] (one line of its own, then 3 to 5
"**Q:** ..." / "**A:** ..." paragraph pairs, answers 2 to 5 sentences as a strong candidate says them) · [summary]
(5 to 8 bullets, then "**Card front:** <one question>" and "**Card back:** <about 3 lines>" at its end).
WORDS: 1,600 to 2,200 in English (code and tables count only their words outside code blocks), as many in Hinglish;
the validator fails under 800 in either.
- Diagrams are Markdown tables (a page table, a TCP state table, a normal-form split) or a slides table (below). A
  picture only where a table cannot do it: a line "<!-- picture: <name>.webp -->" alone in its paragraph (never an
  "![...](...)" line: we put that in once the picture exists) and its brief (section 3).
- Code is optional. A small simulation that helps (a page-table lookup, a scheduler) is a whole program run on our
  judge, marked with "run", followed by its input and output:
```python run
<whole program>
```
```input
<what it reads; leave out if nothing>
```
```output
<exactly what it prints>
```
  ("cpp run", "java run", "python run", "c run" and "javascript run" are allowed; SQL and shell are shown as plain
  ```sql / ```text blocks without "run", with their result as a Markdown table.) At most 6 "run" programs in a
  section (input, output and plain code blocks do not count).
- A slides table walks a process step by step (a page lookup, the TCP handshake, a lock wait), as the LAST thing in
  its section, one per section at most:
> [!STEPS]
> <one sentence that says what the whole walk shows>
>
> | Step | What happens | Variables | Output |
> |---|---|---|---|
> | 1 | <one short sentence> | page = 2; offset = 100 | |
  Columns: Step, What happens, then any of Variables, Array, Stack, Queue, Grid, Output. 5 to 12 rows. Variables as
  "name = value" separated by "; " (values AFTER the step); Array/Stack/Queue as [a, *b*, c] (the looked-at item in
  stars); Output lines separated by <br>; a cell that is a comma, bracket or space in backticks; | written \|.
- Callouts: > [!NOTE], > [!TIP], > [!WARNING], > [!SUMMARY], alone on their line, text on "> " lines; step cards
  "> [!STEPS]" + "> 1. **Title**: line". Do not wrap a whole misconception, interview or summary in a callout.

====================================================================
2. THE QUICK CHECK (lessons/<slug>/quiz.md)
====================================================================
3 to 5 questions, each:
## 1. <question>

- [ ] <wrong option: a real confusion>
- [x] <right option>
- [ ] <wrong option>
- [ ] <wrong option>

**Why:** <1 to 3 sentences>
Exactly 4 different options, one [x], spread over the four places.

====================================================================
3. THE PICTURE BRIEFS (picture-briefs/<slug>.md)
====================================================================
# Pictures for <slug>
## <name>.webp
- Where / Draw (no words inside; light background; our own drawing) / Alt (15–300 characters) / Caption (≤ 300) /
  Line for the lesson: ![<alt>](images/<name>.webp "<caption>") / File: WebP or PNG, 1600 px wide or more, ≤ 2 MB.
If the lesson needs no picture, write "# Pictures for <slug>" and the line "None: tables and slides do the job."

====================================================================
4. THE HINGLISH TWINS (lesson.hg.md, quiz.hg.md)
====================================================================
The same front matter EXCEPT the seo_ keys (title and outcomes in Hinglish, slug, stage, chapter unchanged); the same
sections in the same order with the [kind] tags in English; every program, input and output block, every table's
code and numbers, every slides value byte for byte the English (only the sentence and "What happens" in Hinglish);
**Q:**, **A:**, **Card front:**, **Card back:**, **Why:** in English; the same Q/A count; the same quiz options order
and [x]; every `inline code` span and number the same; as many words.

====================================================================
5. THE MCQs (mcq/<mcq slug>/item.json, JSON schema "parikshaa.content/mcq@1")
====================================================================
The INPUT's count (10 per reply). Fields, in this order, no others:
"schema": "parikshaa.content/mcq@1" · "slug": "cs-<dbms|os|cn|oop>-<topic>-<2-digit number>" · "version": 1 ·
"title" (3–160, unique) · "tier": "public" · "text_language": "en" · "difficulty" ("easy" | "medium" | "hard") ·
"section": "cs-dbms" | "cs-os" | "cs-cn" | "cs-oop" · "topic" (one label, e.g. "normalization", "paging",
"tcp") · "tags": {"topics": [...], "patterns": [...], "extra": [...]} · "authoring": {"author": "<INPUT>",
"generated_with": "ai", "originality": "<20+ characters>", "review": {"state": "draft"}} · "kind": "mcq" · "stem"
(Markdown; code or tables allowed) · "options" (EXACTLY 4 different strings, the same form) · "correct" (0 to 3,
spread over the set) · "explanation" (60 to 200 words: why the right one is right, every value shown, and the
mistake behind each wrong one; no ### headings) · "distractors" (one {"option", "mistake"} per wrong option) ·
"time_target_sec" (30 to 120) · "revision_card" {"front", "back"} · "seo" {"title" 10–60, "description" 120–155,
"keywords" 4–8} · "translations": {"hi-Latn": {"title", "stem", "options" (same order; numbers and terms
unchanged), "explanation", "distractors", "revision_card"}}.
No placement, variants, solver, images, media or reserved. A computed answer (an address, a delay, a count) is
worked out in the explanation step by step; check the arithmetic twice.

EXAMPLE 1: the start of a real CS lesson in the writer kit ("[...]" marks text cut here)
### FILE: lessons/dbms-normal-forms/lesson.md
`````markdown
---
slug: dbms-normal-forms
title: "Normal forms: 1NF, 2NF and 3NF on one messy table"
stage: CS
chapter: dbms-normal-forms
outcomes:
  - spot update, insert and delete anomalies in a table
  - write the functional dependencies of a small table and find its key
  - take a table to 3NF and explain what each step removed
seo_title: "Normal forms in DBMS: 1NF, 2NF and 3NF with one example"
seo_description: "Take one messy canteen table to 3NF step by step: find the anomalies, write the functional dependencies, and split out each partial and transitive one."
seo_keywords: [dbms normal forms, 2nf and 3nf, functional dependency, database normalization]
---

## [why] Why this matters

A badly shaped table works fine on day one and quietly corrupts itself by month three: a price changed in one row but not another, a warden's name spelt two ways. Normalisation is the discipline that prevents this. Placement tests ask "which normal form is this table in?", and system design interviews ask you to sketch tables; both need the same skill: **seeing which facts depend on which**.

## [concept] The messy table

Our canteen started with one spreadsheet-style table, `canteen_orders`:

| order_id | roll | name | hostel | warden | items | prices |
|---|---|---|---|---|---|---|
| 1 | 21CS04 | Aditi | Kaveri | Mrs Iyer | Poha, Chai×2 | 30, 10 |
| 2 | 21ME11 | Bilal | Tapti | Mr Bhosle | Samosa×3 | 15 |
| 3 | 21CS04 | Aditi | Kaveri | Mrs Iyer | Chai | 10 |

It has three kinds of trouble, called **anomalies**:

- **Update anomaly:** Kaveri gets a new warden. We must change every row of every Kaveri student; miss one and the data disagrees with itself.
[...]

## [concept] 1NF, 2NF, 3NF

**1NF: one value per cell.** `items` holds a list ("Poha, Chai×2"). We split it so each row is one item of one order, with a `qty` column. Now `(order_id, item)` is the key.

[...]

A one-line memory aid: every non-key column depends on **the key, the whole key, and nothing but the key**.

> [!NOTE]
> A table whose key is a single column is automatically in 2NF once it is in 1NF: there is no "part" of the key to depend on.

[... example, misconception, interview, summary with the card ...]
`````

EXAMPLE 2: one MCQ on the same topic (validated)
### FILE: mcq/cs-dbms-partial-dependency-01/item.json
`````json
{
  "schema": "parikshaa.content/mcq@1",
  "slug": "cs-dbms-partial-dependency-01",
  "version": 1,
  "title": "A teacher column that breaks 2NF",
  "tier": "public",
  "text_language": "en",
  "difficulty": "medium",
  "section": "cs-dbms",
  "topic": "normalization",
  "tags": { "topics": ["normalization"], "patterns": ["functional-dependency"], "extra": ["2nf"] },
  "authoring": {
    "author": "Parikshaa content team",
    "generated_with": "ai",
    "originality": "Written for Parikshaa: our own table, options and explanation; no text from any question bank or book.",
    "review": { "state": "draft" }
  },
  "kind": "mcq",
  "stem": "A college keeps the table `marks(roll, subject, marks, subject_teacher)`. Its key is `(roll, subject)`, and every subject has one teacher: `subject → subject_teacher`. Which normal form does this table break first?",
  "options": ["1NF", "2NF", "3NF", "BCNF"],
  "correct": 1,
  "explanation": "Every cell holds one value, so the table is in 1NF. The key is `(roll, subject)`, but `subject_teacher` depends on `subject` alone, which is only part of the key. A column that depends on part of a composite key is a partial dependency, and 2NF forbids it. So 2NF is the first form it breaks; 3NF and BCNF build on 2NF, so they fail too, but not first. The fix is to move `subject → subject_teacher` into its own table `subjects(subject, subject_teacher)`.",
  "distractors": [
    { "option": 0, "mistake": "thought a repeated teacher name means a cell holds many values" },
    { "option": 2, "mistake": "called every dependency on a non-key a transitive one" },
    { "option": 3, "mistake": "named the strictest form instead of the first one broken" }
  ],
  "time_target_sec": 60,
  "revision_card": {
    "front": "Key (roll, subject), and subject → subject_teacher. Which normal form breaks, and why?",
    "back": "2NF: subject_teacher depends on part of the composite key (a partial dependency). Split out subjects(subject, subject_teacher)."
  },
  "seo": {
    "title": "DBMS 2NF question: partial dependency on a composite key",
    "description": "A DBMS normalization question: find the first normal form a marks table breaks when a teacher column depends on only part of its composite key.",
    "keywords": ["2nf partial dependency", "dbms normalization mcq", "composite key", "functional dependency"]
  },
  "translations": {
    "hi-Latn": {
      "title": "Teacher wala column jo 2NF todta hai",
      "stem": "Ek college table `marks(roll, subject, marks, subject_teacher)` rakhta hai. Iski key `(roll, subject)` hai, aur har subject ka ek teacher hai: `subject → subject_teacher`. Ye table sabse pehle kaunsi normal form todti hai?",
      "options": ["1NF", "2NF", "3NF", "BCNF"],
      "explanation": "Har cell me ek hi value hai, to table 1NF me hai. Key `(roll, subject)` hai, par `subject_teacher` sirf `subject` par tika hai, jo key ka sirf ek hissa hai. Jo column composite key ke ek hisse par tika ho, wo partial dependency hai, aur 2NF ise mana karta hai. Isliye ye table sabse pehle 2NF todti hai; 3NF aur BCNF 2NF ke upar bante hain, to wo bhi fail hote hain, par pehle nahi. Ilaaj: `subject → subject_teacher` ko apni alag table `subjects(subject, subject_teacher)` me le jao.",
      "distractors": [
        { "option": 0, "mistake": "socha ki teacher ka naam dohraana matlab ek cell me kai values" },
        { "option": 2, "mistake": "non-key par har dependency ko transitive maan liya" },
        { "option": 3, "mistake": "pehli tooti form ki jagah sabse sakht form bata di" }
      ],
      "revision_card": {
        "front": "Key (roll, subject), aur subject → subject_teacher. Kaunsi normal form toot-ti hai, aur kyun?",
        "back": "2NF: subject_teacher composite key ke ek hisse par tika hai (partial dependency). subjects(subject, subject_teacher) alag nikaalo."
      }
    }
  }
}
`````
SELF-CHECK: passed (5 lesson files, 1 MCQ)

ERRORS THE GATES GIVE
- lesson: "sections: no misconception section"; "the first section is the why"; "the interview section needs 2+ qa
  pairs"; "sections: 640 words, a lesson needs at least 800"; "the [summary] section ends with **Card front:** and
  **Card back:**"; ""sql run": a program runs in C++, Java, Python, C or JavaScript"; "the code block in "..."
  (python) does not print its expected_output"; twin: "the programs, their input or their output differ", "the
  slides table's steps or values differ", "the search fields are English only"
- MCQ: schema ("options must NOT have fewer than 4 items", "must NOT have duplicate items", "must NOT have additional
  properties"); "correct is past the last option"; "distractors: option 1 is not a wrong option"; twin: "the numbers
  differ", "not translated", "Devanagari"; duplicate titles or stems

SELF-CHECK BEFORE THE LAST REPLY
[ ] Lesson files at lessons/<slug>/, the brief at picture-briefs/<slug>.md, MCQs at mcq/<slug>/item.json.
[ ] Sections in order: why first, concepts, example, misconception, interview (3–5 Q/A), summary with the card.
[ ] 1,600–2,200 words in English and as many in Hinglish; every fact true and current; no vendor marketing.
[ ] Every "run" program whole with exact input and output; SQL only as plain blocks.
[ ] Quiz 3–5 questions, 4 options, one [x]. MCQs: 4 different options, one right, distractors, explanation with
    every value; JSON parses.
[ ] Twins: same structure, code, numbers, slides values, answers; no seo_ keys in lesson.hg.md; Roman letters only.
``````

**INPUT** (aap bharo)

``````text
INPUT FOR P7
subject: dbms                      (dbms | os | cn | oop; Claude sets the course: dbms, os, cn, ood)
lesson slug: dbms-b-plus-tree-index
title idea: How a B+ tree index finds a row fast
must cover: why a full table scan is slow; the B+ tree (keys in inner nodes, rows or pointers in leaves, leaves
  linked); a search walked on numbers; height and disk reads for 10^6 rows; range queries; clustered vs non-clustered;
  when an index does not help; what a placement MCQ usually asks
prerequisites (lesson slugs, optional): dbms-normal-forms
MCQs: 10, slug prefix cs-dbms-index-, first number 01, difficulty easy 3, medium 5, hard 2
author: Parikshaa content team
already written in this subject (do not repeat a lesson or a question idea): <slug: one line, ...>
``````

### P8. SQL problem (SQLite)

Owner: har problem ka naya chat. Jawab: `sql/<slug>/` ki 8–10 files, 3–4 replies me. Claude queries ko asli SQLite
par har dataset par chala kar jaanchta hai.

**COPY THIS**

``````text
JOB P8: ONE SQL PROBLEM (SQLite 3), COMPLETE, in English and Hinglish

ROLE AND GOAL
You write one original SQL practice problem for Parikshaa: a small story with 1 to 3 tables, a task whose result has
exact columns and order, datasets that catch every classic mistake, one reference query, other right queries, wrong
queries a learner really writes, hints, and a short editorial in English and Hinglish. Our judge runs every query on
SQLite 3 against every dataset.

OUTPUT: over 3 or 4 replies
Reply 1: ### FILE: sql/<slug>/item.json
         ### FILE: sql/<slug>/reference.sql
         ### FILE: sql/<slug>/alt-<name>.sql           (1 or 2 other right queries)
         ### FILE: sql/<slug>/wrong-<what>.sql         (2 to 4 wrong queries)
         ### FILE: sql/<slug>/gen.py
         NEXT: editorial.md
Reply 2: ### FILE: sql/<slug>/editorial.md              then NEXT: editorial.hg.md
Reply 3: ### FILE: sql/<slug>/editorial.hg.md           then SELF-CHECK
<slug> starts with "sql-" (the INPUT gives it or the story names it), lowercase letters, digits and "-".

THE ITEM (sql/<slug>/item.json, schema "parikshaa.content/sql-problem@1"); these fields in this order, no others
- "schema", "slug", "version": 1, "title" (3–160, unique), "tier": "public", "text_language": "en"
- "difficulty" and "level": L1 with "easy", L2 with "medium", L3 with "hard"
- "tags": {"topics": [...], "patterns": [...], "extra": [...]} (lowercase labels)
- "authoring": {"author": "<INPUT>", "generated_with": "ai", "originality": "<20+ characters>", "review":
  {"state": "draft"}}
- "dialect": "sqlite"
- "stem": Markdown: the story in 2 or 3 sentences; "**Tables**" with one Markdown table per SQL table (Column | Type |
  Meaning; keys and NULL said); "**Task:**" the exact result columns, their names, the row order (with a full
  tie-break) or "in any order", what happens with NULLs, ties and no rows.
- "schema_sql": CREATE TABLE statements only, the same for every dataset; INTEGER, TEXT, REAL; dates as ISO text
  ('2026-11-17').
- "datasets": 6 to 12 entries {"id": "<a-z0-9_- id>", "hidden": <bool>, "purpose": <one below>, "rows_sql":
  "<INSERT statements; "" for empty tables>" OR "gen": {"src": {"$file": "gen.py"}, "args": "<one line>"},
  "expected": "<rows: tab between columns, one row a line, NULL for null>" (samples only), "explanation": "<why>"
  (samples only)}. Purposes: "sample" (1 or 2, hidden false, required), "empty" (required), "many-rows" (from gen,
  required), "ties" (required when the order or a ranking matters, or the stem says rank, top, highest, lowest,
  first or latest), "null" (when a column can be NULL), "duplicates", "fewer-rows" (a "top 3" with only 2 rows),
  "edge", "random". Every other dataset hidden. Each dataset's rows and result stay under 900 KB.
- "order_matters": true only when the stem fixes a total order with a tie-break; else false (any order is accepted).
- "reference": {"$file": "reference.sql"} · "alternatives": [{"$file": "alt-<name>.sql"}] (each gives the same rows
  on every dataset)
- "wrong": 2 to 4 {"src": {"$file": "wrong-<what>.sql"}, "why": "<the mistake>"}; each must fail at least one dataset
  (an inner join for a left join, COUNT(*) for COUNT(column), WHERE for HAVING, RANK for DENSE_RANK, a missing
  tie-break, a filter in WHERE that empties a LEFT JOIN). Add the dataset that catches it.
- "starter": a comment saying the result's columns and order, then a SELECT that runs but does not pass.
- "hints": exactly 3, 10 to 600 characters, no code blocks.
- "approaches": 1 to 3 {"name": "<3+ characters, e.g. LEFT JOIN + COUNT(column)>", "summary": "<20+ characters>"}
- "editorial": {"$file": "editorial.md"} · "editorial_length": {"form": "standard", "target_words": <easy 600,
  medium 900, hard 1200>}
- "revision_card": {"front", "back"} · "related": up to 8 sql- slugs from the INPUT (or leave it out)
- "seo": {"title" 10–60, "description" 120–155, "keywords" 4–8}, plain English
- "translations": {"hi-Latn": {"title", "stem", "hints" (3, in order), "approaches" ([{"name", "summary"}], matched by
  name), "editorial": {"$file": "editorial.hg.md"}, "revision_card"}}. Table names, column names, SQL and values stay
  exactly as in English, in backticks; the same numbers and `code` spans; the same number of tables.

SQLITE RULES (the gate checks the reference; the judge runs them all)
No RIGHT JOIN, no FULL JOIN, no DATEDIFF, no TOP, no ISNULL. Use LEFT JOIN, COALESCE, IFNULL, julianday(),
strftime(), date(), LIMIT, window functions (ROW_NUMBER, RANK, DENSE_RANK, SUM OVER), CTEs (WITH). Every column of the
result named exactly as the stem says.

gen.py: Python 3; reads ONE line of arguments from standard input (e.g. "seed rooms rows"), seeds random.Random,
prints INSERT statements (in chunks of at most 250 rows); no files, no network.

THE EDITORIAL (editorial.md, standard form)
- Exactly five ## headings in order. English: ## Problem · ## Understand The Problem · ## Coming Up With The Solution
  · ## Writing The Solution · ## Testing / Reflection. Hinglish: ## Samasya · ## Samasya samjho · ## Hal tak pahuncho
  · ## Code likho · ## Jaancho aur seekho.
- Its target in EACH language (easy 600, medium 900, hard 1200 words outside code blocks; the gate fails below 85%).
- At least 1 "> **Note:** " line (the Hinglish has the same number), at least 1 "**Why this example?**" (Hinglish
  "**Kyun ye example?**"), the line [[code-tabs]] alone in Writing The Solution (the reference and alternatives show
  there), the words "time complexity" in Testing / Reflection (Hinglish: also the word "samay").
- Understand: the questions (which rows appear, who counts, NULLs, ties, the order). Coming Up: 2 or 3 small cases
  with "Why this example?", the observations that pick the join and the aggregate, the trap. Writing: sanity checks,
  then [[code-tabs]]. Testing: a dry run on the sample, the time complexity (scan, sort, index), observations, common
  mistakes, a follow-up, a last bold line.
- The Hinglish twin: every code block and `inline code` the same, numbers the same, as long as the English.

EXAMPLE (a real L1 problem, complete and validated in both languages)
### FILE: sql/sql-hostel-room-headcount/item.json
`````json
{
  "schema": "parikshaa.content/sql-problem@1",
  "slug": "sql-hostel-room-headcount",
  "version": 1,
  "title": "Hostel rooms: who is staying, and how many beds are free?",
  "tier": "public",
  "text_language": "en",
  "difficulty": "easy",
  "level": "L1",
  "tags": {
    "topics": [
      "joins",
      "grouping"
    ],
    "patterns": [
      "left-join-count"
    ],
    "extra": [
      "null-handling"
    ]
  },
  "authoring": {
    "author": "Parikshaa content team",
    "generated_with": "ai",
    "originality": "Written for Parikshaa: our own hostel story, tables, datasets, queries and editorial; no text from any problem site.",
    "review": {
      "state": "draft"
    }
  },
  "dialect": "sqlite",
  "stem": "The warden of a girls' hostel wants a bed chart before the new semester: for **every room**, how many students stay in it now and how many beds are free.\n\n**Tables**\n\n`rooms`\n\n| Column | Type | Meaning |\n|---|---|---|\n| `room_no` | INTEGER, primary key | |\n| `block` | TEXT, not null | `'A'`, `'B'`, ... |\n| `capacity` | INTEGER, not null | Beds in the room |\n\n`allotments`\n\n| Column | Type | Meaning |\n|---|---|---|\n| `allot_id` | INTEGER, primary key | |\n| `room_no` | INTEGER, not null | The room |\n| `student_name` | TEXT, not null | |\n| `checked_out_on` | TEXT | ISO date she left; **NULL while she still stays** |\n\n**Task:** return one row per room with `room_no`, `block`, `staying` (students in it now) and `free_beds` (`capacity - staying`). Rooms with nobody in them appear too, with `staying` 0. Sort by `block`, then `room_no`, both ascending. With no rooms, return no rows.",
  "schema_sql": "CREATE TABLE rooms (\n  room_no INTEGER PRIMARY KEY,\n  block TEXT NOT NULL,\n  capacity INTEGER NOT NULL\n);\nCREATE TABLE allotments (\n  allot_id INTEGER PRIMARY KEY,\n  room_no INTEGER NOT NULL REFERENCES rooms(room_no),\n  student_name TEXT NOT NULL,\n  checked_out_on TEXT\n);",
  "datasets": [
    {
      "id": "sample-1",
      "hidden": false,
      "purpose": "sample",
      "rows_sql": "INSERT INTO rooms VALUES (101, 'A', 3), (102, 'A', 2), (201, 'B', 3), (202, 'B', 1);\nINSERT INTO allotments VALUES (1, 101, 'Aditi', NULL), (2, 101, 'Bina', '2026-07-31'), (3, 101, 'Charu', NULL), (4, 102, 'Deepa', '2026-06-30'), (5, 201, 'Esha', NULL), (6, 201, 'Fiza', NULL), (7, 201, 'Gauri', NULL);",
      "expected": "101\tA\t2\t1\n102\tA\t0\t2\n201\tB\t3\t0\n202\tB\t0\t1\n",
      "explanation": "Bina and Deepa have checked out, so they take no bed. Room 102 (everyone left) and room 202 (never used) still appear with 0 staying."
    },
    {
      "id": "empty",
      "hidden": true,
      "purpose": "empty",
      "rows_sql": ""
    },
    {
      "id": "all-current",
      "hidden": true,
      "purpose": "null",
      "rows_sql": "INSERT INTO rooms VALUES (11, 'C', 2), (12, 'C', 2), (13, 'C', 4);\nINSERT INTO allotments VALUES (1, 11, 'Hema', NULL), (2, 11, 'Isha', NULL), (3, 13, 'Jyoti', NULL);"
    },
    {
      "id": "same-counts",
      "hidden": true,
      "purpose": "ties",
      "rows_sql": "INSERT INTO rooms VALUES (305, 'B', 2), (301, 'B', 2), (110, 'A', 2), (303, 'A', 2);\nINSERT INTO allotments VALUES (1, 305, 'Kavya', NULL), (2, 301, 'Leela', NULL), (3, 110, 'Meera', NULL), (4, 303, 'Neha', NULL);"
    },
    {
      "id": "no-allotments",
      "hidden": true,
      "purpose": "fewer-rows",
      "rows_sql": "INSERT INTO rooms VALUES (1, 'D', 1), (2, 'D', 3);"
    },
    {
      "id": "everyone-left",
      "hidden": true,
      "purpose": "edge",
      "rows_sql": "INSERT INTO rooms VALUES (21, 'E', 2), (22, 'E', 1);\nINSERT INTO allotments VALUES (1, 21, 'Pari', '2026-03-01'), (2, 21, 'Ruhi', '2026-04-15'), (3, 22, 'Sana', NULL), (4, 21, 'Tara', '2026-05-20');"
    },
    {
      "id": "big-hostel",
      "hidden": true,
      "purpose": "many-rows",
      "gen": {
        "src": {
          "$file": "gen.py"
        },
        "args": "11 400 900"
      }
    }
  ],
  "order_matters": true,
  "reference": {
    "$file": "reference.sql"
  },
  "alternatives": [
    {
      "$file": "alt-subquery.sql"
    }
  ],
  "wrong": [
    {
      "src": {
        "$file": "wrong-count-star.sql"
      },
      "why": "COUNT(*) counts the one all-NULL row a LEFT JOIN makes for an empty room, so empty rooms show 1 staying."
    },
    {
      "src": {
        "$file": "wrong-inner-join.sql"
      },
      "why": "An inner join drops every room with no current student."
    },
    {
      "src": {
        "$file": "wrong-filter-in-where.sql"
      },
      "why": "The checkout test in WHERE throws away the joined rows of a room whose students all left, so that room disappears."
    }
  ],
  "starter": "-- One row per room: room_no, block, staying, free_beds.\n-- Sorted by block, then room_no.\nSELECT room_no, block, 0 AS staying, capacity AS free_beds\nFROM rooms;",
  "hints": [
    "Every room must appear, even an empty one. Which table should the query start from, and which join keeps all its rows?",
    "After a LEFT JOIN an empty room still makes one row, with NULLs on the right. What does COUNT(*) say for it, and what does COUNT(a.allot_id) say?",
    "LEFT JOIN allotments with both the room and checked_out_on IS NULL in the ON clause, then GROUP BY the room and COUNT(a.allot_id)."
  ],
  "approaches": [
    {
      "name": "LEFT JOIN + COUNT(column)",
      "summary": "Join each room to its current allotments (the checkout test in ON) and count a right-table column, which is 0 for an empty room."
    },
    {
      "name": "Correlated subquery",
      "summary": "For each room, count its current allotments in a subquery. COUNT(*) over zero rows is 0, so empty rooms are handled for free."
    }
  ],
  "editorial": {
    "$file": "editorial.md"
  },
  "editorial_length": {
    "form": "standard",
    "target_words": 600
  },
  "revision_card": {
    "front": "Count child rows per parent, keeping parents with no children. Which join, which COUNT, and where does a filter on the child go?",
    "back": "LEFT JOIN from the parent; COUNT(child.id), not COUNT(*) (the empty parent's NULL row would count as 1); a filter on the child goes in ON, or the empty parents vanish. A correlated COUNT(*) subquery avoids both traps."
  },
  "related": [
    "sql-canteen-no-order-month",
    "sql-metro-recharge-having"
  ],
  "seo": {
    "title": "SQL LEFT JOIN with COUNT: free beds in every hostel room",
    "description": "Count current students and free beds for every hostel room in SQLite, keeping empty rooms with a LEFT JOIN and COUNT of a column, not COUNT(*).",
    "keywords": [
      "sql left join count",
      "count per group with zero",
      "sqlite practice",
      "sql interview question"
    ]
  },
  "translations": {
    "hi-Latn": {
      "title": "Hostel ke rooms: kaun reh raha hai, aur kitne beds khaali hain?",
      "stem": "Ek girls' hostel ki warden naye semester se pehle bed chart chahti hai: **har room** ke liye, usme abhi kitni students reh rahi hain aur kitne beds khaali hain.\n\n**Tables**\n\n`rooms`\n\n| Column | Type | Matlab |\n|---|---|---|\n| `room_no` | INTEGER, primary key | |\n| `block` | TEXT, not null | `'A'`, `'B'`, ... |\n| `capacity` | INTEGER, not null | Room me beds |\n\n`allotments`\n\n| Column | Type | Matlab |\n|---|---|---|\n| `allot_id` | INTEGER, primary key | |\n| `room_no` | INTEGER, not null | Room |\n| `student_name` | TEXT, not null | |\n| `checked_out_on` | TEXT | Jis ISO date ko wo gayi; **jab tak wo reh rahi hai tab tak NULL** |\n\n**Kaam:** har room ki ek row lautao jisme `room_no`, `block`, `staying` (abhi us room me reh rahi students) aur `free_beds` (`capacity - staying`) ho. Jin rooms me koi nahi, wo bhi aayein, `staying` 0 ke saath. Pehle `block`, phir `room_no` se sort karo, dono ascending. Koi room na ho to koi row mat lautao.",
      "hints": [
        "Har room dikhna chahiye, khaali wala bhi. Query kis table se shuru ho, aur kaunsa join uski saari rows rakhta hai?",
        "LEFT JOIN ke baad khaali room bhi ek row banata hai, right side par NULLs ke saath. Uske liye COUNT(*) kya bolta hai, aur COUNT(a.allot_id) kya bolta hai?",
        "allotments ko LEFT JOIN karo, room aur checked_out_on IS NULL dono ON clause me rakh kar, phir room se GROUP BY karo aur COUNT(a.allot_id) lo."
      ],
      "approaches": [
        {
          "name": "LEFT JOIN + COUNT(column)",
          "summary": "Har room ko uske abhi ke allotments se jodo (checkout wala test ON me) aur right table ka ek column gino, jo khaali room ke liye 0 hota hai."
        },
        {
          "name": "Correlated subquery",
          "summary": "Har room ke liye uske abhi ke allotments ek subquery me gino. Zero rows par COUNT(*) 0 hota hai, isliye khaali rooms apne aap sambhal jaate hain."
        }
      ],
      "editorial": {
        "$file": "editorial.hg.md"
      },
      "revision_card": {
        "front": "Har parent ke child rows gino, bina child wale parents bhi rakh kar. Kaunsa join, kaunsa COUNT, aur child par filter kahan jaata hai?",
        "back": "Parent se LEFT JOIN; COUNT(child.id), COUNT(*) nahi (khaali parent ki NULL row 1 gini jaayegi); child par filter ON me, warna khaali parents gayab. Correlated COUNT(*) subquery dono jaal se bachati hai."
      }
    }
  }
}
`````
### FILE: sql/sql-hostel-room-headcount/reference.sql
`````sql
SELECT r.room_no,
       r.block,
       COUNT(a.allot_id) AS staying,
       r.capacity - COUNT(a.allot_id) AS free_beds
FROM rooms AS r
LEFT JOIN allotments AS a
  ON a.room_no = r.room_no
 AND a.checked_out_on IS NULL
GROUP BY r.room_no, r.block, r.capacity
ORDER BY r.block, r.room_no;
`````
### FILE: sql/sql-hostel-room-headcount/alt-subquery.sql
`````sql
SELECT room_no, block, staying, capacity - staying AS free_beds
FROM (
  SELECT r.room_no, r.block, r.capacity,
         (SELECT COUNT(*)
          FROM allotments AS a
          WHERE a.room_no = r.room_no
            AND a.checked_out_on IS NULL) AS staying
  FROM rooms AS r
)
ORDER BY block, room_no;
`````
### FILE: sql/sql-hostel-room-headcount/wrong-count-star.sql
`````sql
SELECT r.room_no, r.block,
       COUNT(*) AS staying,
       r.capacity - COUNT(*) AS free_beds
FROM rooms AS r
LEFT JOIN allotments AS a
  ON a.room_no = r.room_no
 AND a.checked_out_on IS NULL
GROUP BY r.room_no, r.block, r.capacity
ORDER BY r.block, r.room_no;
`````
### FILE: sql/sql-hostel-room-headcount/wrong-inner-join.sql
`````sql
SELECT r.room_no, r.block,
       COUNT(a.allot_id) AS staying,
       r.capacity - COUNT(a.allot_id) AS free_beds
FROM rooms AS r
JOIN allotments AS a ON a.room_no = r.room_no
WHERE a.checked_out_on IS NULL
GROUP BY r.room_no, r.block, r.capacity
ORDER BY r.block, r.room_no;
`````
### FILE: sql/sql-hostel-room-headcount/wrong-filter-in-where.sql
`````sql
SELECT r.room_no, r.block,
       COUNT(a.allot_id) AS staying,
       r.capacity - COUNT(a.allot_id) AS free_beds
FROM rooms AS r
LEFT JOIN allotments AS a ON a.room_no = r.room_no
WHERE a.checked_out_on IS NULL
GROUP BY r.room_no, r.block, r.capacity
ORDER BY r.block, r.room_no;
`````
### FILE: sql/sql-hostel-room-headcount/gen.py
`````python
# Args: seed rooms allotments. Prints INSERTs for a big hostel.
import random
import sys

seed, n, m = map(int, sys.stdin.readline().split())
rng = random.Random(seed)
names = ["Aditi", "Bina", "Charu", "Deepa", "Esha", "Fiza", "Gauri", "Hema", "Isha", "Jyoti", "Kavya", "Leela"]
rooms = []
for i in range(n):
    block = "ABCDE"[i % 5]
    rooms.append((100 + i, block, rng.choice([1, 2, 3, 4])))
print("INSERT INTO rooms VALUES\n" + ",\n".join(f"({r}, '{b}', {c})" for r, b, c in rooms) + ";")
rows = []
for j in range(1, m + 1):
    room = rng.choice(rooms)[0]
    left = "NULL" if rng.random() < 0.6 else f"'2026-{rng.randint(1, 10):02d}-{rng.randint(1, 28):02d}'"
    rows.append(f"({j}, {room}, '{rng.choice(names)}', {left})")
for i in range(0, len(rows), 250):
    print("INSERT INTO allotments VALUES\n" + ",\n".join(rows[i:i + 250]) + ";")
`````
NEXT: editorial.md
### FILE: sql/sql-hostel-room-headcount/editorial.md
`````markdown
## Problem

**For every hostel room, show how many students stay in it now and how many beds are free, sorted by block and room.**

In the first sample, room 101 has Aditi and Charu (Bina has left), so 2 staying and 1 free bed. Room 102's only student has checked out, and room 202 never had anyone: both still appear, with 0 staying.

## Understand The Problem

Questions first, then SQL.

> **Note:** Most wrong answers to "count per group" questions come from one forgotten group: the one with zero rows. Always ask "can a group be empty?"

- **Which rooms appear?** Every room in `rooms`, even an empty one. So `rooms` drives the query.
- **Who counts as staying?** An allotment with `checked_out_on IS NULL`. A student who checked out in July does not take a bed.
- **Output:** `room_no`, `block`, `staying`, `free_beds`, sorted by `block`, then `room_no`.
- **Can `free_beds` go negative?** No: the hostel never puts more students in a room than its capacity.

## Coming Up With The Solution

Three small cases.

1. A room with two current students. **Why this example?** The normal case: count 2.
2. A room whose only student has left. **Why this example?** It has allotment rows, but none of them count.
3. A room with no allotment row at all. **Why this example?** The join finds nothing; it must still show 0.

The first sample has all three, so we use it.

**Observation 1:** "every room, even with nothing to count" means `LEFT JOIN` from `rooms`.

**Observation 2:** after a `LEFT JOIN`, an empty room still gives one row, with the allotment columns NULL. `COUNT(*)` counts that row and says 1. `COUNT(a.allot_id)` counts only non-NULL ids and says 0. **Count a column of the right table, never `*`.**

**Observation 3:** "currently staying" decides which allotments *match*, so it goes into `ON`. Put it in `WHERE` instead and room 102 disappears: its one row (Deepa, checked out) is joined, then thrown away by `WHERE`, and nothing is left to group.

> **Note:** A quick test for any `LEFT JOIN`: does the `WHERE` clause mention the right-hand table? If it does, you have probably turned it back into an inner join.

## Writing The Solution

Sanity checks: `LEFT JOIN` from `rooms`; the checkout condition in `ON`; `COUNT(a.allot_id)`; `free_beds` from the same count; the sort is `block, room_no`. The second tab counts with a correlated subquery instead, which never has the `COUNT(*)` problem because `COUNT(*)` over zero rows is 0.

[[code-tabs]]

## Testing / Reflection

Dry run on the first sample: room 101 joins Aditi and Charu (Bina fails the `ON`), count 2, free 3 − 2 = 1. Room 102 joins nothing, count 0, free 2. Room 201 joins three, free 0. Room 202 joins nothing, free 1. Sorted by block then room: 101, 102, 201, 202.

**Time complexity:** one pass over `allotments` to join (with an index on `allotments.room_no`, each room probes in `O(log A)`), then grouping by room, so about `O((R + A) log A)` for `R` rooms and `A` allotments. Space: one group per room.

Observations:

- Empty groups need an outer join *and* a count of a right-table column.
- A condition on the optional table goes in `ON`.
- A subquery count is a clean way around both traps.

**Common mistakes:** `COUNT(*)` (empty rooms show 1); an inner join (empty rooms vanish); the checkout test in `WHERE` (rooms whose students all left vanish).

**Follow-ups:** list only rooms with a free bed (add `HAVING r.capacity - COUNT(a.allot_id) > 0`; it filters groups, so it goes after `GROUP BY`, not in `WHERE`); show free beds per block (group the result above by `block` and sum `free_beds`, or join and group by `block` directly, still counting `a.allot_id`).

**Every group, including the empty ones: that is what LEFT JOIN plus COUNT(column) gives you.**
`````
NEXT: editorial.hg.md
### FILE: sql/sql-hostel-room-headcount/editorial.hg.md
`````markdown
## Samasya

**Har hostel room ke liye dikhao ki usme abhi kitni students reh rahi hain aur kitne beds khaali hain, block aur room ke kram me.**

Pehle sample me room 101 me Aditi aur Charu hain (Bina ja chuki hai), to 2 reh rahi hain aur 1 bed khaali hai. Room 102 ki akeli student checkout kar chuki hai, aur room 202 me kabhi koi tha hi nahi: dono phir bhi dikhte hain, 0 reh rahi ke saath.

## Samasya samjho

Pehle sawaal, phir SQL.

> **Note:** "Har group ki ginti" wale sawaalon ke zyaadatar galat jawab ek bhoole hue group se aate hain: wo group jisme zero rows hain. Hamesha poochho "kya koi group khaali ho sakta hai?"

- **Kaunse rooms dikhenge?** `rooms` ka har room, khaali wala bhi. Isliye query `rooms` se chalti hai.
- **Kaun "reh rahi" maani jaayegi?** Wo allotment jisme `checked_out_on IS NULL` hai. Jo student July me checkout kar chuki, wo bed nahi leti.
- **Output:** `room_no`, `block`, `staying`, `free_beds`, pehle `block` se, phir `room_no` se sort.
- **Kya `free_beds` negative ho sakta hai?** Nahi: hostel kabhi room ki capacity se zyada students nahi rakhta.

## Hal tak pahuncho

Teen chhote cases.

1. Ek room jisme abhi do students hain. **Kyun ye example?** Aam case: ginti 2.
2. Ek room jiski akeli student ja chuki hai. **Kyun ye example?** Isme allotment rows hain, par unme se koi nahi ginti.
3. Ek room jiski koi allotment row hi nahi. **Kyun ye example?** Join ko kuch nahi milta; phir bhi 0 dikhna chahiye.

Pehle sample me teeno hain, isliye hum wahi lete hain.

**Observation 1:** "har room, chahe ginne ko kuch na ho" ka matlab hai `rooms` se `LEFT JOIN`.

**Observation 2:** `LEFT JOIN` ke baad khaali room bhi ek row deta hai, jisme allotment ke columns NULL hote hain. `COUNT(*)` us row ko ginta hai aur 1 bolta hai. `COUNT(a.allot_id)` sirf non-NULL ids ginta hai aur 0 bolta hai. **Right table ka ek column gino, kabhi `*` nahi.**

**Observation 3:** "abhi reh rahi" tay karta hai ki kaunse allotments *match* karte hain, isliye ye `ON` me jaata hai. Ise `WHERE` me daalo to room 102 gayab ho jaata hai: uski ek row (Deepa, checkout ho chuki) join hoti hai, phir `WHERE` use phenk deta hai, aur group karne ko kuch nahi bachta.

> **Note:** Kisi bhi `LEFT JOIN` ka ek jaldi test: kya `WHERE` clause right-hand table ka naam leta hai? Agar haan, to shayad tumne use wapas inner join bana diya hai.

## Code likho

Sanity checks: `rooms` se `LEFT JOIN`; checkout wali condition `ON` me; `COUNT(a.allot_id)`; `free_beds` usi ginti se; sort `block, room_no` hai. Doosra tab correlated subquery se ginta hai, jisme `COUNT(*)` wali dikkat kabhi nahi aati, kyunki zero rows par `COUNT(*)` 0 hota hai.

[[code-tabs]]

## Jaancho aur seekho

Pehle sample par dry run: room 101 Aditi aur Charu se judta hai (Bina `ON` me fail hoti hai), ginti 2, khaali 3 − 2 = 1. Room 102 kisi se nahi judta, ginti 0, khaali 2. Room 201 teen se judta hai, khaali 0. Room 202 kisi se nahi judta, khaali 1. Block phir room ke kram me: 101, 102, 201, 202.

**Time complexity (samay):** join ke liye `allotments` par ek pass (`allotments.room_no` par index ho to har room `O(log A)` me dhoondhta hai), phir room ke hisaab se grouping, to `R` rooms aur `A` allotments ke liye lagbhag `O((R + A) log A)`. Space: har room ka ek group.

Observations:

- Khaali groups ke liye outer join *aur* right table ke column ki ginti, dono chahiye.
- Optional table par condition `ON` me jaati hai.
- Subquery wali ginti dono jaal se bachne ka saaf tareeka hai.

**Aam galtiyan:** `COUNT(*)` (khaali rooms 1 dikhate hain); inner join (khaali rooms gayab); checkout wala test `WHERE` me (jin rooms ki saari students ja chuki, wo gayab).

**Follow-ups:** sirf wo rooms dikhao jinme khaali bed hai (`HAVING r.capacity - COUNT(a.allot_id) > 0` jodo; ye groups ko filter karta hai, isliye `GROUP BY` ke baad jaata hai, `WHERE` me nahi); har block ke khaali beds dikhao (upar ke result ko `block` se group karke `free_beds` jodo, ya seedha join karke `block` se group karo, ab bhi `a.allot_id` ginte hue).

**Har group, khaali wale bhi: yahi LEFT JOIN aur COUNT(column) deta hai.**
`````
SELF-CHECK: passed (9 files; words: editorial.md ~640, editorial.hg.md ~690)

ERRORS THE GATES GIVE
- "datasets: no sample dataset" / "no empty dataset" / "no many-rows dataset"; "datasets: no ties dataset, and the
  order or ranking matters"; "datasets: none is hidden"; "datasets x: give rows_sql or gen, not both or neither";
  "datasets: ids repeat"; "datasets: no null dataset" (a warning)
- "reference: RIGHT/FULL JOIN is not in older SQLite"; runner: "the reference does not pass: ...", "alternative 1 does
  not pass: ...", "the wrong solution (sql, <why>) passes every test: the tests are too weak to catch it", "dataset
  many: its generator failed: ..."
- editorial: the five headings; "N words, below 85% of the target 900"; Notes; "Why this example?"; [[code-tabs]];
  "no time complexity"
- twin: numbers, `code` spans, code blocks, "not translated", Devanagari

SELF-CHECK BEFORE THE LAST REPLY
[ ] All files at sql/<slug>/; item.json parses; every $file it names was given.
[ ] Run the reference in your head on every literal dataset; the sample's "expected" is exactly its rows (tabs
    between columns, NULL for null, one row a line).
[ ] Datasets cover sample, empty, many-rows, and ties/null where needed; each wrong query fails at least one.
[ ] SQLite only; the result's column names and order as the stem says; order_matters true only with a tie-break.
[ ] Editorial: headings, length, Note, "Why this example?", [[code-tabs]], time complexity, in both languages.
[ ] Hinglish: same SQL, names, numbers and tables; Roman letters only.
``````

**INPUT** (aap bharo)

``````text
INPUT FOR P8
slug: sql-<short-name>           (or: choose one from the story)
level: L2 (medium)               (L1 easy · L2 medium · L3 hard)
concept: DENSE_RANK with ties, top 2 per group
editorial target: 900 words      (L1 600 · L2 900 · L3 1200)
related (optional, existing SQL slugs): sql-branch-top-two-scores, sql-hostel-room-headcount
author: Parikshaa content team
already written (do not repeat a story or a concept): <slug: one line, ...>
``````

### P9. System design case (HLD ya LLD), sirf English

Owner: Learn par system design ka page abhi nahi bana, isliye ye items draft rehte hain (kam zaroori). Har case ka naya
chat. Jawab: `design/<slug>/item.json` aur `design/<slug>/reference.md`. Is type me Hinglish nahi hota (format ka
niyam).

**COPY THIS**

``````text
JOB P9: ONE SYSTEM DESIGN CASE (HLD: a high-level design; or LLD: a low-level design with a runnable kata), English only

ROLE AND GOAL
You write one design interview case the way a strong interviewer runs it in 45 minutes: the ask, the scope
questions with the answers we assume, the requirements with numbers, and a reference walkthrough in the order a
strong candidate speaks. HLD adds estimates our gate checks as numbers, the components, the API, the data model, a
diagram and deep dives. LLD adds entities, patterns, a class diagram and a kata: a small program in at least two
languages that our judge runs on tests, plus a change request. This type is ENGLISH ONLY: no "translations" field.

OUTPUT
Reply 1: ### FILE: design/<slug>/item.json        then NEXT: reference.md
Reply 2: ### FILE: design/<slug>/reference.md     (in parts if long) then SELF-CHECK
<slug>: "hld-<name>" or "lld-<name>", lowercase letters, digits and "-".

THE ITEM (schema "parikshaa.content/system-design@1"); only these fields
Both modes: "schema", "slug", "version": 1, "title", "tier": "public", "text_language": "en", "mode": "hld" | "lld",
"difficulty", "tags", "authoring" ({"author", "generated_with": "ai", "originality", "review": {"state": "draft"}}),
"time_minutes": 45, "scenario" (Markdown: the ask as an interviewer gives it, Indian context where natural: UPI,
railway booking, food delivery, a college portal), "clarifying_questions" (5 to 8 {"q", "a"}: the answers we assume),
"requirements" ({"functional": [3+ strings], "non_functional": [2+ {"name", "target"} with numbers: QPS, p99 latency,
availability, durability], "out_of_scope": [...]}), "diagram" (a visual {"id", "kind": "mermaid", "alt": 15+
characters, "data": {"source": "<Mermaid text: flowchart for HLD, classDiagram for LLD>"}}), "rubric" (5 to 8 {"id",
"criterion" (10+ characters), "weight" (1–100), "checked_by": "tests" | "auto" | "review" | "ai-feedback"}; the weights
sum to exactly 100; ai-feedback at most 20 in all), "reference_solution": {"$file": "reference.md"},
"concept_checks" (3 to 5 inline MCQs {"stem", "options" (4 different), "correct" (0–3), "explanation"}),
"follow_ups" (3+ strings), "trade_offs" (3+ strings), "failure_modes" (3+ strings), "revision_card" {"front", "back"}.
HLD adds: "estimates" (3 to 6 {"id", "question", "answer" (a number), "tolerance_pct" (10–25), "unit", "working"
(the arithmetic in words and numbers), "solver" (Python 3 that prints the number: the gate holds "answer" to it)}),
"expected_components" (6 to 12 {"name", "why" (10+ characters), "must": true | false}), "api" (3 to 6 strings like
"POST /orders {...} → ..."), "data_model" (a string), "deep_dives" (2 to 4 {"topic", "body" (Markdown)}).
LLD adds: "entities" (3 to 8 {"name", "responsibility"}), "patterns" (1+ {"name", "why"}), "kata": {
"io_protocol" (Markdown: the commands on standard input and the exact lines printed),
"implementations": at least 2 languages (java, python, cpp), each {"language", "files" (the starter: classes and
signatures with TODO bodies that build and fail; the driver "Main"/"main.py" with "editable": false), "solution_files"
(the same paths, filled in, passing every test), "change_files" (the solution after the change request),
"bundle_order" (files in dependency order, the driver last)},
"tests" (8 to 15 {"id", "input", "expected", "hidden"}, the same for every language, at least 2 visible),
"change_request" ({"description": "<a new requirement>", "tests": [2 to 5 tests the old solution fails]})}.
Joining rules (our runner joins the files into one): Python and JavaScript files flat at the top level, imported as
"import library"; Java with no package line and only Main public; C++ headers with include guards.

THE REFERENCE WALKTHROUGH (reference.md)
1,200 to 2,500 words of Markdown, in the order a strong candidate speaks: restate the ask in one bold line; the
numbers first (use the estimates by their id); the happy path, numbered, pointing at the diagram with
[[visual:<diagram id>]]; the hard parts (one ## each: correctness under concurrency, the slow or failing dependency,
the hot key); data model and API; trade-offs argued with numbers; what fails and how we notice; what we would change
at 10 times the load. "> **Note:** " callouts for interview tips. Simple English.

EXAMPLE 1: a real HLD case (validated)
### FILE: design/hld-canteen-preorder/item.json
`````json
{
  "schema": "parikshaa.content/system-design@1",
  "slug": "hld-canteen-preorder",
  "version": 1,
  "title": "Campus canteen pre-ordering at lunch rush",
  "tier": "public",
  "text_language": "en",
  "mode": "hld",
  "difficulty": "medium",
  "tags": {
    "topics": [
      "inventory",
      "queues"
    ],
    "patterns": [
      "reservation",
      "idempotency",
      "time-slots"
    ],
    "extra": [
      "payments"
    ]
  },
  "authoring": {
    "author": "Parikshaa content team",
    "generated_with": "ai+human",
    "originality": "Written for Parikshaa: our own canteen pre-order design case, examples, code, quiz and explanations; no text from any site, book or course.",
    "review": {
      "state": "self-checked"
    }
  },
  "placement": [
    {
      "track": "samples-system-design",
      "module": "HLD",
      "position": 1
    }
  ],
  "time_minutes": 45,
  "scenario": "A university with **40,000 students** and 12 canteens wants an app where students order lunch before class ends, pay by UPI, and pick it up at a chosen 10-minute slot without queueing. Popular items (veg biryani on Fridays) run out, and each canteen's kitchen can make only so many plates per slot. Design the backend.",
  "clarifying_questions": [
    {
      "q": "How many orders, and when?",
      "a": "About 25,000 orders a day, 70% of them between 12:30 and 13:30."
    },
    {
      "q": "What limits a canteen?",
      "a": "Stock per item per day (e.g. 300 biryani plates) and kitchen capacity per 10-minute slot (e.g. 60 plates)."
    },
    {
      "q": "How do students pay?",
      "a": "UPI through a payment gateway; the gateway confirms by a callback a few seconds later, sometimes twice."
    },
    {
      "q": "What if payment fails or the student never pays?",
      "a": "The reserved plate must go back to stock within a few minutes."
    },
    {
      "q": "Do canteens need a screen?",
      "a": "Yes: a kitchen screen lists orders per slot, and a pickup screen marks orders collected."
    },
    {
      "q": "Is this one region?",
      "a": "One campus, one cloud region; multi-region is out of scope."
    }
  ],
  "requirements": {
    "functional": [
      "Browse menus with live availability per canteen",
      "Place an order for a pickup slot, holding stock and slot capacity",
      "Pay by UPI; confirm the order only after payment",
      "Release holds when payment fails or times out",
      "Kitchen and pickup screens per canteen"
    ],
    "non_functional": [
      {
        "name": "Peak orders",
        "target": "about 10 orders per second sustained at lunch, bursts of 50"
      },
      {
        "name": "Correctness",
        "target": "never sell more plates or slot capacity than exist"
      },
      {
        "name": "Latency",
        "target": "p99 under 500 ms to place an order (excluding UPI)"
      },
      {
        "name": "Availability",
        "target": "99.9% during 11:00-15:00"
      }
    ]
  },
  "estimates": [
    {
      "id": "lunch-qps",
      "question": "Average order rate during the lunch hour if 70% of 25,000 daily orders fall in that hour?",
      "answer": 4.9,
      "tolerance_pct": 20,
      "unit": "orders per second",
      "working": "25,000 × 0.7 = 17,500 orders in 3,600 s ≈ 4.9 per second; bursts (class ends at the same minute) are about 10 times that.",
      "solver": "print(round(25_000 * 0.7 / 3600, 1))\n"
    },
    {
      "id": "menu-reads",
      "question": "Menu reads per second at lunch if each ordering student opens menus 8 times and half of the 40,000 students order on a given day?",
      "answer": 44,
      "tolerance_pct": 20,
      "unit": "reads per second",
      "working": "20,000 students × 8 reads = 1,60,000 reads, mostly in the same hour: 1,60,000 / 3,600 ≈ 44 per second.",
      "solver": "print(round(40_000 * 0.5 * 8 / 3600))\n"
    },
    {
      "id": "order-storage",
      "question": "Storage for one year of orders at 1 KB per order (with items and status history), in GB?",
      "answer": 9.1,
      "tolerance_pct": 20,
      "unit": "GB",
      "working": "25,000 × 365 × 1 KB ≈ 91,25,000 KB ≈ 9.1 GB a year: a single relational database is plenty.",
      "solver": "print(round(25_000 * 365 * 1 / 1_000_000, 1))\n"
    }
  ],
  "expected_components": [
    {
      "name": "Order service with a relational database",
      "why": "Orders, holds and payments need transactions so stock and slot counts never go below zero.",
      "must": true
    },
    {
      "name": "Inventory and slot counters updated atomically",
      "why": "A conditional update (stock - 1 WHERE stock > 0) makes overselling impossible even with concurrent orders.",
      "must": true
    },
    {
      "name": "Hold with expiry (reservation)",
      "why": "Stock is held while the student pays and released if payment does not complete in time.",
      "must": true
    },
    {
      "name": "Payment gateway integration with idempotent callbacks",
      "why": "UPI callbacks can arrive twice or late; the order must be confirmed exactly once.",
      "must": true
    },
    {
      "name": "Menu read cache",
      "why": "Menus are read far more than they change; cache them for a few seconds and show availability as approximate.",
      "must": true
    },
    {
      "name": "Expiry worker or delayed queue",
      "why": "Releases holds whose payment window has passed.",
      "must": true
    },
    {
      "name": "Push channel to kitchen and pickup screens",
      "why": "Screens update as orders are confirmed and collected, without polling the database.",
      "must": false
    },
    {
      "name": "Notification service",
      "why": "Tells the student when the order is ready.",
      "must": false
    }
  ],
  "api": [
    "GET /canteens/{id}/menu → items with price and approximate availability",
    "POST /orders {canteen, slot, items[], idempotency_key} → order in state HELD with a payment link",
    "POST /payments/callback {order_id, txn_id, status} → 200 (idempotent)",
    "GET /orders/{id} → status",
    "POST /canteens/{id}/orders/{order}/collected"
  ],
  "data_model": "items(canteen_id, item_id, name, price, stock_today); slots(canteen_id, slot_start, capacity, used); orders(order_id, student_id, canteen_id, slot_start, state HELD|PAID|CANCELLED|COLLECTED, hold_expires_at, idempotency_key UNIQUE); order_lines(order_id, item_id, qty); payments(txn_id UNIQUE, order_id, status, received_at).",
  "diagram": {
    "id": "canteen-architecture",
    "kind": "mermaid",
    "alt": "The student app talks to an API gateway; menu reads go to a cache in front of the database; orders go to the order service, which updates stock and slots in the database and calls the payment gateway; payment callbacks return to the order service; an expiry worker releases old holds; kitchen screens get updates over a push channel.",
    "data": {
      "source": "flowchart LR\n  App[Student app] --> GW[API gateway]\n  GW -->|menus| MC[(Menu cache)]\n  MC --> DB[(Orders DB)]\n  GW -->|orders| OS[Order service]\n  OS --> DB\n  OS -->|payment link| PG[UPI gateway]\n  PG -->|callback| OS\n  EW[Expiry worker] --> DB\n  OS --> PUSH[Push channel]\n  PUSH --> KS[Kitchen screens]"
    }
  },
  "deep_dives": [
    {
      "topic": "Never oversell: the hold",
      "body": "Placing an order runs one transaction: decrement each item's stock with `UPDATE items SET stock_today = stock_today - :qty WHERE item_id = :id AND stock_today >= :qty`, increment the slot with `UPDATE slots SET used = used + :plates WHERE ... AND used + :plates <= capacity`, and insert the order as HELD with `hold_expires_at = now + 5 min`. If any update touches zero rows, roll back and tell the student what ran out. Because each check-and-change is one statement, two students can never both take the last plate."
    },
    {
      "topic": "Payments that arrive twice, late or never",
      "body": "The callback handler looks up the order and moves it HELD → PAID only if it is still HELD, in the same transaction that records `txn_id` (unique). A second callback finds the txn_id already stored and returns 200 without changes. If the callback arrives after the hold expired and stock was released, we try to re-take the stock; if it is gone, we refund automatically. The expiry worker moves HELD orders past `hold_expires_at` to CANCELLED and gives their stock and slot back, in one transaction."
    },
    {
      "topic": "Menus under load",
      "body": "Menu reads are ten times order writes. Serving them from a short-lived cache (5-10 seconds) keeps the database free for orders. Availability on the menu is therefore approximate; the order transaction is the real check, and the app explains politely when an item sold out between viewing and ordering."
    }
  ],
  "trade_offs": [
    "A relational database with conditional updates is simpler and safer than a distributed counter at 10 orders per second; it would be revisited only at far higher scale.",
    "Holding stock during payment can briefly show items as sold out that later return; a short hold window limits it.",
    "Cached menus can be a few seconds stale; correctness is enforced at order time instead."
  ],
  "failure_modes": [
    "The payment gateway is slow: holds expire and stock returns; late successes are re-checked or refunded.",
    "The expiry worker stops: holds pile up and items look sold out; alert on the count of expired-but-held orders.",
    "The database is down: ordering stops; menus may still be served from cache with an 'ordering paused' banner."
  ],
  "rubric": [
    {
      "id": "scope",
      "criterion": "Clarifies limits (stock, slot capacity), payment behaviour and peak hours.",
      "weight": 10,
      "checked_by": "review"
    },
    {
      "id": "numbers",
      "criterion": "Estimates order rate, read rate and storage, and concludes one database suffices.",
      "weight": 15,
      "checked_by": "auto"
    },
    {
      "id": "no-oversell",
      "criterion": "Prevents overselling with atomic conditional updates or equivalent locking.",
      "weight": 25,
      "checked_by": "review"
    },
    {
      "id": "holds-payments",
      "criterion": "Designs holds with expiry and idempotent payment confirmation, including late and duplicate callbacks.",
      "weight": 25,
      "checked_by": "review"
    },
    {
      "id": "reads",
      "criterion": "Separates heavy menu reads (cache) from order writes.",
      "weight": 15,
      "checked_by": "review"
    },
    {
      "id": "communication",
      "criterion": "Explains trade-offs and failure handling clearly (AI feedback, advice only).",
      "weight": 10,
      "checked_by": "ai-feedback"
    }
  ],
  "concept_checks": [
    {
      "stem": "Two students order the last biryani at the same moment. What guarantees only one succeeds?",
      "options": [
        "A menu cache",
        "UPDATE ... SET stock = stock - 1 WHERE stock >= 1, checking rows affected",
        "Reading stock, then writing stock - 1",
        "A bigger server"
      ],
      "correct": 1,
      "explanation": "Check and change in one atomic statement; zero rows affected means sold out."
    },
    {
      "stem": "The UPI gateway sends the same success callback twice. What makes this safe?",
      "options": [
        "Ignoring callbacks",
        "A unique txn_id and moving the order HELD → PAID only if it is still HELD",
        "Sending two plates",
        "Retrying the payment"
      ],
      "correct": 1,
      "explanation": "Idempotent handling: the second callback finds the transaction already recorded."
    },
    {
      "stem": "Why hold stock before payment completes?",
      "options": [
        "To slow ordering down",
        "So a student who is paying cannot lose the plate to someone else, while unpaid holds expire",
        "UPI requires it",
        "To fill the cache"
      ],
      "correct": 1,
      "explanation": "The hold reserves the plate for a short, bounded time."
    },
    {
      "stem": "At about 5 orders per second, what is the simplest correct store for orders and stock?",
      "options": [
        "A distributed NoSQL counter",
        "One relational database with transactions",
        "Files on disk",
        "Only the cache"
      ],
      "correct": 1,
      "explanation": "The load is small; transactions give correctness simply."
    }
  ],
  "follow_ups": [
    "How would you add 'reorder my usual' in one tap?",
    "A canteen wants to stop accepting orders for a slot when the kitchen falls behind: how?",
    "How would the design change for 10 universities on one platform?"
  ],
  "revision_card": {
    "front": "Pre-order with limited stock and payment in between: the three mechanisms?",
    "back": "Atomic conditional updates (stock - n WHERE stock >= n) so nothing is oversold; a hold with expiry released by a worker; idempotent payment callbacks (unique txn_id, HELD → PAID only once)."
  },
  "reference_solution": {
    "$file": "reference.md"
  }
}
`````
NEXT: reference.md
### FILE: design/hld-canteen-preorder/reference.md
`````markdown
## 1. Understand the ask

Before drawing anything, let's restate the problem in one line: **students reserve a plate of food and a pickup slot, pay with UPI, and the canteen must never promise more than it can make.** Everything else (menus, screens, notifications) is supporting cast.

The clarifying answers give us the two limits that matter: **stock per item** for the day and **kitchen capacity per 10-minute slot**. They also tell us that payment is slow and unreliable in a specific way: the gateway's confirmation arrives seconds later, sometimes twice, sometimes never.

So the hard parts are **correctness under concurrency** and **a payment step in the middle of a reservation**. Scale is modest, and we will show that with numbers before choosing tools.

## 2. Numbers first

Orders (`lunch-qps`): 25,000 a day with 70% in the lunch hour is about **5 orders per second** on average, with bursts maybe ten times higher when classes end on the hour.

Menu reads (`menu-reads`): about **44 reads per second**, ten times the order rate. Reads and writes have different shapes, so we will treat them differently.

Storage (`order-storage`): about **9 GB a year**. That is tiny.

> **Note:** These numbers rule out a lot of complexity. 5 to 50 writes per second is comfortable for a single PostgreSQL or MySQL server. We do not need sharding, a distributed counter or an exotic database; we need **transactions used correctly**.

## 3. The happy path

Follow one order ([[visual:canteen-architecture]]):

1. The student opens the menu. The app reads it through the **menu cache**, refreshed every few seconds from the database, with availability shown as "approximately 40 left".
2. The student picks items and a pickup slot and taps Order. The app sends `POST /orders` with an **idempotency key** generated on the phone, so a double tap or a retry on a bad network does not create two orders.

[... sections 4 to 8 in the same style; about 1,240 words in all ...]
`````
SELF-CHECK: passed (2 files; words: reference.md ~1240)

EXAMPLE 2: a real LLD case with its kata (validated)
### FILE: design/lld-library-hold-queue/item.json
`````json
{
  "schema": "parikshaa.content/system-design@1",
  "slug": "lld-library-hold-queue",
  "version": 1,
  "title": "Library holds: a fair queue for popular books",
  "tier": "public",
  "text_language": "en",
  "mode": "lld",
  "difficulty": "easy",
  "tags": {
    "topics": [
      "class-design",
      "queues"
    ],
    "patterns": [
      "fifo-queue",
      "hand-over-on-return"
    ],
    "extra": [
      "priority-change"
    ]
  },
  "authoring": {
    "author": "Parikshaa content team",
    "generated_with": "ai+human",
    "originality": "Written for Parikshaa: our own library hold-queue design case and kata, examples, code, quiz and explanations; no text from any site, book or course.",
    "review": {
      "state": "self-checked"
    }
  },
  "placement": [
    {
      "track": "samples-system-design",
      "module": "LLD",
      "position": 1
    }
  ],
  "time_minutes": 40,
  "scenario": "Before exams, every student wants the same few printed notes from the department library. Design and code the hold system: a student borrows a free copy if there is one, otherwise joins a fair queue for that book; when a copy comes back it goes straight to the first student waiting.",
  "clarifying_questions": [
    {
      "q": "Is the queue per book or per copy?",
      "a": "Per book: any returned copy goes to the first person waiting for that book."
    },
    {
      "q": "Does the next person have to collect it?",
      "a": "For this kata the copy is handed over at once on return."
    },
    {
      "q": "Can a student hold two copies of one book, or wait while holding one?",
      "a": "No: one copy or one place in the queue per book."
    },
    {
      "q": "What if the person returning is not the holder?",
      "a": "Refuse with an error; nothing changes."
    }
  ],
  "requirements": {
    "functional": [
      "Add copies of a book",
      "Borrow a free copy or join the queue, reporting the position",
      "Return a copy, handing it to the first in the queue",
      "Show the queue for a book"
    ],
    "non_functional": [
      {
        "name": "Fairness",
        "target": "strict first-come, first-served per book"
      },
      {
        "name": "Cost",
        "target": "O(1) to join, hand over and borrow (queue position may be O(queue))"
      }
    ]
  },
  "entities": [
    {
      "name": "Book",
      "responsibility": "Free copy count, the set of current holders, and the FIFO queue of members waiting."
    },
    {
      "name": "Library",
      "responsibility": "Finds books, applies the borrow and return rules, and decides who joins the queue where."
    },
    {
      "name": "Driver (Main)",
      "responsibility": "Parses commands and prints replies; no rules."
    }
  ],
  "patterns": [
    {
      "name": "FIFO queue per resource",
      "why": "Fairness is exactly first-in, first-out; a deque gives O(1) join and hand-over."
    },
    {
      "name": "Policy in one method (enqueue)",
      "why": "Where a member joins the queue is isolated in one method, so a priority rule later changes only that method."
    }
  ],
  "diagram": {
    "id": "holds-classes",
    "kind": "mermaid",
    "alt": "Class diagram: Library holds a map of book names to Book objects and a set of faculty; Book has a free count, a set of holders and a queue of waiting members.",
    "data": {
      "source": "classDiagram\n  class Library {\n    books: Map~name, Book~\n    faculty: Set\n    borrow(book, member)\n    giveBack(book, member)\n    enqueue(book, member)\n  }\n  class Book {\n    free: int\n    holders: Set\n    queue: Deque\n  }\n  Library o-- Book"
    }
  },
  "kata": {
    "io_protocol": "| Command | Prints |\n|---|---|\n| `COPIES <book> <n>` | `<book>: <n> copies` |\n| `BORROW <book> <member>` | `<member> borrows <book>`, `<member> waits for <book> (position <k>)`, `error: no book <book>` or `error: <member> already has or awaits <book>` |\n| `RETURN <book> <member>` | `<member> returns <book>`, `<member> returns <book>, now with <next>`, or `error: <member> does not have <book>` |\n| `QUEUE <book>` | `<book>: <names in order>` or `<book>: nobody waiting` |\n\nAnything else: `error: bad command <line>`.",
    "implementations": [
      {
        "language": "python",
        "files": [
          {
            "path": "library.py",
            "content": "from collections import deque\n\n\nclass Book:\n    def __init__(self, copies):\n        self.free = copies\n        self.holders = set()\n        self.queue = deque()\n\n\nclass Library:\n    def __init__(self):\n        self.books = {}\n        self.faculty = set()\n\n    def add(self, book, copies):\n        self.books[book] = Book(copies)\n        return f\"{book}: {copies} copies\"\n\n    def borrow(self, book, member):\n        b = self.books.get(book)\n        if b is None:\n            return f\"error: no book {book}\"\n        if member in b.holders or member in b.queue:\n            return f\"error: {member} already has or awaits {book}\"\n        # TODO: take a free copy, or join the queue and report the position.\n        return f\"{member} borrows {book}\"\n\n    def _enqueue(self, b, member):\n        b.queue.append(member)\n\n    def give_back(self, book, member):\n        b = self.books.get(book)\n        if b is None or member not in b.holders:\n            return f\"error: {member} does not have {book}\"\n        # TODO: the copy goes to the first person waiting, if anyone is; otherwise it becomes free.\n        return f\"{member} returns {book}\"\n\n    def waiting(self, book):\n        b = self.books.get(book)\n        if b is None:\n            return f\"error: no book {book}\"\n        return f\"{book}: \" + (\", \".join(b.queue) if b.queue else \"nobody waiting\")\n",
            "role": "source"
          },
          {
            "path": "main.py",
            "content": "import sys\n\nfrom library import Library\n\n\ndef main():\n    lib = Library()\n    for raw in sys.stdin:\n        p = raw.split()\n        if not p:\n            continue\n        if p[0] == \"COPIES\" and len(p) == 3 and p[2].isdigit() and int(p[2]) > 0:\n            print(lib.add(p[1], int(p[2])))\n        elif p[0] == \"BORROW\" and len(p) == 3:\n            print(lib.borrow(p[1], p[2]))\n        elif p[0] == \"RETURN\" and len(p) == 3:\n            print(lib.give_back(p[1], p[2]))\n        elif p[0] == \"QUEUE\" and len(p) == 2:\n            print(lib.waiting(p[1]))\n        else:\n            print(f\"error: bad command {raw.strip()}\")\n\n\nmain()\n",
            "role": "driver",
            "editable": false
          }
        ],
        "solution_files": [
          {
            "path": "library.py",
            "content": "from collections import deque\n\n\nclass Book:\n    def __init__(self, copies):\n        self.free = copies\n        self.holders = set()\n        self.queue = deque()\n\n\nclass Library:\n    def __init__(self):\n        self.books = {}\n        self.faculty = set()\n\n    def add(self, book, copies):\n        self.books[book] = Book(copies)\n        return f\"{book}: {copies} copies\"\n\n    def borrow(self, book, member):\n        b = self.books.get(book)\n        if b is None:\n            return f\"error: no book {book}\"\n        if member in b.holders or member in b.queue:\n            return f\"error: {member} already has or awaits {book}\"\n        if b.free > 0:\n            b.free -= 1\n            b.holders.add(member)\n            return f\"{member} borrows {book}\"\n        self._enqueue(b, member)\n        return f\"{member} waits for {book} (position {list(b.queue).index(member) + 1})\"\n\n    def _enqueue(self, b, member):\n        b.queue.append(member)\n\n    def give_back(self, book, member):\n        b = self.books.get(book)\n        if b is None or member not in b.holders:\n            return f\"error: {member} does not have {book}\"\n        b.holders.remove(member)\n        if b.queue:\n            nxt = b.queue.popleft()\n            b.holders.add(nxt)\n            return f\"{member} returns {book}, now with {nxt}\"\n        b.free += 1\n        return f\"{member} returns {book}\"\n\n    def waiting(self, book):\n        b = self.books.get(book)\n        if b is None:\n            return f\"error: no book {book}\"\n        return f\"{book}: \" + (\", \".join(b.queue) if b.queue else \"nobody waiting\")\n",
            "role": "source"
          }
        ],
        "change_files": [
          {
            "path": "library.py",
            "content": "from collections import deque\n\n\nclass Book:\n    def __init__(self, copies):\n        self.free = copies\n        self.holders = set()\n        self.queue = deque()\n\n\nclass Library:\n    def __init__(self):\n        self.books = {}\n        self.faculty = set()\n\n    def add(self, book, copies):\n        self.books[book] = Book(copies)\n        return f\"{book}: {copies} copies\"\n\n    def borrow(self, book, member):\n        b = self.books.get(book)\n        if b is None:\n            return f\"error: no book {book}\"\n        if member in b.holders or member in b.queue:\n            return f\"error: {member} already has or awaits {book}\"\n        if b.free > 0:\n            b.free -= 1\n            b.holders.add(member)\n            return f\"{member} borrows {book}\"\n        self._enqueue(b, member)\n        return f\"{member} waits for {book} (position {list(b.queue).index(member) + 1})\"\n\n    def _enqueue(self, b, member):\n        if member not in self.faculty:\n            b.queue.append(member)\n            return\n        pos = 0                                   # faculty go behind other faculty, ahead of students\n        while pos < len(b.queue) and b.queue[pos] in self.faculty:\n            pos += 1\n        b.queue.insert(pos, member)\n\n    def give_back(self, book, member):\n        b = self.books.get(book)\n        if b is None or member not in b.holders:\n            return f\"error: {member} does not have {book}\"\n        b.holders.remove(member)\n        if b.queue:\n            nxt = b.queue.popleft()\n            b.holders.add(nxt)\n            return f\"{member} returns {book}, now with {nxt}\"\n        b.free += 1\n        return f\"{member} returns {book}\"\n\n    def waiting(self, book):\n        b = self.books.get(book)\n        if b is None:\n            return f\"error: no book {book}\"\n        return f\"{book}: \" + (\", \".join(b.queue) if b.queue else \"nobody waiting\")\n",
            "role": "source"
          },
          {
            "path": "main.py",
            "content": "import sys\n\nfrom library import Library\n\n\ndef main():\n    lib = Library()\n    for raw in sys.stdin:\n        p = raw.split()\n        if not p:\n            continue\n        if p[0] == \"COPIES\" and len(p) == 3 and p[2].isdigit() and int(p[2]) > 0:\n            print(lib.add(p[1], int(p[2])))\n        elif p[0] == \"FACULTY\" and len(p) == 2:\n            lib.faculty.add(p[1])\n            print(f\"{p[1]} is faculty\")\n        elif p[0] == \"BORROW\" and len(p) == 3:\n            print(lib.borrow(p[1], p[2]))\n        elif p[0] == \"RETURN\" and len(p) == 3:\n            print(lib.give_back(p[1], p[2]))\n        elif p[0] == \"QUEUE\" and len(p) == 2:\n            print(lib.waiting(p[1]))\n        else:\n            print(f\"error: bad command {raw.strip()}\")\n\n\nmain()\n",
            "role": "driver",
            "editable": false
          }
        ],
        "bundle_order": [
          "library.py",
          "main.py"
        ]
      },
      {
        "language": "java",
        "files": [
          {
            "path": "Library.java",
            "content": "import java.util.*;\n\nclass Book {\n    int free;\n    final Set<String> holders = new HashSet<>();\n    final LinkedList<String> queue = new LinkedList<>();\n\n    Book(int copies) { free = copies; }\n}\n\nclass Library {\n    final Map<String, Book> books = new HashMap<>();\n    final Set<String> faculty = new HashSet<>();\n\n    String add(String book, int copies) {\n        books.put(book, new Book(copies));\n        return book + \": \" + copies + \" copies\";\n    }\n\n    String borrow(String book, String member) {\n        Book b = books.get(book);\n        if (b == null) return \"error: no book \" + book;\n        if (b.holders.contains(member) || b.queue.contains(member)) return \"error: \" + member + \" already has or awaits \" + book;\n        // TODO: take a free copy, or join the queue and report the position.\n        return member + \" borrows \" + book;\n    }\n\n    void enqueue(Book b, String member) {\n        b.queue.addLast(member);\n    }\n\n    String giveBack(String book, String member) {\n        Book b = books.get(book);\n        if (b == null || !b.holders.contains(member)) return \"error: \" + member + \" does not have \" + book;\n        // TODO: the copy goes to the first person waiting, if anyone is; otherwise it becomes free.\n        return member + \" returns \" + book;\n    }\n\n    String waiting(String book) {\n        Book b = books.get(book);\n        if (b == null) return \"error: no book \" + book;\n        return book + \": \" + (b.queue.isEmpty() ? \"nobody waiting\" : String.join(\", \", b.queue));\n    }\n}\n",
            "role": "source"
          },
          {
            "path": "Main.java",
            "content": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        StringBuilder out = new StringBuilder();\n        Library lib = new Library();\n        for (String raw; (raw = in.readLine()) != null; ) {\n            String[] p = raw.trim().split(\"\\\\s+\");\n            if (p[0].isEmpty()) continue;\n            String reply;\n            if (p[0].equals(\"COPIES\") && p.length == 3 && p[2].matches(\"\\\\d+\") && Integer.parseInt(p[2]) > 0) reply = lib.add(p[1], Integer.parseInt(p[2]));\n            else if (p[0].equals(\"BORROW\") && p.length == 3) reply = lib.borrow(p[1], p[2]);\n            else if (p[0].equals(\"RETURN\") && p.length == 3) reply = lib.giveBack(p[1], p[2]);\n            else if (p[0].equals(\"QUEUE\") && p.length == 2) reply = lib.waiting(p[1]);\n            else reply = \"error: bad command \" + raw.trim();\n            out.append(reply).append('\\n');\n        }\n        System.out.print(out);\n    }\n}\n",
            "role": "driver",
            "editable": false
          }
        ],
        "solution_files": [
          {
            "path": "Library.java",
            "content": "import java.util.*;\n\nclass Book {\n    int free;\n    final Set<String> holders = new HashSet<>();\n    final LinkedList<String> queue = new LinkedList<>();\n\n    Book(int copies) { free = copies; }\n}\n\nclass Library {\n    final Map<String, Book> books = new HashMap<>();\n    final Set<String> faculty = new HashSet<>();\n\n    String add(String book, int copies) {\n        books.put(book, new Book(copies));\n        return book + \": \" + copies + \" copies\";\n    }\n\n    String borrow(String book, String member) {\n        Book b = books.get(book);\n        if (b == null) return \"error: no book \" + book;\n        if (b.holders.contains(member) || b.queue.contains(member)) return \"error: \" + member + \" already has or awaits \" + book;\n        if (b.free > 0) {\n            b.free--;\n            b.holders.add(member);\n            return member + \" borrows \" + book;\n        }\n        enqueue(b, member);\n        return member + \" waits for \" + book + \" (position \" + (b.queue.indexOf(member) + 1) + \")\";\n    }\n\n    void enqueue(Book b, String member) {\n        b.queue.addLast(member);\n    }\n\n    String giveBack(String book, String member) {\n        Book b = books.get(book);\n        if (b == null || !b.holders.contains(member)) return \"error: \" + member + \" does not have \" + book;\n        b.holders.remove(member);\n        if (!b.queue.isEmpty()) {\n            String next = b.queue.removeFirst();\n            b.holders.add(next);\n            return member + \" returns \" + book + \", now with \" + next;\n        }\n        b.free++;\n        return member + \" returns \" + book;\n    }\n\n    String waiting(String book) {\n        Book b = books.get(book);\n        if (b == null) return \"error: no book \" + book;\n        return book + \": \" + (b.queue.isEmpty() ? \"nobody waiting\" : String.join(\", \", b.queue));\n    }\n}\n",
            "role": "source"
          }
        ],
        "change_files": [
          {
            "path": "Library.java",
            "content": "import java.util.*;\n\nclass Book {\n    int free;\n    final Set<String> holders = new HashSet<>();\n    final LinkedList<String> queue = new LinkedList<>();\n\n    Book(int copies) { free = copies; }\n}\n\nclass Library {\n    final Map<String, Book> books = new HashMap<>();\n    final Set<String> faculty = new HashSet<>();\n\n    String add(String book, int copies) {\n        books.put(book, new Book(copies));\n        return book + \": \" + copies + \" copies\";\n    }\n\n    String borrow(String book, String member) {\n        Book b = books.get(book);\n        if (b == null) return \"error: no book \" + book;\n        if (b.holders.contains(member) || b.queue.contains(member)) return \"error: \" + member + \" already has or awaits \" + book;\n        if (b.free > 0) {\n            b.free--;\n            b.holders.add(member);\n            return member + \" borrows \" + book;\n        }\n        enqueue(b, member);\n        return member + \" waits for \" + book + \" (position \" + (b.queue.indexOf(member) + 1) + \")\";\n    }\n\n    void enqueue(Book b, String member) {\n        if (!faculty.contains(member)) {\n            b.queue.addLast(member);\n            return;\n        }\n        int pos = 0;   // faculty go behind other faculty, ahead of students\n        while (pos < b.queue.size() && faculty.contains(b.queue.get(pos))) pos++;\n        b.queue.add(pos, member);\n    }\n\n    String giveBack(String book, String member) {\n        Book b = books.get(book);\n        if (b == null || !b.holders.contains(member)) return \"error: \" + member + \" does not have \" + book;\n        b.holders.remove(member);\n        if (!b.queue.isEmpty()) {\n            String next = b.queue.removeFirst();\n            b.holders.add(next);\n            return member + \" returns \" + book + \", now with \" + next;\n        }\n        b.free++;\n        return member + \" returns \" + book;\n    }\n\n    String waiting(String book) {\n        Book b = books.get(book);\n        if (b == null) return \"error: no book \" + book;\n        return book + \": \" + (b.queue.isEmpty() ? \"nobody waiting\" : String.join(\", \", b.queue));\n    }\n}\n",
            "role": "source"
          },
          {
            "path": "Main.java",
            "content": "import java.io.*;\n\npublic class Main {\n    public static void main(String[] args) throws IOException {\n        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));\n        StringBuilder out = new StringBuilder();\n        Library lib = new Library();\n        for (String raw; (raw = in.readLine()) != null; ) {\n            String[] p = raw.trim().split(\"\\\\s+\");\n            if (p[0].isEmpty()) continue;\n            String reply;\n            if (p[0].equals(\"COPIES\") && p.length == 3 && p[2].matches(\"\\\\d+\") && Integer.parseInt(p[2]) > 0) reply = lib.add(p[1], Integer.parseInt(p[2]));\n            else if (p[0].equals(\"FACULTY\") && p.length == 2) { lib.faculty.add(p[1]); reply = p[1] + \" is faculty\"; }\n            else if (p[0].equals(\"BORROW\") && p.length == 3) reply = lib.borrow(p[1], p[2]);\n            else if (p[0].equals(\"RETURN\") && p.length == 3) reply = lib.giveBack(p[1], p[2]);\n            else if (p[0].equals(\"QUEUE\") && p.length == 2) reply = lib.waiting(p[1]);\n            else reply = \"error: bad command \" + raw.trim();\n            out.append(reply).append('\\n');\n        }\n        System.out.print(out);\n    }\n}\n",
            "role": "driver",
            "editable": false
          }
        ],
        "bundle_order": [
          "Library.java",
          "Main.java"
        ]
      }
    ],
    "tests": [
      {
        "id": "borrow-and-wait",
        "input": "COPIES OS-Notes 1\nBORROW OS-Notes aditi\nBORROW OS-Notes bilal\nQUEUE OS-Notes\n",
        "expected": "OS-Notes: 1 copies\naditi borrows OS-Notes\nbilal waits for OS-Notes (position 1)\nOS-Notes: bilal\n",
        "hidden": false
      },
      {
        "id": "return-hands-over",
        "input": "COPIES OS-Notes 1\nBORROW OS-Notes aditi\nBORROW OS-Notes bilal\nBORROW OS-Notes charu\nRETURN OS-Notes aditi\nQUEUE OS-Notes\nRETURN OS-Notes bilal\nRETURN OS-Notes charu\nQUEUE OS-Notes\n",
        "expected": "OS-Notes: 1 copies\naditi borrows OS-Notes\nbilal waits for OS-Notes (position 1)\ncharu waits for OS-Notes (position 2)\naditi returns OS-Notes, now with bilal\nOS-Notes: charu\nbilal returns OS-Notes, now with charu\ncharu returns OS-Notes\nOS-Notes: nobody waiting\n",
        "hidden": false
      },
      {
        "id": "two-copies",
        "input": "COPIES DBMS 2\nBORROW DBMS a\nBORROW DBMS b\nBORROW DBMS c\nRETURN DBMS a\nBORROW DBMS d\n",
        "expected": "DBMS: 2 copies\na borrows DBMS\nb borrows DBMS\nc waits for DBMS (position 1)\na returns DBMS, now with c\nd waits for DBMS (position 1)\n",
        "hidden": true
      },
      {
        "id": "errors",
        "input": "BORROW CN x\nCOPIES CN 1\nBORROW CN x\nBORROW CN x\nRETURN CN y\nBORROW CN y\nBORROW CN y\nQUEUE ZZ\n",
        "expected": "error: no book CN\nCN: 1 copies\nx borrows CN\nerror: x already has or awaits CN\nerror: y does not have CN\ny waits for CN (position 1)\nerror: y already has or awaits CN\nerror: no book ZZ\n",
        "hidden": true
      },
      {
        "id": "free-after-return",
        "input": "COPIES ML 1\nBORROW ML a\nRETURN ML a\nBORROW ML b\nQUEUE ML\n",
        "expected": "ML: 1 copies\na borrows ML\na returns ML\nb borrows ML\nML: nobody waiting\n",
        "hidden": true
      },
      {
        "id": "long-queue",
        "input": "COPIES TOC 1\nBORROW TOC p\nBORROW TOC q\nBORROW TOC r\nBORROW TOC s\nRETURN TOC p\nRETURN TOC q\nQUEUE TOC\n",
        "expected": "TOC: 1 copies\np borrows TOC\nq waits for TOC (position 1)\nr waits for TOC (position 2)\ns waits for TOC (position 3)\np returns TOC, now with q\nq returns TOC, now with r\nTOC: s\n",
        "hidden": true
      },
      {
        "id": "bad-commands",
        "input": "COPIES X 0\nCOPIES X two\nRESERVE X a\nQUEUE\n",
        "expected": "error: bad command COPIES X 0\nerror: bad command COPIES X two\nerror: bad command RESERVE X a\nerror: bad command QUEUE\n",
        "hidden": true
      },
      {
        "id": "not-holder",
        "input": "COPIES AI 1\nBORROW AI a\nBORROW AI b\nRETURN AI b\nQUEUE AI\n",
        "expected": "AI: 1 copies\na borrows AI\nb waits for AI (position 1)\nerror: b does not have AI\nAI: b\n",
        "hidden": true
      }
    ],
    "change_request": {
      "description": "Faculty members need books for lectures. Add `FACULTY <member>` (prints `<member> is faculty`). A faculty member who joins a queue goes **behind any faculty already waiting but ahead of all students**.",
      "tests": [
        {
          "id": "faculty-first",
          "input": "COPIES OS 1\nFACULTY prof\nBORROW OS s1\nBORROW OS s2\nBORROW OS prof\nQUEUE OS\nRETURN OS s1\n",
          "expected": "OS: 1 copies\nprof is faculty\ns1 borrows OS\ns2 waits for OS (position 1)\nprof waits for OS (position 1)\nOS: prof, s2\ns1 returns OS, now with prof\n",
          "hidden": false
        },
        {
          "id": "faculty-order",
          "input": "COPIES OS 1\nFACULTY f1\nFACULTY f2\nBORROW OS s0\nBORROW OS s1\nBORROW OS f1\nBORROW OS f2\nBORROW OS s2\nQUEUE OS\n",
          "expected": "OS: 1 copies\nf1 is faculty\nf2 is faculty\ns0 borrows OS\ns1 waits for OS (position 1)\nf1 waits for OS (position 1)\nf2 waits for OS (position 2)\ns2 waits for OS (position 4)\nOS: f1, f2, s1, s2\n",
          "hidden": true
        }
      ]
    }
  },
  "rubric": [
    {
      "id": "tests",
      "criterion": "Kata tests pass, including the faculty change.",
      "weight": 45,
      "checked_by": "tests"
    },
    {
      "id": "model",
      "criterion": "Book owns its copies, holders and queue; Library owns the rules; the driver only parses.",
      "weight": 20,
      "checked_by": "review"
    },
    {
      "id": "fairness",
      "criterion": "Hand-over on return goes to the queue head; no member can hold and wait for the same book.",
      "weight": 15,
      "checked_by": "review"
    },
    {
      "id": "change",
      "criterion": "The faculty rule changes only where members join the queue.",
      "weight": 10,
      "checked_by": "review"
    },
    {
      "id": "feedback",
      "criterion": "Naming and clarity (AI feedback, advice only).",
      "weight": 10,
      "checked_by": "ai-feedback"
    }
  ],
  "concept_checks": [
    {
      "stem": "One copy; aditi holds it; bilal then charu wait. aditi returns. Who has the book?",
      "options": [
        "Nobody: it becomes free",
        "bilal",
        "charu",
        "aditi again"
      ],
      "correct": 1,
      "explanation": "The returned copy goes straight to the head of the queue."
    },
    {
      "stem": "Which structure gives O(1) join at the back and O(1) take from the front?",
      "options": [
        "A sorted array",
        "A deque (double-ended queue)",
        "A hash set",
        "A stack"
      ],
      "correct": 1,
      "explanation": "A deque supports both ends in constant time."
    },
    {
      "stem": "After the change, the queue is [f1, s1, s2] with f1 faculty. Faculty f2 joins. What is the queue?",
      "options": [
        "[f2, f1, s1, s2]",
        "[f1, f2, s1, s2]",
        "[f1, s1, s2, f2]",
        "[f1, s1, f2, s2]"
      ],
      "correct": 1,
      "explanation": "Behind waiting faculty, ahead of students."
    },
    {
      "stem": "Why isolate 'where a member joins the queue' in one method?",
      "options": [
        "It runs faster",
        "A new priority rule then changes one method instead of every borrow path",
        "Java requires it",
        "To avoid using a deque"
      ],
      "correct": 1,
      "explanation": "Policy in one place keeps changes local."
    }
  ],
  "follow_ups": [
    "Give the next member 24 hours to collect a held copy before it passes on.",
    "Notify a member by SMS when the book is handed to them.",
    "Cap a member at 3 books across the library."
  ],
  "revision_card": {
    "front": "Hold queue for scarce copies: data structure, return rule, and where priority goes?",
    "back": "Per book: free count, holders set, FIFO deque. Return: if queue non-empty, hand the copy to queue head, else free++. Priority (faculty) lives in the one enqueue method."
  },
  "reference_solution": {
    "$file": "reference.md"
  }
}
`````

ERRORS THE GATES GIVE
- "rubric: weights sum to 95, not 100"; "rubric: ai-feedback weighs 30, at most 20"; "diagram: required"
- HLD: "estimates: an HLD case needs at least 3"; "expected_components: an HLD case needs at least 6"; "deep_dives: an
  HLD case needs at least 2"; "estimate lunch-qps: the solver says 4.86, the answer is 4.9"
- LLD: "kata: an LLD case needs one"; "entities: an LLD case needs at least 3"; "kata.implementations[0]: solution
  file x is not in files"; "bundle_order names x, which is not in files"; "python project files must sit at the top
  level"; "only Main may be public"; "change_files missing for the change request"; "kata: one implementation per
  language"
- "concept_checks[1]: correct is past the last option"; schema errors for extra fields (a "translations" key is one)

SELF-CHECK BEFORE THE LAST REPLY
[ ] item.json parses; only the fields above; no translations; the rubric sums to 100.
[ ] HLD: 3+ estimates, each solver prints exactly its answer; 6+ components; 2+ deep dives; the numbers in the
    walkthrough match the estimates.
[ ] LLD: 2+ languages; every starter builds and fails a test; every solution passes every test (run two tests in your
    head per language); change_files pass the old and the new tests; the old solution fails a new test.
[ ] reference.md 1,200–2,500 words, the diagram marker, Notes; no company claims, no invented statistics.
``````

**INPUT** (aap bharo)

``````text
INPUT FOR P9
mode: hld                         (hld | lld)
slug: hld-<name>
the ask: <one line, e.g. "Design the result portal of a state board exam for 20 lakh students on result day">
focus: <what the case teaches, e.g. a read-heavy spike, caching, a CDN, graceful degradation>
difficulty: medium
languages (LLD only): java, python
author: Parikshaa content team
``````

### P10. Contest ka original sawaal (P6 ke saath ek extra box)

Owner: naya chat: P0, phir **P6 ka poora box**, phir **ye box**, phir INPUT. Contest ke sawaal practice me nahi dikhte
(`reserved: true`); editorial format ke hisaab se zaroori hai, par contest khatam hone tak learner ko nahi dikhta (ye
contest wala feature tay karega; tab tak reserved items publish nahi hote). DSA-CP §10: 424 original sawaal (S3–S7: 20
set × 5, S9: 10 × 6, S10: 13 × 6, S11: 14 × 7, team: 8 × 11).

**COPY THIS**

``````text
JOB P10: AN ORIGINAL CONTEST PROBLEM. Follow every rule of JOB P6 above, with these changes and additions.

WHAT IS DIFFERENT FROM P6
- Purpose: a problem of a timed Parikshaa contest set. Learners meet it for the first time in the contest, under a
  clock, with no topic tag. It never appears in practice before the contest.
- "reserved": true. No "placement" (the contest set lists it). No "seo".
- Slug: "ct-<set id>-<letter>-<story>", e.g. "ct-s9-04-c-ferry-tickets" (the INPUT gives the set id and the letter).
- Difficulty: the INPUT gives the letter (A is the easiest of the set), the level (L1 to L4) and the rating; the
  problem must really sit at that rating: not a known textbook exercise in disguise, one key observation (C and later:
  two ideas joined, or a proof the learner must find).
- The statement is complete and unambiguous on its own: every limit, every output rule, what to print when there is
  no answer, how ties break. Contest learners cannot ask questions: write the statement so no question is needed.
  Simple English plus the Hinglish twin, as in P6.
- No hint gives the solution away: hints 1 and 2 only point at what to notice; hint 3 names the key step.
- Strong hidden tests, because a weak test set ruins a contest:
  - totals at least L1 30 · L2 45 · L3 60 · L4 80 (more than practice), at most 400;
  - "anti": a test for every plausible wrong idea (greedy that fails, an int overflow, O(n^2) at max n, a missed
    corner like n = 1 or all equal, an off-by-one at the boundary), and the wrong solutions that prove it: at least
    3 wrong solutions, one of them a plausible greedy or heuristic that passes the samples;
  - "random_large": 5+ tests at the maximum limits, from gen.py with different modes (random, worst case for the
    intended solution, special shapes);
  - if the answer can be large, a test where it passes 2^31 − 1;
  - if many outputs are right, a custom checker (P6, checker kind "custom") that accepts every right output.
- Time limits as in P6, and a sentence in the editorial's "### Common mistakes" naming the complexity that times out.
  For L3 and L4, if the Python reference cannot finish the largest tests in time, set "expected_from": "cpp", and
  still size the largest tests so the Python reference finishes them within its own limit (it makes the outputs
  for now).
- The editorial is written in full (the long form for its level, both languages) for after the contest. Its
  "## Problem" step does not restate a hint that was hidden in the contest.
- The dry-run visual, starters (S3 and later: the template with an empty solve()), the five references, brute,
  generator and validator exactly as P6.

EXTRA SELF-CHECK
[ ] "reserved": true; no placement; no seo; the slug starts "ct-".
[ ] The statement answers every question a contestant could ask.
[ ] At least 3 wrong solutions, one a plausible heuristic that passes both samples; the tests break each one.
[ ] The totals meet the contest minimum for the level; random_large tests at the maximum limits.
``````

**INPUT** (aap bharo; P6 ke INPUT ki jagah; pehle 20 bhare hue: `content/incoming/inputs/contest-first-20.txt`)

``````text
INPUT FOR P10
contest set: s9-04  (S9 set 4 of 10; 6 problems A-F)
letter: C · level: L2 · rating: 1500
topics allowed (from the stage's chapters, no tag shown to learners): greedy with an exchange proof, constructive, bits
other problems of this set (do not repeat a topic or an idea): A: <slug: one line>, B: <slug: one line>
related candidates (our problems that exist; put 2 to 4 of them in "related", easier to harder; never another slug):
  <slug (stage, level), ...>
author: Parikshaa content team
``````

### FIX. Validator ke baad: sirf jo galat hai wahi theek karwana

Owner: Claude ka FIX message (validator ki lines) mile to **usi chat** me ye box aur uske neeche Claude ki lines paste
karo. AI sirf badli hui files dobara dega; unhe purani files ki jagah save karo (poori file badlo) aur wapas do.

**COPY THIS**

``````text
FIX: our validator and reviewer checked your files. Below are their messages, one per line, each with the file or
field it is about. Fix ONLY these problems; change nothing else (no other wording, no other file, no slug).

How to reply:
- Return every file that changes, WHOLE, with its "### FILE: <path>" line and the five-backtick fence, exactly as
  before (a long Markdown file may come in parts with CONTINUES, as before). Do not return files that do not change.
- If a message says a text is too short, add depth (worked examples, wrong turns with their wrong output, proofs,
  solved variants, common mistakes), never filler or repetition, in the language it names.
- If a message says the Hinglish twin differs (code blocks, `code` spans, numbers, markers, counts of headings,
  Notes or tables), make the Hinglish match the English exactly in those things.
- If a test, solution or starter fails, find the real cause first; then fix the program or add the test the message
  asks for. Never weaken a test to make a wrong program pass.
- If you think a message is wrong, say so in one line "DISAGREE: <message>: <why>" before the files.
- End with "SELF-CHECK: passed (fixed: <list>)".

MESSAGES:
``````

---

## Hissa C: Claude ke liye (wapas aaye content ko lagana)

Pehle `npm ci && npm run build` (gates `packages/api/dist` se chalte hain). Zip kisi scratch folder me kholo, kabhi repo
ke andar nahi. Har kaam me pehle `--dry-run` ya `--no-run`, phir poora.

**INPUT packets dena** (owner maange tab):

```text
node scripts/content-prompt-inputs.mjs editorial --stage S1 --out /tmp/packets          # P1: S1 ke jin editorials ka long roop baaki
node scripts/content-prompt-inputs.mjs editorial --chapter for-loop --out /tmp/packets   # ek chapter
node scripts/content-prompt-inputs.mjs lesson --stage S2 --thin --out /tmp/packets      # P2: 2,500 shabd se kam wale lessons
node scripts/content-prompt-inputs.mjs markers --out /tmp/packets                       # P4: CONTENT-TODO Kaam 3 ki list (27; prime-check-flag P4 ka namoona hai)
node scripts/content-chapter-cards.mjs --check                                          # P6/P6b: cards curriculum se mel khaate hain
```

Har packet ek `.txt`; folder zip karke owner ko do. Chapter cards `dsa-cp.json` badalne par dobara banao
(`node scripts/content-chapter-cards.mjs`; test `content-chapter-cards.test.ts` `--check` chalata hai).

**Kaam ke hisaab se:**

| Kaam | Kahan rakhna | Jaanch aur import |
|---|---|---|
| P1 editorials | delivery ka `editorials/` | `node scripts/content-intake.mjs <delivery>/editorials --dry-run`, phir bina `--dry-run` (G1–G6: version + 1, `long` aur level ka target, sirf editorial/seo badla, depth `--strict`, worked examples reference se, dupes). Import text-only raasta: runner 0 call |
| P2 lessons | delivery ka `lessons/` | `content-intake.mjs <delivery>/lessons --dry-run`, phir likho. "needs a run" wale: `node scripts/content-validate.mjs content/launch/<stage>/<chapter>/lesson` (Docker). Picture brief stage ke `LOG.md` me "Pictures needed" ke neeche; picture aaye to `<!-- picture: x -->` ki jagah brief ki `![...]` line, file `images/` me (publish P20b ke baad) |
| P3, P5, P7 MCQ | ek bundle folder: `manifest.json` (`languages: ["en", "hi-Latn"]`, jo track chahiye) + `mcq/<slug>/item.json` | `placement` jodo (checkpoint ke `reserved` me nahi; unke slugs stage manifest ke `tracks[].checkpoints[].sets` me), phir `node scripts/content-validate.mjs <folder>` (solver gate 9), `content-launch-dupes.mjs` |
| P4 markers | delivery ka `markers/` | `node scripts/content-marker-patch.mjs <delivery>/markers --unsafe-local` (ya runner): har `patch.json` ki shakal (sirf 5 keys, version + 1, visual ids wahi), har `line_edits` ka `before` file ki line se, `after` me sirf marker badla; phir scratch copy par patch laga kar trace harness aur `content-validate.mjs --no-run`. Sab PASS ho to wahi command `--write` ke saath (item.json aur references likhta hai). `prime-check-flag` ka patch P4 ke EXAMPLE 1 se `markers/prime-check-flag/patch.json` me save karke saath me lagao. Phir CONTENT-TODO ki Kaam 3 list se wo items hatao |
| P6 problems (S6–S12) | `content/launch/<stage>/<chapter>/problems/<slug>/` | **Pehle** stage ka naya `manifest.json` (dsa-cp track; module ke English title cards se, Hinglish `dsa-cp.json` se): visuals CLI aur stage import bina iske folder lete hi nahi. Phir poora validator Docker me (gates 3–11), `content-editorial-depth.mjs --strict`, visuals CLI (`--folder content/launch/<stage> --slug <slug>`), `content-launch-dupes.mjs` (poora `content/launch`; scratch copy me stage folders symlink bhi chalte hain, aur 0 items par wo fail karta hai) |
| P6 checkpoint (78) | stage bundle ke andar ek alag folder (jagah coordinator tay kare; ye kisi chapter ka hissa nahi) | Upar jaisa; `reserved: true`, `placement` nahi; slugs stage manifest ke `checkpoints` me (`sets[0]` pehla, `sets[1]` retake). Publish P44 ke baad |
| P6b lesson (naya chapter) | `content/launch/<stage>/<chapter>/lesson/` | `node scripts/content-from-docs.mjs <delivery>/lessons/<chapter> --out content/launch/<stage>/<chapter>/lesson --no-base`, phir `placement` (dsa-cp, card ka module, position base), `tags`, `difficulty` card se; validator (gate 8 Docker me). `plans/` owner ke liye rakho (P6 INPUT) |
| P7 lesson | bundle folder (jaise `content/cs/<subject>/`) | `content-from-docs.mjs ... --no-base`, phir `course` (`dbms`, `os`, `cn`, `ood`), `tags`, `difficulty`, CS track me `placement`; validator |
| P8 SQL | bundle folder (jaise `content/sql/<concept>/`) | Poora validator (SQLite par har dataset, alternatives, wrong) |
| P9 design | bundle folder (jaise `content/design/`) | Poora validator; Learn page nahi, isliye draft |
| P10 contest | bundle folder (jaise `content/contest/<set>/`) | P6 jaisa; `reserved: true`; contest feature ke set me slugs |

**Review (INSTRUCTIONS §5):** har batch ka kam se kam 10 me 1 item poora padho (checkpoint, `dsa-cp` trunk aur nayi
author ka pehla batch poora): C++/Java/STL ke daave, numbers, outputs, Hinglish ka swaad. Gambhir galti mile to poora
batch FIX ke saath wapas. Galti ki lines owner ko FIX message me do (Hissa B, FIX box).

**Phir:** content branch par commit, PR, CI hari, merge, "Content import (VM)" se staging, acceptance, tracker
(`docs/PREP-TRACKER.md`: 142 ki row aur Build log) aur `docs/LEARN-HANDOFF.md`. Publish owner ka (TOTP) ya Content
reviewer ka.

### Batch se chalana (API par, owner ke credit se)

Owner ka faisla (8 Dec 2026, PREP-TRACKER "Faisle"): baaki content API ke **Message Batches** raaste se banega, owner ke
credit par (batch ka daam list price ka aadha). Script: `scripts/content-batch.mjs` (test `content-batch.test.ts`, bina
network ke). Wahi prompts jaate hain jo is file me hain: system me **P0** aur kaam ka **COPY THIS** box (cache ke saath),
user message me kaam ka **INPUT** aur ek chhota "BATCH MODE" note. Script kuch import ya publish nahi karta.

**Sirf problems, editorial baad me** (owner, 8 Dec 2026: "editorials mat likhana API se mere credit se, abhi nahi; bs
problems create kar do; jinka editorial reh gaya unhe yaad rakho, baad me karenge"). Isliye:

- **P6 aur P10** (S6–S12 chapter ke problems P6b ke plan se, S0–S3 checkpoint ke problems, contest ke problems) apne aap
  **problems-only** chalte hain. System ke aakhir me ek "PROBLEMS-ONLY MODE" block (script me `problemsOnlyRules`, cache
  ke saath) kehta hai: poora problem do (statement aur Hinglish, formats, constraints, samples, poora test plan,
  `gen.py`, `validator.py`, paanchon bhasha ke reference, brute, galat solutions, starters, checker, har bhasha ka time
  limit, hints, approaches, revision card, glossary jab INPUT maange, dry-run visual aur uske `viz` markers), par
  editorial **chhota**: `"editorial_length": {"form": "standard", "target_words": 200}`, har bhasha me 250–400 shabd.
  Ye gates ka sabse chhota roop hai jo phir bhi learner ke kaam ka hai: paanch `##` headings, sample 1 aur kyun, ek
  `> **Note:**`, "### Example 1" ke saath "Why this example?", `### Brute force` aur `### Optimal` (L0 par `### Direct
  approach`), `[[code-tabs]]`, `[[visual:id]]`, time complexity aur ek aam galti. Bharaav nahi. (Gate: `standard`
  editorial 85% of `target_words` = 170 shabd se neeche fail; schema me `target_words` kam se kam 200.)
- **P1** (S0–S5 ke lambe editorials) `plan` hi nahi karta; owner ke shabd quote karke mana karta hai. `--allow-editorials`
  sirf owner ki haan par: tab P1 chalta hai, aur P6/P10 bhi lamba editorial likhte hain.
- `submit` aur `fix` bhi wo run nahi bhejte jo lamba editorial likhe: P1 ka run, ya P6/P10 ka run jo problems-only se
  pehle plan hua (manifest me `mode` nahi) ya jiske kisi request me PROBLEMS-ONLY MODE block nahi. Aisa run sirf tab
  jaata hai jab `plan` `--allow-editorials` ke saath hua ho; warna `plan` dobara chalao (ab problems only).
- Andaaza (offline, effort high): ek problem ~26k output tokens (P10 ~32k), `max_tokens` ~53k (P10 ~65k); lambe
  editorial ke saath ye ~44–52k (P10 ~86k) tha. `plan` har run ke liye "per problem" line me tokens aur dollar dono
  chhaapta hai (aapke daam par).
- **Bache editorial yaad rehte hain:** har run ke folder me `editorial-pending.json` (plan par har problem "planned",
  submit par "sent", fetch par jo problem aaya uska slug, "delivered"; jo item.json `form: "long"` de wo nahi gina).
  `node scripts/content-batch.mjs pending-editorials` saare runs ke bache editorial + S0–S5 ke wo problems jinke
  `item.json` me `"form": "long"` nahi, stage-war ginti ke saath (`--list` har slug, `--json` sab kuch). `submit`/`fetch`
  ki handoff line me bhi "(problems only: long editorials owed)" aata hai.

**Model ka naam repo me kabhi nahi** (koi file, comment ya commit). Model `--model <model-id>` se ya untracked
`.content-batch/config.json` se aata hai; daam bhi wahin se (`--price-in`, `--price-out`, `--price-cache-read`: list price,
USD per million tokens, provider ke price page se). API key sirf environment variable me (jo SDK khud padhta hai,
`ANTHROPIC_API_KEY`); script use kabhi print ya file me nahi likhta. Key na ho to `submit`, `status`, `fetch` kuch nahi
bhejte; `plan`, `submit --dry-run`, `fix --dry-run`, `check` bina key ke chalte hain. Cloud session ka network proxy ke
peeche hai: Node ka fetch proxy tabhi maanta hai jab `NODE_USE_ENV_PROXY=1` ho, isliye `HTTPS_PROXY` dikhe to script khud
ko isi ke saath dobara chalata hai (kuch karna nahi).

Config ka dhaancha (`.gitignore` me hai; har kaam ka alag model, effort ya daam `jobs` me; flag config se upar):

```json
{
  "model": "<model-id>",
  "prices": { "in": 0, "out": 0, "cache_read": 0 },
  "jobs": {
    "P3": { "model": "<sasta-model-id>", "prices": { "in": 0, "out": 0, "cache_read": 0 } },
    "P6": { "effort": "xhigh" }
  }
}
```

**Chat ke kai replies ek reply me kaise:** batch ka har request ek hi turn hai, koi "continue" nahi likh sakta. Isliye
INPUT ke neeche ka note kehta hai: READY mat likho; kaam ki saari files isi ek reply me, kaam ke kram me (P2 ke Reply
1–4, P6/P10 ke Reply 1, 2, 3, 4+, P6b ke Reply 1–5 ek ke baad ek); `NEXT:` aur `CONTINUES:` nahi, har file poori; aakhir
me SELF-CHECK. MCQ (P3, P5): ek INPUT box ke saare sawaal ek reply me, isliye ek box me **20 tak** (`count`); zyada ho to
box ko todo (har box ka apna `first number` aur mix ka hissa). P10 ka system: P0, phir P6 ka box, phir P10 ka box (A2),
phir problems-only block (chaaron cache ke saath: ek request me 4 se zyada cache breakpoint nahi).
**FIX** usi chat jaisa: request me teen turn: user (wahi INPUT), assistant (item ki files jaisi abhi hain), user (FIX box
+ gates ki lines + note). Jo reply lambai ki seema (`max_tokens`) par kata, uski kati ya chhooti files FIX me "missing"
ke saath maangi jaati hain, aur us round me run ki poori seema (`--max-tokens-cap`, default 128000) milti hai. Jo item
errored ya expired hua, wo wahi request dobara jaata hai. Jo item AI ne mana kiya (refusal), wo FIX me apne aap nahi
jaata (`--include-refused`).

**Kaun sa kaam, INPUT kahan se:**

| Kaam | `plan` ka chunav | INPUT |
|---|---|---|
| P1 | sirf `--allow-editorials` ke saath (owner ki haan): `--stage S0,S1` · `--level L0` · `--chapters` · `--slugs` · `--limit N` (`--all`: jo lamba ho chuka wo bhi) | packet, apne aap (`content-prompt-inputs.mjs` ke functions) |
| P2 | `--stage` · `--slugs <chapter>` (default sirf 2,500 shabd se kam wale; `--all`) | packet, apne aap |
| P4 | `--slugs` · `--limit` | packet, apne aap (CONTENT-TODO Kaam 3; `prime-check-flag` namoona hai, nahi jaata) |
| P6b | `--cards <chapter>` · `--stage S6` | chapter card, apne aap |
| P6 (problems only) | `--plans <P6b ka run>` `--cards <chapter>` · `--level` · `--slugs` | card + plan ki line (plan card se mel na khaye to mana) |
| P6 checkpoint (problems only) | `--input content/incoming/inputs/checkpoint-S0-S3.txt` · `--stage S0` · `--slugs chk-s0-f01,...` · `--limit N` | 78 CHECKPOINT CARD, taiyaar (neeche "INPUT files") |
| P10 (problems only) | `--input content/incoming/inputs/contest-first-20.txt` · `--slugs ct-tr-01-a,...` · `--limit N` | 20 contest INPUT box, taiyaar |
| P3, P5 (aur apne bhare box) | `--input <file>` · `--stage` (box ki `stage:` line) · `--slugs <key>` | file me ek ya zyada bhare hue INPUT box (har box apni pehli line se shuru, jaise `INPUT FOR P3`, `CHECKPOINT CARD`) |

**INPUT files (owner ko kuch type nahi karna):** `content/incoming/inputs/` me do file, curriculum (`dsa-cp.json`) se
bani aur git me: `checkpoint-S0-S3.txt` (S0–S3 checkpoint pool ke **78** coding cards: S0 20, S1 24, S2 20, S3 14; har
stage ka pehla set `chk-sN-fNN`, phir retake set `chk-sN-rNN`; har card me stage ka level, rating, starter aur statement
ka niyam (P6 ke INPUT box ke neeche wali table), ek "main skill" (stage ka ek chapter aur uska ek objective jo program
se jaancha ja sake, set me koi chapter do baar nahi; S0 me kaam ki kism: print, fix-the-bug, exact format), set ke
baaki sawaal, kyunki batch me sab ek saath likhe jaate hain, aur `related candidates`: us chapter ke 2–4 asli problems)
aur `contest-first-20.txt` (P10 ke **20** box: S3–S7 trunk ke 4 set × 5, sets 1, 7, 14, 20; rating 800–1900, level
L1 8 · L2 7 · L3 5, topics S2–S8 ke chapters se; `related candidates` dono topic chapters se, S6+ ka chapter card ki
list se). Main skill ke liye kaunse objective nahi chalte, wo `NOT_CODABLE` me hai (word-for-word curriculum se; input
padhna jab starter padhta hai, MCQ wale kaam jaise trace table ya complexity batana, samjhaana, draw, andaaza, process).
Dobara banana: `node scripts/content-batch.mjs inputs`; mel jaanchna: `inputs --check` (test bhi yahi chalata hai;
`content/launch` me kisi chapter ke problems badlein to bhi yahi batata hai). Haath se mat badlo: generator
`scripts/content-batch-inputs.mjs` me hai (contest ke 20 spec `CONTEST_FIRST_20` me, curriculum se jaanch ke saath).

**Kram: pilot (10 S0 checkpoint problems), phir baaki checkpoint, phir contest ke 20, phir S6+ chapters; editorials
baad me.** Pehle `npm ci && npm run build` (check ke gates `packages/api/dist` se chalte hain). `--max-usd` poore
ledger par lagta hai: kharch ho chuka + jo batch abhi chal rahe + ye run. Budget "expected" andaaze par nahi,
**guarded** par ginta hai: expected × 1.5 (`--safety N`, ya config me `"safety"`), kyunki andaaza moota hai (tokenizer,
sochne ka hissa). Chalte hue batch bhi guarded figure se pending gine jaate hain. Kul $200 me $20 ki jagah chhodo:
`--max-usd` kabhi 180 se upar nahi.

**1. Pilot: S0 checkpoint ke pehle set ke 10 problems, problems only** (`--max-usd 10`; 10 problems ka guarded andaaza
plan chhaapta hai):

```text
node scripts/content-batch.mjs plan --job P6 --input content/incoming/inputs/checkpoint-S0-S3.txt --stage S0 --limit 10 \
  --name P6-chk-S0-pilot --model <model-id> --price-in <USD> --price-out <USD> --price-cache-read <USD> --max-usd 10
node scripts/content-batch.mjs submit P6-chk-S0-pilot --max-usd 10 --dry-run   # kya jaayega; API call nahi
node scripts/content-batch.mjs submit P6-chk-S0-pilot --max-usd 10             # bhejo (budget se upar ho to mana)
node scripts/content-batch.mjs status P6-chk-S0-pilot                          # haal
node scripts/content-batch.mjs fetch P6-chk-S0-pilot --wait                    # khatam hone par files (har 60 s dekhta)
node scripts/content-batch.mjs check P6-chk-S0-pilot                           # validator --no-run + depth, sirf dry run
node scripts/content-batch.mjs check P6-chk-S0-pilot --run-code                # code chala kar poora gate (Docker)
node scripts/content-batch.mjs fix P6-chk-S0-pilot --max-usd 10 --dry-run      # fail wale ka FIX round, dekho
node scripts/content-batch.mjs fix P6-chk-S0-pilot --max-usd 10                # bhejo (run P6-chk-S0-pilot-fix1)
node scripts/content-batch.mjs fetch P6-chk-S0-pilot-fix1 --wait               # files pehle run ki delivery me
node scripts/content-batch.mjs check P6-chk-S0-pilot
node scripts/content-batch.mjs ledger                                          # kul kharch aur pending
node scripts/content-batch.mjs pending-editorials                              # bache lambe editorial (pilot ke 10 bhi)
```

Pilot ke baad: `fetch` ki "output tokens ... times the estimate" line ka guna config me P6 ka `"output_factor"` banao,
10 me se kam se kam 1 problem poora padho (checkpoint: sab), aur owner ko kharch batao. Tab aage.

**2. Baaki checkpoint (68: S0 retake ke 10, S1–S3 ke 58).** Wahi file, bina `--stage`/`--limit`: `plan` pilot ke 10
apne aap chhod deta hai (ek item, ek run).

```text
node scripts/content-batch.mjs plan --job P6 --input content/incoming/inputs/checkpoint-S0-S3.txt \
  --name P6-chk-S0-S3 --model <model-id> <daam> --max-usd <N>
node scripts/content-batch.mjs submit P6-chk-S0-S3 --max-usd <N> --dry-run
node scripts/content-batch.mjs submit P6-chk-S0-S3 --max-usd <N>
# phir upar jaisa: status, fetch --wait, check, fix, pending-editorials
```

**3. Contest ke pehle 20 (P10, problems only).**

```text
node scripts/content-batch.mjs plan --job P10 --input content/incoming/inputs/contest-first-20.txt \
  --name P10-contest-first-20 --model <model-id> <daam> --max-usd <N>
node scripts/content-batch.mjs submit P10-contest-first-20 --max-usd <N> --dry-run
node scripts/content-batch.mjs submit P10-contest-first-20 --max-usd <N>
# phir status, fetch --wait, check, fix
```

**4. S6+ chapters.** Har chapter ke liye pehle P6b (plan + lesson + quiz; lesson editorial nahi hai), `check` se plan card
se mel khaye, phir us plan ke problems P6 se (problems only):

```text
node scripts/content-batch.mjs plan --job P6b --cards tree-basics-traversals --name P6b-S6-tree-basics \
  --model <model-id> <daam> --max-usd <N>
node scripts/content-batch.mjs submit P6b-S6-tree-basics --max-usd <N>
node scripts/content-batch.mjs fetch P6b-S6-tree-basics --wait
node scripts/content-batch.mjs check P6b-S6-tree-basics                         # plan card se mel + lesson converter
node scripts/content-batch.mjs plan --job P6 --plans P6b-S6-tree-basics --cards tree-basics-traversals \
  --name P6-S6-tree-basics --model <model-id> <daam> --max-usd <N>
node scripts/content-batch.mjs submit P6-S6-tree-basics --max-usd <N>
```

**5. Editorials baad me (owner ki haan par).** `node scripts/content-batch.mjs pending-editorials` batata hai kitne
bache: stage-war (S0–S5 content ke ~1,662 + har run ke problems). Owner "ab editorials karo" kahe tab: S0–S5 ke liye
`plan --job P1 --allow-editorials ...`, aur naye problems ke lambe editorial unke `content/launch` me aane ke baad.
`--allow-editorials` owner ki haan ke bina kabhi nahi.

**Har `submit` aur `fetch` ke baad:** script ek `handoff` line chhaapta hai (run, kaam aur chunav, batch id, paisa;
model ka naam nahi). Wo line `docs/LEARN-HANDOFF.md` me daalo aur push karo. Kyun: ledger (`.content-batch/`) aur run
ke folder (`content/incoming/batch/<run>/`) git me nahi jaate, autosave bhi unhe nahi bhejta. Naye container me ledger
khaali hota hai ("spent $0") aur chalta hua batch kisi run se juda nahi hota. Isliye pilot aur bulk ek hi container me
chalao, aur har FIX round ko `fetch` tak usi container me (FIX round pehle run ki delivery par tika hai). Naye container
me:

```text
node scripts/content-batch.mjs ledger --add-spent <USD> --note "Console usage, <date>: pehle ka session"   # pehle ka kharch
node scripts/content-batch.mjs batches                                     # account ke batch, kaun kis run ka
node scripts/content-batch.mjs plan <handoff line ka chunav, jaise --job P6 --input content/incoming/inputs/checkpoint-S0-S3.txt --stage S0 --limit 10> --name <wahi run> --model <model-id> <daam>
node scripts/content-batch.mjs recover <run> --batch <msgbatch id>         # run aur batch phir se jude
node scripts/content-batch.mjs fetch <run> --wait
```

**Submit ka jawab na aaye to dobara submit mat karo.** `submit` batch banane ki call ek hi baar karta hai (SDK ka apna
retry band: us call me koi idempotency key nahi, retry doosra paid batch bana sakta hai). Call se pehle run
"submitting" likha jaata hai, ledger me pending ke saath. API ne saaf "na" kaha (status 400-499), to batch bana hi
nahi: run saaf, phir `submit`. Jawab hi na aaye (timeout, connection), to batch ban gaya ho sakta hai: `submit`,
`status`, `fetch` mana karte hain jab tak `recover <run>` na chale. `recover` account ke batch dekhta hai: is run jitne
requests wala, submit ke baad bana, kisi aur run ka nahi, aisa ek mile to jod deta hai. Kai milein to list deta hai,
`--batch <id>` se chuno. Koi na mile aur pakka pata ho ki kuch nahi gaya (jaise proxy ne host mana kiya), to
`recover <run> --not-created`.

**Ek item, ek run.** `plan` wo items chhod deta hai jo isi kaam ke kisi bheje hue run me hain (fail hue items us run
ke FIX round se theek hote hain). Isliye pilot ke baad poori checkpoint file pilot ke 10 items dobara nahi kharidti,
aur `--limit` naye items par lagta hai. `submit` bhi mana karta hai agar plan ke baad koi aur run inhi items ko le gaya.
Jaan-boojh kar dobara: `plan ... --again`. `fix` bhi mana karta hai jab pichhla FIX round abhi chal raha ho: pehle
`fetch <run>-fix<N> --wait`, phir `check`, phir `fix`.

`plan` offline andaaza deta hai: input = akshar / 3.5 (`--exact`: API ka token counter, key chahiye), output = kaam ki
lambai ka target (dono bhasha) + effort ke hisaab se sochne ka hissa; "expected" aur "worst case" (koi cache hit nahi,
har request apne `max_tokens` tak). Fetch ke baad asli kharch ledger me (`.content-batch/ledger.json`, untracked) aur
ek line: asli output tokens andaaze ke kitne guna. Wo guna config me us kaam ka `"output_factor"` bana do, agla andaaza
sahi aayega.

**Run ka folder** `content/incoming/batch/<run>/` (git me sirf README): `requests.jsonl`, `manifest.json` (plan);
`editorial-pending.json` (bache lambe editorial: plan, submit aur fetch par likha jaata hai); `replies/<custom_id>.md`
(AI ka poora jawab), `report.json` (har item: status, stop reason, usage, kharch, likhi files, chhooti files),
`state.json`, `delivery/` (A3 wala dhaancha) (fetch); `check.json`, `report.md` (check). FIX round
`<run>-fix<N>` alag folder hai, par uski files pehle run ki `delivery/` me jaati hain (purani `<run>-fix<N>/replaced/`
me).

**report.md kaise padhein:** "Saar" me items, paas, fail, jawab nahi aaya (errored, expired, ya koi file nahi), AI ne
mana kiya, aur kharch (is run + iske FIX rounds, aur poora ledger). "Har item" table me har `custom_id` ka nateeja aur
pehli galti (baaki `check.json` me). Gate ki galti jo kisi ek item ke folder ka naam leti hai, sirf usi item par lagti
hai: jaise kisi reply ka folder jisme `editorial.md` nahi (kati ya galat naam), wo item fail hota hai, baaki nahi.
"Poore delivery ki galti" wali line kisi item par nahi lagti aur FIX round me nahi jaati: use haath se dekho (`check`
tab bhi exit 1 deta hai). PASS ka matlab: Hissa C ke gates (P1/P2 intake G1–G6; P3/P5/P6/P10 validator
`--no-run` + depth; P4 `content-marker-patch.mjs`; P6b plan card se mel + converter + validator) ne dry run me kuch nahi
pakda. Code chala kar poora gate: `check <run> --run-code` (Docker, ya `--unsafe-local` sirf disposable container me).
P4 ke check me trace harness chalta hai: `check <run> --unsafe-local` (Hissa C ki P4 command jaisa) ya runner
(`CONTENT_RUNNER_URL`).
PASS ke baad bhi review (10 me 1 item poora) aur import Hissa C ki commands se, delivery folder par. `content-intake.mjs`
sab-ya-kuch-nahi likhta: import tab karo jab saare items PASS hon, ya PASS wale items alag folder me copy karke.
