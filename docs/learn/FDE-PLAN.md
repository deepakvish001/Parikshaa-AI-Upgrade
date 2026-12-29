# FDE Problems: forward deployed engineer ka poora course (29 Dec 2026)

Owner (29 Dec 2026): "FDE ke liye pura Sheet ya Questions banao jaisa WEB ML DSA ke liye hi", phir "sab complete start karo parallel chala kar ... aur FDE Problem tab add karke". Tracker row 191.

FDE wo engineer hai jo customer ke saath baithkar uske apne data aur systems par product ya AI chalata hai. **14 stage, 63 chapter, 600 sawaal, sab apne.** Learn me chautha page **FDE Problems** (`/fde`), design DSA, ML aur Web Problems wala hi.

## 1. Aadhar

- Interview ke rounds aur kaam, search ke saar se (job ke asli pages is session me nahi khule): bade dhundhle kaam ko todna aur practical coding ([Databricks guide](https://www.tryexponent.com/guides/databricks-forward-deployed-engineer-interview)),
  customer se baat, technical aur behavioural round ([chaar rounds](https://www.educative.io/courses/forward-deployed-engineer/the-four-interview-rounds)), India me API aur integration ka anubhav ([HackerRank ki job](https://www.ycombinator.com/companies/hackerrank/jobs/6yUyOZa-forward-deployed-engineer)).
  Inse sirf vishay liye; kisi course, guide ya problem site ka sawaal nahi khola.
- Kiske liye: 1–5 saal anubhav wale. Fresher pehle Python, SQL aur Web Problems ki neev kare.

## 2. Raasta

| Stage | Naam | Chapter (sawaal, tarah) | Kul |
|---|---|---|---|
| F0 | What an FDE does | The job, day by day (10, Case / choice) · The right first question (10, Case / choice) | 20 |
| F1 | Messy customer data | Files as they come (10, Python) · Cleaning the fields (10, Python) · Dates and time zones (10, Python) · Same record or not (10, Python) · Telling them what is wrong (10, Python) | 50 |
| F2 | SQL on a database you never saw | An unknown schema (9, SQL) · Two systems, one truth (9, SQL) · Doubled and missing (9, SQL) · As it was on that day (9, SQL) · The report they argue about (9, SQL) | 45 |
| F3 | Joining APIs | Requests and answers (10, Python) · Signing in to an API (10, Python) · Pages and cursors (10, Python) · Retries that do no harm (10, Python) · Living with rate limits (10, Python) · A contract that changes (10, Python) | 60 |
| F4 | Moving data every day | Only what changed (9, Python) · Changed, new and gone (9, Python) · Running the past again (9, Python) · Columns that move (9, Python) · Late and out of order (9, Python) | 45 |
| F5 | Integration servers | Receiving a webhook (9, Node server) · A webhook you can trust (9, Node server) · An adapter between two systems (9, Node server) · Long jobs and their status (9, Node server) · A small tool for their team (9, Node server) | 45 |
| F6 | LLM apps that hold | Prompts as code (9, Python) · Answers a program can use (9, Python) · Tokens and money (9, Python) · When the model fails (9, Python) · Reading their documents (9, Python) | 45 |
| F7 | Answers from their documents | Preparing the documents (10, Python) · Searching them (10, Python) · Answers with sources (10, Python) · Who may see it, and is it fresh (10, Python) | 40 |
| F8 | Agents that do real work | Tools and arguments (10, Python) · The loop and its state (10, Python) · Ask before you act (10, Python) · Undo and recover (10, Python) | 40 |
| F9 | Proving that it works | A golden set (10, Python) · Scoring the answers (10, Python) · Guardrails (10, Python) · May it go out (10, Python) | 40 |
| F10 | Inside their walls | Settings and environments (10, Python) · Tenants and roles (10, Node server) · Private data and logs (10, Python) · Release and roll back (10, Python) | 40 |
| F11 | Broken at the customer | Reading their logs (9, Python) · The number is wrong (9, Python) · The integration is broken (9, Node server) · Slow and stuck (9, Python) · Queries gone wrong (9, SQL) | 45 |
| F12 | Cases and customers | Breaking it down (10, Case / choice) · The first version (10, Case / choice) · Sizing it (10, Case / choice) · Hard conversations (10, Case / choice) · Launch and hand over (10, Case / choice) | 50 |
| F13 | The interview, end to end | Coding rounds (10, Python) · Integration rounds (8, Node server) · Decomposition rounds (10, Case / choice) · The final project, in steps (7, Python) | 35 |
| | **Kul** | | **600** |

Python 394 · SQL 54 · Node server 72 · case aur choice 80. Har chapter ke cover points aur level: `docs/content/curriculum/language-tracks.json` (`"family": "fde"`). Likhne ka brief [SESSION-BRIEF-FDE.md](../content/SESSION-BRIEF-FDE.md), namoona [compact-example-fde.txt](../content/compact-example-fde.txt).

## 3. Kaise jaancha jaata hai

| Tarah | Judge |
|---|---|
| Python | Aam code runner. API, queue, ghadi aur **LLM model driver ke andar ek nakli cheez hai jo case ke data se tay jawab deti hai**: judge me internet nahi hai. Record andar aur bahar JSON me |
| SQL | SQLite, SQL page wala hi |
| Node server | Web judge ka server hissa (W6 se W12 wala). Learner ko tabhi dikhte hain jab `webStudio` feature on ho |
| Case, choice | Sahi option. Ek case ke 3–5 sawaal ek hi customer brief (`passage`) par; brief sawaal ke upar dikhta hai |

**Jo nahi hai:** khula likha hua jawab jaanchna, aur AI customer se live baat (roz ka kharcha). F12 aur F13 ke case isliye choice wale judge hone layak sawaal hain, alag case page nahi bana.

## 4. Platform me kya badla

- Naya family `fde` (`packages/core/src/problem-families.ts`), screen `fde` (staff ke on karne tak band), `/problems?family=fde`, progress me `bySubject.fde`. Is page par choice wale sawaal bhi ginte aur kram me aate hain; Aptitude aur Core CS me nahi aate.
- Case ka brief problem page par (`LearnWorkspace.tsx` `.lw-passage`); phone par choice wala sawaal options se pehle khulta hai.
- Content: `fde-` slug wala web problem, `language: "mcq"` wala chapter (`scripts/content-mcq.mjs`), FDE Python par 18 tests ka niyam (har test me kai cases).
- Import stage `F0` se `F13`; *Staging admin* me `fde-page-on` aur `fde-page-off`.

## 4b. "FDE 100" sheet

`/study-plans` par ek list, `docs/content/curriculum/study-plans.json` me (`fde-100`): 100 sawaal, 79 FDE ke aur 21 purane (SQL, pandas, ML, web), 10 hisson me: kaam aur pehli call, ganda data, SQL, API, sync, webhook aur server, LLM, agents aur evals, server par bugs, interview rounds aur project. 30 din me roz 3 se 4, ya 60 din me roz 2. Jin sites ka catalog pehle copy ho chuka hai unhe migration `0128` se milti hai. Import: F stages ke **baad** `PLANS`.

## 5. Staging par live karna (sirf owner ki haan ke baad)

1. PR ka CI hara, `main` me merge, *Deploy API (VM)* aur *Deploy pages (Vercel)* dono hare.
2. *Content import (VM)*, `main` se: `stages` `F0`, `publish` off, `gates` `produce`, `concurrency` `settings`, `reproject` `import`, `visuals` `none`, `staging / parikshaa / demo`. Sab PASS ho to wahi `publish` on.
3. Phir ek-ek run, ek khatam hone par hi agla: `F1 F2 F3` · `F4 F6 F7` · `F8 F9 F12`. Server wale stage web judge ke on rehte hue: `F5` · `F10 F11 F13`.
4. `PLANS` (yehi settings) taaki "FDE 100" sheet bhar jaye. Phir *Staging admin* → `fde-page-on` (dry run, phir asli). Band: `fde-page-off`.
5. Dekhna: light, dark, phone; har stage ki ginti; ek Python, ek SQL, ek server aur ek case submit; DSA Problems, Aptitude aur Core CS me koi `fde-` sawaal na ho.
