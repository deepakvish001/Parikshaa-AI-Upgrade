# Projects: asli chhota system banao, browser me (plan, 29 Dec 2026)

**Owner ne kya maanga (29 Dec 2026):** LeetCode ke "Project" page ke 8 screenshot dekar: "kuch aisa projects build kar sakte kya? pura
detailed plan do, complete end to end, hamare existing ke hisab se". Tracker row 197. **P0 mock ban gaya** ([mock-v7](mock-v7/README.md) "Aathvaan daur", 29 Dec); **P1 (judge aur content ka roop)** aur **P2 (database, API, pages)** bhi bane; **P3** ke 6 project staging par live hain (29 Dec). Switch `projects` staging ke `demo` par on, baaki site par band.

**Seedha jawab: haan.** Iska sabse mushkil hissa (learner ka server band sandbox me chalana aur chhupe checks se jaanchna) hamare paas
pehle se chal raha hai. Naya kaam: project ka roop, timer wala run, score, Python, content, aur aakhir me AI agent.

---

## 1. Screenshot me kya hai, aur hamare paas kya hai

| # | Unki cheez | Hamare paas aaj | Kya banana hai |
|---|---|---|---|
| 1 | Project list: category, level, status, topic filter, card | `build` screen (`LearnProjects.tsx`): 6 project, steps sirf device par tick hote hain, koi jaanch nahi | Asli list, server ke data se |
| 2 | Detail: background, task, "what this tests", level, topics, time limit, submissions | Nahi | Naya page |
| 3 | Bhasha chuno, shuru karne se pehle dialog, phir bhasha band | Bhasha ka chunav DSA me hai | Naya dialog, naya niyam |
| 4 | "Preparing" ke waqt 6 slide ka tour | Nahi | Chhota tour, sirf pehli baar. Hamara workspace turant khulta hai, container ka intezaar nahi |
| 5 | Workspace: file tree, tabs, locked files, README ka preview | **Code Studio** (`web/src/learn/studio`): file tree, tabs, read-only files, folder, autosave | Changes panel, Markdown preview, search |
| 6 | Run aur Submit, chhupe tests | **Web judge ka server hissa** (`packages/webjudge/src/server`): request, ek saath kai request, restart, log, file, database; gVisor me | Score (0–100), Python, SQLite |
| 7 | 45 min ka timer, 3 baar badhana | **Stage tests** (`learn-stage-tests.ts`): ghadi server ki | Badhane ka niyam |
| 8 | AI agent: repo padhe, diff de, learner Accept/Reject kare | **Work with AI** ki lab (`LearnAiLab.tsx`): haan/na aur wajah ka poora dhaancha, par AI ke jawab pehle se likhe hue | Asli model, P5 me |
| 9 | Asli terminal (bash) aur ports | Nahi. Judge me ek baar chalta hai, khula shell nahi | Pehle "Console" (§5c); asli terminal P7 me, alag machine par |
| 10 | Leaderboard, "helpful?", "interview me dekha?" | Leaderboard aur reactions ke hisse hain | Project ke apne |
| 11 | Company aur frequency (taala) | Data nahi hai | **Nahi dikhayenge** jab tak asli votes na hon. Company ka naam andaaze se kabhi nahi |

**Hum kahan behtar honge:**

1. **Turant khulta hai**, laptop par container ka intezaar nahi.
2. **English aur Hinglish** dono me statement aur check ki wajah.
3. **"Kyun fail hua" saaf:** request, jo aaya, jo chahiye tha, aur server ka log ek saath.
4. **Samjhao:** submit ke baad apne design par 3 sawaal. Isi ki interview me zaroorat hai.
5. **AI ka hisaab:** kitne sujhaav maane, kitne roke, kaunsa galat pakda. AE4 ki report wahi hai, sirf learner dekhta hai.
6. **Saboot:** poora project profile (`/u/<username>`) par.

**Niyam:** LeetCode ka naam, statement, test, icon, layout ka roop ya vaakya kuch nahi lenge (LEARN-HANDOFF §1.9 wala purana niyam). Design hamara v7,
kahaniyan hamari, spec hamare. "Rate limiter" jaisa vishay sabka hai, uska shabd aur test nahi.

---

## 2. Learner ka safar

```
Projects (list) → Project page → "Start?" dialog → Workspace (timer) → Run ⟲ → Submit → Score
                                                        │                            │
                                                   Sahayak (P5)          Samjhao → Result → reference hal → profile
```

1. **List.** Upar "Continue" ka dabba agar koi run khula hai. Tabs: All · Build · Fix · Design · AI. Filter: level, status, topic, bhasha, samay.
2. **Project page.** Background, Task, "What it tests", daayein level, topics, samay, AI ka niyam, mere submissions. Tab: Description, Leaderboard.
3. **Start dialog.** Samay, 3 baar +15 min, bhasha ("baad me nahi badlegi"). Checkbox "dobara mat dikhao".
4. **Workspace.** README khula milta hai; learner sirf khuli files badalta hai. Har badlaav khud save.
5. **Run.** Sirf dikhne wale checks. Har check par request, jawab aur log.
6. **Submit.** Dikhne wale aur chhupe checks. Score turant. Samay bacha ho to sudhaar kar phir submit; sabse achha score gina jaata hai.
7. **Samay khatam.** Us waqt ka code apne aap submit hota hai. Learner bina ghadi ke kaam jaari rakh sakta hai; wo score "after time" likha aata hai aur board par nahi jaata.
8. **Samjhao.** 3 sawaal: kaunsa hissa sabse mushkil tha, X kyun chuna, 10 guna load par pehle kya tootega. Jawab likhne par achha jawab dikhta hai, learner khud milata hai (AE2 jaisa, AI ki zaroorat nahi).
9. **Result.** Score, har hisse ka haal, laga samay, runs, AI ka hisaab. Ab reference hal aur editorial khulta hai.

**Reference hal kab khule:** score 100, ya run khatam ho chuka ho aur kam se kam ek submit hua ho. Khulne ke baad ka score board par nahi.

---

## 3. Screens (v7 roop, light, dark, phone)

**Jaisa bana (P2, 29 Dec):** `web/src/learn/projects/`. Address do hisse ke: workspace `build/work/<run>`, nateeja `build/run/<run>` (neeche ki table me purana socha hua naam hai).
Leaderboard, votes aur profile ki line P4 me. Start me "dobara mat dikhao" nahi hai: bhasha har baar chunni hoti hai. Switch on ho to Projects side bar me Problems ke baad; phone ke neeche ke 5 tab wahi.

| Screen | Address | Phone par |
|---|---|---|
| List | `#build` (wahi purana screen, `build`) | Poori |
| Project page | `#build/<slug>` | Poori |
| Start dialog, tour | wahi | Poora |
| Workspace | `#build/<slug>/work` | Padhna, chhote badlaav, Run, Submit; upar "bade screen par aasaan" |
| Result aur Samjhao | `#build/<slug>/runs/<id>` | Poora |
| Leaderboard | project page ka tab | Poora |
| Staff: project ki haalat, switch, votes | console → Learn | Poora |

```
Workspace (laptop)
┌───────────────────────────────────────────────────────────────────────────────────────┐
│ ← Seat Hold            ▶ Run     ⬆ Submit              ⏱ 38:12  +15      End   ⋯       │
├────────────┬───────────────────────────────────────────┬──────────────────────────────┤
│ FILES      │ README.md   seats.js ●   server.js 🔒      │ SAHAYAK (P5; tab tak Hints)  │
│  README 🔒 │                                           │                              │
│  seats.js ●│   editor (CodeMirror)                     │  Tum: hold ke expiry ka bug… │
│  server 🔒 │                                           │  Sahayak: seats.js me 1      │
│ CHANGES 1  │                                           │  badlaav   [Reject] [Accept] │
│  seats.js  ├───────────────────────────────────────────┤                              │
│            │ Checks 3/5 │ Requests │ Log │ Database    │                              │
└────────────┴───────────────────────────────────────────┴──────────────────────────────┘
```

- Panels aur unki chaudai Studio wale hi `usePanes` se. CodeMirror hi rahega; Monaco nahi (phone par kamzor, bhaari).
- **Changes:** starter se kya badla, file ke hisaab se diff, "is file ko wapas laao".
- Baingani rang sirf Sahayak ka (DESIGN-SYSTEM §0). Run aur Submit ke button problem page wale hi.
- Purane 6 demo project hatte nahi: "LRU cache service" aur "Mini SQL engine" asli project bante hain, baaki 4 list ke neeche "On your own laptop" me.

---

## 4. Project ka roop (content)

Aaj `content_items.type` me `project` hai aur `project.schema.json` bhi, par wo ek file jodkar stdin se chalne wala purana namoona hai aur publish
"Learn has no project page yet" kehkar rok deta hai. Naya roop **`parikshaa.content/project@2`**, jo server wale web problem
([SERVER-PROBLEM.md](../content/SERVER-PROBLEM.md)) ke check ki bhasha hi bolta hai.

**Jaisa bana (P1, 29 Dec): [../content/PROJECT.md](../content/PROJECT.md)**, namoona [content/projects/seat-hold](../../content/projects/seat-hold). Plan se teen farak:

- Folder `content/projects/<naam>/`, kyunki project kisi course ke track me nahi baithta.
- README ek hi hai; bhasha ka farak sirf naam ka: `{{main}}` Node me `seats.js`, Python me `seats.py`. English aur Hinglish dono, wahi language gate.
- Galat hal batata hai ki wo **kaun-kaun se** hisse khota hai (`fails`); ek bhi kam ya zyada ho to project ruk jaata hai.

**Sabse zaroori faisla: checks bahar se.** Check HTTP request, command ya file se poochta hai, learner ke function se nahi. Isliye **ek hi check set har bhasha par
chalta hai**, nayi bhasha ka matlab sirf starter aur hal. Bhasha badalne se score ka matlab nahi badalta. Locked `server.js` / `server.py` patla sa darwaza hai jo
learner ki file ko bulata hai.

**Har project publish hone se pehle (machine ke gate, `content-gates.ts`):** har bhasha me (1) reference 100, teen me se teen baar, (2) starter 40 se kam,
(3) har galat hal apne bataye hisse me fail (kam se kam 4 galat hal), (4) dono bhasha ka reference ek jaisa jawab de, (5) Submit 20 s ke andar,
(6) English aur Hinglish ke number aur code barabar. `Fix` me ek aur: starter ke bug utne hi, jitne batayein.

---

## 5. Judge

### 5a. Kya badalta hai

Naya sandbox nahi. `packages/webjudge/src/server` wahi, teen jod:

| Jod | Kya | Kitna |
|---|---|---|
| Score | ✅ Bana: `core/project-kit.ts` `projectScore`. Score API ginti hai, judge nahi | Chhota |
| Python 3 | `start` abhi sirf `node …` maanta hai (`server-project.ts` `START`); `python3 <entry>` jodna. ✅ Bana. Python 3.11 image me pehle se. Sirf standard library, `pip` nahi. Memory ki wahi had (192 MB), wahi ginti: 8 hamla-tests gVisor me hare | Madhyam |
| SQLite | Naya package nahi: Node me `node:sqlite`, Python me `sqlite3`. ✅ gVisor me dono: ek saath 10 request me ek hi row, restart ke baad bhi. Alag `sql` check **nahi** banaya: request se jaancho, taaki table ka naam learner ka apna rahe | Chhota |

**Naapa (29 Dec, gVisor, ek CPU, Seat Hold ke 13 check):** ek Submit Node me 5.0–5.4 s, Python me 5.2–6.7 s. Reference 3 me se 3 baar 100, shuru ka code 0, chhe galat hal 70, 75, 75, 85, 85, 0.
Baaki paanch pilot project (29 Dec, ek CPU): Node 4.4–7.6 s, Python 4.6–8.8 s; sabse dheema Desk Agent (14 check).
Samay wale niyam me intezaar nahi: band `server` file ki ghadi ko checks `POST /clock` se badhate hain, isliye dheemi machine par bhi sahi jawab fail nahi hota.

### 5b. Load, seedhi baat

- WEB-STUDIO.md ka naap: 9 check ka ek Submit ek CPU par kareeb 7 s; Run 2–3 s. Project ka Submit **naapa: 13 check 5–7 s** (andaaza 12–20 tha); 20 check ko 10 s maano.
- Staging par web judge ek baar me ek hi kaam karta hai, matlab **6–10 Submit prati minute**. 60 students ek saath Submit karein to
  aakhri ka nateeja 6–10 minute baad aayega. Queue 45 s baad "judge busy" keh deti hai, isliye project ka Submit rakha jaata hai aur apne aap dobara bheja jaata hai (stage tests jaisa).
- Ilaaj, isi kram me: (1) check fail hone par us hisse ke baaki na chalana, (2) Run me sirf dikhne wale checks, (3) queue me number dikhana (pehle se hai),
  (4) roz ki seema, (5) launch se pehle alag 4 CPU machine (Next.js wali machine hi, tracker "Ruka hua kaam"; dono kaam ek par).

### 5c. Terminal ki jagah "Console"

P1–P6 me khula bash nahi. Uske badle neeche 4 tab: **Checks**, **Requests** (apni 10 request bhejo; `Requests.tsx` pehle se), **Log**, **Database**; CLI project me
"args aur input dekar chalao" (pehle se). Isse in projects ka kaam poora hota hai, aur khaali baithe learner ka server kharcha zero.

Asli terminal P7: har learner ka apna sandbox 45 min tak zinda, ~0.5–1 GB. 16 GB machine par andaaza 12–20 log ek saath. Isliye sirf un projects ke liye jinme
sach me chahiye (Docker, Git, Linux), alag machine par, [LEARN-BUILD-LABS.md](../LEARN-BUILD-LABS.md) §4 ke hisaab se.

---

## 6. Data aur API

**Jaisa bana (P2, 29 Dec):** migration `0155` (Hire ka khula PR 0154 tak leta hai). Plan se farak:

- `learn_project_checks` ki jagah **`learn_project_versions`**: project ka har version poora (files, checks, hal). Koi learner policy nahi. Chalta run apne hi version par rehta hai.
- Judge ke paas ek submission ek hi server le jaata hai (`claimed_at`); 90 second me jawab na aaye to doosra le sakta hai. Judge me jagah na ho to 5 second baad phir. Hourly sweep bachi hui jaanchta hai.
- Samay khatam ya End par: learner ne kuch badla ho tabhi bhejte hain, aur pichhle submit jaisa hi ho to dobara nahi.
- Do page ek saath khule hon to baad wala purani files upar se nahi likhta (`saves`, 409 `changed_elsewhere`): learner chunta hai.
- Learner ke jawab me `hidden` aur `weight` naam nahi (OpenAPI ka purana pahra): `shown`, `worth`. Chhupe check ka naam pehle submit ke baad hi dikhta hai.
- `POST …/ask` P5 me. Naye raaste: `GET /project-queue`, `GET|PUT /practice-admin/projects`.

Apne tables, `practice_problems` me nahi: warna project har ginti, search aur plan me sawaal ban kar aa jaayenge, aur ek row me ek hi bhasha hoti hai.
Stage tests aur Work with AI ne bhi yahi kiya.

| Table | Kya | Learner padh sakta? |
|---|---|---|
| `learn_projects` | slug, version, kind, level, minutes, topics, `shown` (brief, starter, dikhne wale checks) | Haan, published |
| `learn_project_checks` | version ke saath poore checks, reference, galat hal | **Nahi**, koi policy nahi |
| `learn_project_runs` | learner, project + version, bhasha, `started_at`, `ends_at`, `extended` 0–3, `finished_at`, files | Apna |
| `learn_project_submissions` | run, files, kab aaya, haalat, score, hisse, `late` | Apna |
| `learn_project_steps` | sirf judta hai: open, run, submit, extend, AI se poocha, accept, reject + wajah | Apna |
| `learn_project_words` | Samjhao ke jawab, "helpful?", "interview me dekha?" | Apna |

- Ek learner ka ek hi khula run (unique partial index). Sab par RLS, org ke saath.
- **Migration number:** `main` par 0131 tak; khule PR [#225](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/225) me 0154 tak. Banate waqt dekhkar agla khaali number.
- Account download aur delete me sab table (`learner-data.ts`).

| Raasta (`/practice/:site/projects…`) | Kya |
|---|---|
| `GET /projects`, `GET /projects/:slug` | List, page |
| `POST /projects/:slug/runs` | Shuru (bhasha); khula run ho to wahi |
| `GET /project-runs/:id`, `PUT …/files` | Haalat, autosave |
| `POST …/run`, `…/submit`, `…/extend`, `…/end` | Run, Submit (202, phir haalat), +15 min, khatam |
| `POST …/words`, `GET …/reference` | Samjhao, hal (niyam §2) |
| `GET /projects/:slug/board` | Leaderboard |
| `POST …/ask`, `POST …/changes/:n` | P5: Sahayak, haan/na |

**Ghadi server ki:** submit us waqt se gina jaata hai jab aaya, judge kab khaali hua usse nahi (stage tests wala niyam). Judge busy ho to submission rakhi rehti hai, phir jaanchi jaati hai.

**Switch:** `projects` (Learn settings), default off. Off ho to purana Projects page jaisa hai waisa hi.

### Files

| Kahan | Naya | Badlega |
|---|---|---|
| `packages/core/src` | `project-kit.ts` (roop, score, ghadi ke niyam; pure) | `server-project.ts` (python3), `learn-config.ts` |
| `packages/webjudge/src` | `project.ts` (har version chalakar faisla; `check-cli` aur test dono) | `server/judge.ts`, `server/sandbox.ts` (Python) |
| `packages/store` | `learn-projects-store.ts`, migration | `learner-data.ts` |
| `packages/api/src` | `learn-projects.ts`, `learn-projects-routes.ts`, P5 `project-agent.ts` | `content-rules.ts`, `content-gates.ts`, `content-publish.ts`, `learn-lanes.ts`, `practice.ts` (judge ka raasta) |
| `packages/web/src/learn` | `projects/` (list, page, start, work, result), `api-projects.ts` | `LearnProjects.tsx`; Studio se `FileList`, `draft`, `Requests` saanjha |
| `docs/content` | `PROJECT.md` (writers ka brief), `schema/project@2` | `CONTENT-FORMAT.md` |

Studio ka `Work` ek problem se bandha hai. Use poora modne ke bajay uske hisse (file list, editor, requests) nikaal kar dono me lagenge; web problems ka bartav na badle, uske maujooda tests hi pahra denge.

---

## 7. AI agent (P5): Sahayak

**Jaisa bana (P5a, 31 Dec; switch band):** `packages/api/src/project-agent.ts`, niyam `packages/core/src/project-agent.ts`, migration `0166` (`learn_project_asks`: ek message aur uska jawab ek row; `learn_project_submissions.with_ai`).

- **Raaste:** `GET /project-runs/:id/talk`, `POST …/ask` (turant 202; jawab baat-cheet me aata hai, page padhta rehta hai), `POST …/changes/:n` (haan ya na, wajah ke saath). Haan par server badlaav ko learner ki **abhi** wali file me lagata hai; wo hissa badal chuka ho to kuch nahi lagta (`change_moved`).
- **Badlaav** = ek file, "ye likha hai, iski jagah ye" (`find` file me theek ek baar). Locked file, nayi file (jahan mana ho) aur na baithne wala badlaav learner tak pahunchta hi nahi: model ko wajah milti hai aur wo dobara sochta hai.
- **Model ko kya dikhta hai:** README, dikhne wale checks ke naam aur unka nateeja, learner ki files. Chhupe checks (submit ke baad bhi), hamara hal, editorial, "Explain it" ke sawaal, learner ka naam: kabhi nahi. Test har bheji hui request padhkar ye dekhta hai.
- **Hadein:** ek message par 8 kadam aur 3 baar checks; run me 40 message, din me 80 (jawab na aaye to ginti nahi); paisa ek message par $0.10, run par $0.50, din par $1; upar se org ka mahine ka budget.
- **Kab band:** run khatam; hamara hal khul chuka (100 points, ya samay ke baad kuch submit ho); apna test ya battle chalu; site par contest chalu; budget khatam.
- **AI ke saath:** jawab aane ke baad ka submission `with_ai`: board me nahi (doosri list P5e me), pehle 100 par **aadhe coins**.
- **Screen (P5b):** `web/src/learn/projects/ProjectSahayak.tsx`. Run ka `sahayak` true ho tabhi dayan taraf ka hissa "Sahayak" banta hai (Ask, Hints), warna pehle jaisa Hints. Badlaav ka diff learner ki abhi wali file se banta hai; wo hissa badal chuka ho to Accept band aur wajah likhi. Har message se pehle file save hoti hai, taaki Sahayak wahi padhe jo screen par hai.
- **Do taale:** server par `PROJECT_AGENT=on` (model badalna ho to `PROJECT_AGENT_MODEL`), aur site ka switch `projectAgent`. `SAHAYAK=on` se iska lena dena nahi. Kholne se pehle org ka mahine ka AI budget rakhna: khaali ho to sirf upar wali hadein rokti hain.

**Pehle ki haalat:** Sahayak ka AI jaan-boojh kar band hai (`TUTOR_COMING_SOON`, owner 3 Dec: "coming soon in paid plan") aur staging par AI key nahi. Isliye P1–P4 bina AI ke
poora product hai: panel me author ke likhe hints (3 seedhi) milte hain. P5 owner ki haan aur key ke baad.

**Kaise chalega:** loop hamare API me, apne haath ka (har badlaav par insaan ki haan chahiye). Model ke paas sirf ye auzaar:

| Auzaar | Kya |
|---|---|
| `list_files`, `read_file`, `search` | Learner ki files. Chhupe checks, reference aur editorial **kabhi nahi** |
| `propose_change` | Diff banata hai aur **ruk jaata hai**. File tabhi badalti hai jab learner Accept kare; Accept/Reject ke saath ek line ki wajah |
| `run_checks` | Sirf dikhne wale checks, learner ki Run ki seema me |

- Shell nahi, internet nahi, locked file nahi. Learner ka code aur log model ke liye data hai, hukm nahi.
- Project ka `ai`: `allowed` (badlaav bhi), `hints` (sirf samjhaye, code nahi), `off`. Chalu contest ya test me hamesha band.
- Seema: ek message par 8 kadam, ek run par 40 message aur token ki had, roz ki had, aur org ka mahine ka AI budget (pehle se hai).
- Naap pehle: 30 case ka eval (hal leak nahi, locked file ko haath nahi, galat diff ki dar) paas hue bina switch nahi khulta.

**Kharcha, ek poore 45 min ke run ka andaaza.** Maana: 60 model call, har call me 25,000 token context (90% cache se), kul 60,000 token output, $1 = ₹85.

| Model ka darja | Daam (input / output, 10 lakh token) | Ek run |
|---|---|---|
| Sabse sasta | $0.10 / $0.50 | **~₹5** |
| Beech ka | $2 / $10 | ~₹95 |
| Bada | $4 / $20 | ~₹190 |

Owner ka purana faisla (24 Oct) yahan bhi: lab me **sasta model**, mehnga sirf aakhri review me. 1,000 run mahine ke sasta par ~₹5,000, beech par ~₹95,000. Sasta kaafi achha hai ya nahi, ye eval batayega.

---

## 8. Score, board, saboot

**Jaisa bana (P4, 29 Dec):** migration `0157` (`learn_project_votes`).

- **Board** (`GET /projects/:slug/board`): har learner ka sabse achha run (points, phir samay). Samay ke baad wala ya hamara hal dekhne ke baad wala nahi. Naam sirf unke jo leaderboard me hain **aur** jinhone projects wale naye shabdon par haan ki (notice 3): purane members apne aap nahi jude. Kam log hon to naam nahi dikhte (leaderboard wali hi seema). Apna switch `projectBoard`, band; leaderboard bhi on ho tabhi. AI abhi nahi, isliye ek hi list; "AI ke saath" wali P5 me.
- **Coins, streak:** pehle poore 100 par, ek project ek hi baar, roz ki seema ke andar. Server us waqt gir jaaye to hourly sweep de deti hai (3 din tak).
- **Votes** (`PUT /projects/:slug/votes`): sirf jisne kuch submit kiya ho; kabhi bhi wapas. "Helpful" bhi 20 vote se pehle nahi dikhta.
- **Profile:** 60 ya zyada points wale. Doosron ko tabhi, jab learner Sharing khol kar naye shabdon ke saath Save kare; chaahe to ye hissa rok le.

- **Score** = paas hue hisson ka wazan (0–100). Hissa tabhi gina jaata hai jab uske saare check paas hon. 100 = "Solved", 60+ = "Partly".
- **Board:** score, phir samay. **Do alag list: bina AI, aur AI ke saath.** Samay ke andar wale, reference khulne se pehle ke hi. Naam wahi jo learner ne leaderboard ke liye chuna.
- **Coins, streak:** pehla 100 = ek hard problem jitne coins; us din ka streak.
- **Profile:** "Projects" ka hissa: naam, bhasha, score, tareekh, AI ke saath ya bina. Pramaan Score me **abhi nahi**: uske liye apne code par "Verified" sawaal chahiye (row 188 me server code abhi nahi).
- **"Interview me dekha?"** 20 vote se pehle kuch nahi dikhta; tab bhi sirf ginti, "learners say".

**Sach:** GitHub repo public hai, aur `content/launch` me hal aur chhupe checks usi me hain (tracker "Ruka hua kaam"). Jab tak repo private na ho, board aur score seekhne ke liye theek hain, saboot ke liye nahi.

---

## 9. Projects ki list (30, sab apne)

Bhasha: pehle Node aur Python dono me. L = level (E/M/H), min = samay.

**P3 pilot: pehle 6** (har kism ka ek, taaki dhaancha pakka ho). **✅ Chhe ke chhe likhe gaye (29 Dec): [content/projects](../../content/projects).** Staging par live, switch on (29 Dec).

| # | Project | Kism | L, min | Kya bante/theek karte ho | Checks kya pakadte hain |
|---|---|---|---|---|---|
| 1 | Tatkal Rush Limiter | Build | E 45 | Booking site par har user ki seema: sliding window aur token bucket, "kitni der baad" ke saath | Ek saath aayi request, seema ka kinara, do user alag |
| 2 | Seat Hold | Build | M 45 | Cinema seat 5 min hold, pay, apne aap chhootna | Do log ek seat, expiry, dobara pay |
| 3 | Payment Webhooks | Build | M 60 | UPI gateway ke webhook ek hi baar ginna, signature, ledger (SQLite) | Doosri baar wahi webhook, ulta kram, restart ke baad |
| 4 | Canteen Wallet, One Rupee Off | Fix | E 45 | 4 bug: paisa float me, double debit, galat refund, khaali jawab | Har bug ka apna check, aur jo sahi tha wo na toote |
| 5 | Who Can See My Marks | Fix | M 60 | College result API: doosre ka result khul jaata hai | Role, apni/doosre ki row, list ka leak, sahi status code |
| 6 | Desk Agent with Tools | AI | M 60 | Nakli model ke saath tool-calling loop: galat arguments, seema, dobara koshish | Tay jawab wala model; atakna, do tool ek saath, had par rukna |

**P4: baaki 24.** **✅ Chaubees ke chaubees likhe gaye (29 Dec), har ek dono bhasha me judge ke sandbox me jaancha hua.** Staging par live, 30 me se 30 (30 Dec).

| Kism | Projects |
|---|---|
| Build (9) | Short Links with Expiry (E) · LRU Cache Service (E) · Parcel Tracking States (E) · Coupon Engine (M) · Job Queue with Retry (M) · File Dedupe Store (M) · Notification Digest (M) · Mini SQL Engine (H) · Scheduled Bank Ledger (H) |
| Fix (7) | Login That Never Logs Out (E) · Search That Skips Results (E) · Stock Below Zero (M) · The Slow Report (M) · Duplicate Orders After a Retry (M) · Memory That Keeps Growing (H) · Webhook Signature Accepts Anything (H) |
| Design (4): schema aur API khud chuno, spec sirf bartav batata hai | Hostel Mess Booking (M) · Comments with Replies (M) · Split the Bill (M) · Exam Seating Service (H) |
| AI (4) | Answers from Notes with Sources (M) · Token Budget Gateway (M) · Eval Runner for Prompts (M) · Agent That Asks First (H) |

Kism aur level: Build 12, Fix 9, Design 4, AI 5 (pilot samet). Easy 7, Medium 17, Hard 6. Pehle se bane W12 (bug) aur F13 (FDE final project) ke chhote sawaal inka raasta hain: project page par "Pehle ye karo" me unke link.

---

## 10. Kram

| Kadam | Kya | Done kab | Ruka kispar |
|---|---|---|---|
| **P0 Mock** (bana, owner ki haan baaki) | mock-v7 me 7 screen: list, page, start dialog, tour, workspace, result, Sahayak panel; ek project (Seat Hold) sach me click hota hua | Light, dark, phone; **owner ki haan** | Owner dekhe |
| **P1 Neev** ✅ 29 Dec | `project@2` schema, rules, gates; score; Python; SQLite; hostile tests Python ke liye bhi; Seat Hold dono bhasha me | gVisor me reference 3/3, galat hal pakde, naya Submit ka naap likha | P0 |
| **P2 Product** ✅ 29 Dec (switch band) | Migration, API, web ke 5 page, switch `projects`, console ka page | e2e: start → run → submit → extend → samay khatam → result; `npm run check`, budget, axe, tasveerein hari | P1 |
| **P3 Pilot** 🟡 staging par live 29 Dec; aazmana baaki | 6 project × 2 bhasha, English + Hinglish; staging par | Owner aur 5 students khud karein; atakne ki jagah theek | P2, deploy |
| **P4 Content** ✅ staging par live 30 Dec: 30 me se 30, 0 fail; board ka switch band | Baaki 24 (parallel lanes, writers ka brief), leaderboard, profile, coins, votes | 30 staging par, 0 fail | Owner ko pilot pasand aaye |
| **P5a Sahayak: neev** ✅ 31 Dec (switch band) | Server ki baat-cheet, badlaav ka intezaar, hadein, kharche ki ginti; nakli model ke saath | Test: chhupa kuch model tak nahi, had par rukta hai | - |
| **P5b Sahayak: screen** ✅ 31 Dec (switch band) | Ask/Hints panel, diff, Accept/Reject wajah ke saath, kitna bacha, nateeje par "With AI" | Browser test, light, dark, phone | P5a |
| **P5c Eval** | 30 case: hal leak nahi, locked file nahi, galat diff ki dar; model ka chunaav | Paas, asli kharcha likha | AI key (kareeb $10–30) |
| **P5d Staging** | `demo` par kholna | Owner ne khud chalaya | P5c, mahine ka budget, owner ki haan |
| **P5e Timed round** | "AI ke saath" timed round (AE5 ka baaki), board ki doosri list, profile par nishaan | Dono list alag | P5d |
| **P6 Bhashaein aur jod** | Java, Go, C++; study plan me project; Classes me assign; Hire me take-home | Har bhasha ka gate hara | P4 |
| **P7 Asli terminal** | Zinda sandbox, sirf DevOps/Git/Docker projects | 20 log ek saath, idle par band, kharcha naapa | Alag machine |

P1 se P4 tak har kadam apna PR, switch band rakhkar `main` me ja sakta hai. **P4 ke ant tak AI aur nayi machine ke bina poora product** milta hai (chhoti bheed ke liye).

**Tests har kadam me:** core ke niyam (score, ghadi) unit; store RLS (doosre learner ka run, chhupe checks); API; web unit + axe; judge gVisor me; e2e light/dark/phone; content validator CI me.

## 11. Khatre

| Khatra | Bachaav |
|---|---|
| Judge par bheed | §5b; roz ki seema; class se pehle alag machine |
| Concurrency ke check kabhi paas kabhi fail | Reference 3/3 ka gate; samay par nahi, nateeje par check ("theek ek ko 201") |
| Chhupe checks public repo me | Repo private (owner); tab tak saboot ka daava nahi |
| AI sab likh de, seekhna zero | Har badlaav par haan/na + wajah, Samjhao, do alag board |
| Do bhasha ke hal alag bartav karein | Checks bahar se, ek hi set; gate (4) |
| Studio todna | Hisse nikaalna, naya bartav nahi; purane tests |
| Hire ka khula PR #225 (445 files) | Alag files, migration number aakhri waqt par |

## 12. Owner ke faisle

Har ek par meri salah likhi hai; koi jawab na ho to salah wali baat chalegi. **Shuru karne ke liye sirf P0 ki haan chahiye.**

| # | Sawaal | Salah |
|---|---|---|
| 1 | Side bar me kahan | "Projects" ko More se nikaal kar upar, Problems ke paas |
| 2 | Roz ki seema | Sab khula, sab free; roz 3 naye run (judge bachane ko). Taala nahi, kyunki launch free hai |
| 3 | Pehli bhashaein | Node aur Python |
| 4 | AI agent kab | P5 me; tab tak likhe hue hints, page par "AI helper: coming soon" |
| 5 | Repo private | Board (P4) se pehle |
| 6 | Judge ki alag machine | Pilot tak nahi; pehli class ya launch se pehle haan |
