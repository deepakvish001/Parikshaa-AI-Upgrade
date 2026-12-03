# Learn: live tak le jaane ke liye kya baaki hai (3 Dec 2026)

Owner ka sawaal (3 Dec 2026): "faislon ki list bana do ... jo ho chuka uska pura live proper sahi se le jana me kya kya pending hai".
Ye file ek read-only jaanch se bani hai: 4 readers ne docs padhe, phir jo baatein aapas me nahi mil rahi thi wo files aur `gh api` se dobara jaanchi.
Line numbers HEAD `dd6cb34b` ke hain. Chhote naam: T = `docs/PREP-TRACKER.md`, LH = `docs/LEARN-HANDOFF.md`, PLAN = `docs/learn/launch/PLAN.md`.
Jo baat docs me abhi bhi khuli dikhti hai par jawab mil chuka hai, wo is file me nahi aati. Uski list "Sources" ke neeche hai.

## 1. Seedha jawab

- **Sirf staging live hai.** `staging.parikshaa.org` par Learn v2 ka launch preview chalta hai, S0–S5 ke 1,792 items ke saath. Course me S6–S12 "Jald aa raha" dikhte hain (LH:450–454, LH:470).
- **Production abhi bana hi nahi.** GitHub deployments me sirf `staging` hai. Production VM aur Supabase ka production project nahi hain. Production web me Learn v2 `vars.VITE_LEARN_V2` se band hai (`deploy-web.yml:86`; PLAN:1221 R2).
- **Learner aaj staging par kya kar sakta hai:** courses, stage-war chapters, English lessons, quiz, DSA problems, editorials aur hands-on.
- **Learner aaj kya nahi kar sakta:** Hinglish me padhna (142q H3–H6), tables sahi dekhna (142s abhi ban raha hai), dry-run player aur pictures. Sign-in karke submit bhi staging par abhi tak jaancha nahi gaya (LH:454).
- **Teen sabse bade rukaav:**
  1. #135 ka merge, aur `main` ka laal CI (#134 ka `e2e-ops` cancel hua).
  2. Owner ki taraf se O23 (look ki haan), O33 (TOTP) aur O28 (purani keys band karna).
  3. Public launch ke liye production ka faisla (O26/O27), legal (O30) aur monitoring (O32). Inme se ek bhi abhi shuru nahi hua.

## 2. Aapke faisle (owner)

Sabse zyada rokne wala sabse upar hai. 1–9 abhi ke kaam ke liye hain. 10–19 public launch se pehle chahiye. 20–24 naye sawaal hain jo abhi kahin likhe nahi.

| # | Faisla/kaam | Vikalp | Claude ki salaah | Isse kya khulega |
|---|---|---|---|---|
| 1 | **PR #135 merge karo** (docs + 142s; abhi draft, CI chal raha) | merge / ruko | 142s commit ho aur CI hara ho, phir merge (merge hamesha aap karte ho: T:339 F5) | Docs aur 142s `main` par jaate hain, aur staging par tables sahi dikhne lagti hain |
| 2 | **O23: mock aur dry-run player ka look** (P01 30 Nov se taiyaar; shots `docs/learn/mock-v3/screens/launch/`) | haan / badlav ki list | Shots dekh kar haan bolo. 142s, 142r aur H3–H5 iske bina bhi chalte hain | H6 ("Padhne ki bhasha" switch), P14/P15, P24–P26 (PLAN:1289; T:437; NEXT-UI:70, :99) |
| 3 | **O33: TOTP chalu karo** apne account aur har Content reviewer account par (Console → Account → Two-step sign-in) | — | Abhi kar do, kuch minute ka kaam hai | Console se publish, review, delete aur export. Iske bina 403 `two_factor_required` aata hai (T:436; PLAN:1300) |
| 4 | **O28: purani Supabase secret keys band hain, ye pakka karo** (Mumbai aur paused Singapore). Nayi Mumbai key 2 Dec ko VM me lag chuki hai (T:431) | dono me revoke / sirf Mumbai | Dono projects me purani key band karo, phir hame batao | Picture bucket `learn-media` (P11) staging par jaa sakega, aur T:435 wali row band ho jayegi (PLAN:1294) |
| 5 | **S0–S5 ka review, phir S6–S12 lanes ka go** | lanes kholo (178 chapters, ~1,945 sawaal) / pehle sudhar | Review 142s aur H3–H5 ke baad karo, kyunki tables aur Hinglish tabhi dikhenge | S6–S12 ka content (T:301; LH:462) |
| 6 | **O24 + O25:** content factory ki mahine ki spend limit, aur reviewers ke naam aur ghante (~900 ghante) | — | Lanes kholne se pehle tay karo | S6–S12 lanes, aur review ka niyam (O18/P30) (PLAN:1290–1291; T:461–462) |
| 7 | **CP courses ka bhasha-war split** (CP in C++ / CP in Java, DSA jaisa). Coordinator ne aisa maan liya tha | DSA jaisa / ek CP course | DSA jaisa | S9–S12 course ka dhaancha. Content aane par hi kaam aayega (T:300; LH:515) |
| 8 | **S5 ke free modules** | aap chuno | P38 ke `free_modules` ke saath tay karo. Tab tak `PLACEMENT_TIER_ENFORCED=false` rahega | `placement_tier` niyam chalu hoga, aur Plus ka cut (O29) tay hoga (T:312; LH:516) |
| 9 | **Dry-run/code alt text me `*`** (S4/S5 ke 6 traces, jaise postfix-tally-sheet) | (a) renderer me escape (b) content me `×` likho | (a), kyunki ek jagah theek karne se aage ke content me bhi theek rahega | Un 6 traces me italics toot-ti nahi (T:305) |
| 10 | **Coordinator ke faisle, sirf pushti:** premium lesson P40 tak publish nahi; contests aur judge queue content permissions par; v1.1 items Hinglish aur dry runs ke saath publish; S3 `reading-cp-statements` ka Hinglish | chup = default / badlo | Default rakho | Abhi kuch nahi rukta, ye sirf pushti hai (T:311, T:313, T:314; LH:441, LH:516) |
| 11 | **10 Dependabot PRs #88–#98** (10–18 Nov se khuli) | merge / band | Pehle Claude rebase kare aur CI dobara chalaye, phir aap merge karo. #88 (web-push major, e2e fail) aur #95 (unpdf major) alag se dekhne hain | npm audit advisories, jaise #94 nodemailer (`gh api`) |
| 12 | **GitGuardian ke 3 false positives** (incidents 42529728, 42529729) | dashboard me false positive mark karo | Mark kar do | GitGuardian check hara (`content/launch/S4/LOG.md:27-28`) |
| 13 | **Copilot quota, aur 26 purane CodeQL alerts** | budget badhao / Advanced Security me AI findings (Autofix) band karo; alerts triage ya dismiss | Autofix band karo, ye sirf cosmetic hai. CodeQL ke liye Claude triage list bana sakta hai, par abhi code-scanning API 403 deta hai | `github-advanced-security` check hara hoga, aur security ki list saaf hogi (T:439; LH:516) |
| 14 | **Hostinger KVM 4 upgrade** (LH:517 me sirf naam hai) | upgrade / nahi | Pehle batao ye kis kaam ke liye tha. Iska faisla O26 (production machine) ke saath karo | Staging abhi KVM 2 (2 vCPU) par hai (T:319, T:440) |
| 15 | **F6 aptitude starter pack:** 10 sawaal ki haan, aur baaki ~50 kaun likhega | team bulk upload / Claude | Team bulk upload se. Options shuffle karo, kyunki 9 me se 5 sahi jawab A hain | `aptitude-starter` `PENDING_PACKS` se live hoga (T:438; `packages/api/src/starter-packs.ts:39`) |
| 16 | **O26: production runner machines aur kharcha; Judge0 ya apna runner** | Judge0 / apna | Apna runner primary (`docs/LEARN-LAUNCH-PLAN.md:172`) | R1: contest aur launch ka load. Judge0 ke liye `PYTHON_SHA256`, VM aur token abhi bhi chahiye (PLAN:1292; T:441) |
| 17 | **O27: production Supabase project, PITR, aur backup ki doosri jagah** (Pro staging par ho chuka: T:432) | — | Beta se pehle | R2 production, R4 backups (PLAN:1293) |
| 18 | **O30: lawyer** (terms, privacy DPDP/minors, refund, takedown) **aur grievance officer** | — | Beta se pehle. Page ke dhaanche Claude bana dega | Learner ke Terms, Privacy aur Refund pages, aur 18+ gate (PLAN:1297; T:453) |
| 19 | **O31 + O32:** SMTP/SES production access, `ANTHROPIC_API_KEY` + AI budget, VAPID; alert contacts, on-call aur Learn v2 ki go date | — | SMTP aur alerts beta se pehle chahiye. AI key tabhi chahiye agar Sahayak launch par on ho | Email, Sahayak ke asli jawab aur evals (T:440, T:451), monitoring, go date (PLAN:1298–1299) |
| 20 | **O29: Razorpay live, KYC, GST aur keemat** | abhi / Plus bechne se pehle | Beta free rakho (O15: launch par premium problems nahi). Ye Plus bechne se pehle karo | Plus ki bikri (PLAN:1296; T:347) |
| 21 | **O34:** `VERCEL_PURGE_TOKEN`, ya picture hatane par 1 din ki deri maan lo | token / deri | Sirf tab chahiye jab pictures chalu hon | Picture takedown (PLAN:1302) |
| 22 | **Public launch me kya jayega:** O13 ki salaah S0–S3 thi (998 incl. 78 pool), par staging S0–S5 dikhata hai | S0–S3 / S0–S5 | Aapka faisla. Dhyan rahe: R8 dono bhasha maangta hai, aur 78 ka checkpoint pool (P44) abhi bana nahi | Launch content ka lakshya (PLAN:1227, PLAN:1259) |
| 23 | **Naye sawaal (kahin likhe nahi):** (a) private beta staging jaisi machine par chalega ya sirf production par? (b) beta poora free hoga? (c) checkpoints aur glossary (O37) beta ke liye chahiye ya sirf public launch ke liye? (d) production par content preview wale raaste se jayega, ya M2a gates ke baad dobara gate hoga? (e) Sahayak launch par on rahega? | — | (b) haan, free. Baaki aapka faisla | Beta ka plan aur kram (neeche D) |
| 24 | **Purane, abhi critical nahi:** mock v4.4 user test (G1, T:464), master plan v3 (T:465), K2-9 contests (LH:974), 18 Nov Q2/Q3 (LH:1100; code me salaah wala vikalp chal raha), F4 LeetCode data, F7 keemat, Google/GitHub OAuth (`docs/learn/CODE-READINESS.md`), mascot aur 1–2 beta colleges (`docs/LEARN-LAUNCH-PLAN.md:499-506`), O1/P43 upload par dono bhasha zaroori (salaah: haan, M5 me) | — | Beta colleges (D13) ko chhod kar baaki sab public launch ke baad | — |

Hire v2 ruka hua hai. Uske liye sirf aapka "shuru karo" aur VM env me `HIRE_GRIEVANCE_NAME`/`HIRE_GRIEVANCE_EMAIL` chahiye (T:444). Iske bina job pages 503 dete hain.

## 3. Jo ban chuka, use poora live karne ke kadam

### A. Abhi ke PR aur staging

| # | Kadam | Kaun | Haal | Kispar ruka |
|---|---|---|---|---|
| A1 | 142s (GFM tables) commit + push (workflow `wf_b5896748-56c`) | Claude | chal raha | — (LH:471) |
| A2 | #135 ka CI hara karo (`check` ka timer fix `39e7be42`), phir draft se ready | Claude | CI chal raha | A1 |
| A3 | #135 merge | owner | ruka | A2 (faisla 1) |
| A4 | `main` ka CI #134 ke liye laal hai: run 47121784689 me `e2e-ops` cancel hua, `e2e` failure. Re-run karo, phir jaancho | Claude | khula | — (`gh api`) |
| A5 | Merge ke baad staging par ek table wala lesson (jaise `ladder-800`) aur 142p ka dry run browser me dekho. Ab tak sirf API jaancha gaya hai | Claude | baaki | A3 |
| A6 | Staging par sign-in karke judge submit jaancho. Pichhli baar sign-in mana tha | dono | kabhi nahi hua | test sign-in (LH:454) |
| A7 | Forged `X-Forwarded-For` ki staging jaanch. Staging live hai, isliye ye ab owner par nahi ruki | Claude | baaki | — (T:447) |
| A8 | Dependabot #88–#98 ko rebase karke CI dobara chalao | Claude, phir owner | 18 Nov ki CI purani hai | faisla 11 |

### B. 🟡 rows ko ✅ tak

| # | Row | Kya kami hai | Kaun | Kispar ruka |
|---|---|---|---|---|
| B1 | 142j, 142m, 142o (T:627, :630, :632) | Kaam ho chuka hai, row purani hai. #100 merge hua; 5 `learn-launch-*` images #100 me aa gayi (T:1158); move, VACUUM aur `pg_column_size` LH:470 me hain. Sirf ✅ karna hai | Claude (docs) | — |
| B2 | 142p (T:633) | Browser me ek lesson dekhna (A5), aur `*` wala faisla | Claude + owner | faisla 9 |
| B3 | 142a (T:618) | P00b: nightly report artifact pakka karna (e2e jobs 13–17 aur ~8 min par hare hain). P01: O23 | Claude + owner | faisla 2 |
| B4 | 142b (T:619) | P02a: default sandbox par ek C/C++ item ka asli Docker run | Claude | — |
| B5 | 142q (T:634) | H1 aur H2 ho gaye, 0079 staging par lag chuka. H3–H6 naya kaam hai (section 4) | Claude | H6: O23 |
| B6 | Launch content (T:229) | S6–S12, aur dry-run pictures | owner, phir Claude | faisla 5, faisla 4 (O28) |
| B7 | Sahayak evals (T:147) | `ANTHROPIC_API_KEY` aur paid run | owner | faisla 19 |
| B8 | Judge/runner autoscale, production, G1–G4 (T:215, T:252–258) | Machine ka faisla, phir build | owner, phir Claude | faisla 16, faisla 17 |
| B9 | Aptitude pack (T:226); editorials aur hints (T:228, T:231) | F6 ki haan; naye problems | owner | faisla 15 |
| B10 | 142 umbrella (T:617) | 142c–142i (section 4) | Claude | — |

### C. Content

| # | Kadam | Kaun | Haal | Kispar ruka |
|---|---|---|---|---|
| C1 | S4 chapter 20 aur lane C4 | — | **ho gaya**: S4 29/29 chapters, #122 → #127 se `main` me (LH:404) | — |
| C2 | 6 S4/S5 traces ka `*` | Claude/content | baaki | faisla 9 |
| C3 | Launch se pehle runner jaanch: 14 constructive problems ke custom checkers live par, aur `unordered_map` anti-hash tests (gcc 13.3 par naape gaye) | Claude | baaki | — (`content/launch/S4/LOG.md:656-670`) |
| C4 | S0–S5 learners ko Hinglish me dikhana (R8 dono bhasha maangta hai) | Claude | H1/H2 ho gaye, H3–H5 baaki | section 4 |
| C5 | 78 sawaal ka checkpoint pool (P44) | Claude + content | shuru nahi | faisla 22, faisla 23(c) |
| C6 | S6–S12 lanes (178 chapters) | owner, phir lanes | band (owner, 1 Dec) | faisla 5, faisla 6 |

### D. Production aur launch (pehle beta, phir public)

| # | Kadam | Kaun | Haal | Kispar ruka |
|---|---|---|---|---|
| D1 | Beta kahan chalega, aur go date | owner | likha nahi | faisla 23, faisla 19 |
| D2 | Production host aur Supabase prod project (PITR ke saath) | owner | shuru nahi (Terraform kisi account par apply nahi hua: `docs/DEPLOY-AWS.md:10`) | faisla 16, faisla 17 |
| D3 | Production ki wiring: deploy, runbook, `VITE_LEARN_V2` production variable, aur Content import me `production` target (abhi sirf `[staging]`: `content-import.yml:60`) | Claude | shuru nahi | D2 |
| D4 | Monitoring: Sentry/uptime (code me Sentry nahi hai), judge p95 alarm | owner account, Claude code | shuru nahi | faisla 19 (PLAN R5) |
| D5 | Legal pages, aur 18+/parental consent gate | owner text, Claude pages | shuru nahi | faisla 18 (PLAN R7) |
| D6 | Backups: `learn-tests` bucket (2.37 GB) ki copy aur restore drill | owner jagah, Claude job | shuru nahi | faisla 17 (PLAN R4) |
| D7 | Security: `claude-security` scan, lock-matrix tests (P08/P08c), CodeQL triage, Turnstile; pen-test vendor | Claude + owner | adhoora | faisla 13, O28 ka vendor wala hissa |
| D8 | Judge queue ko API process se bahar nikalna, aur load test (abhi 2,000 ke contest par p95 ~22 s: T:456) | Claude | shuru nahi | faisla 16 (PLAN R1) |
| D9 | Launch strength ke gates P04/P35g/P36, aur published content ka dobara gate | Claude | shuru nahi | faisla 23(d) |
| D10 | Admin panel M4 (P17, P26–P33), P39 "galti batao", P41 takedown | Claude | shuru nahi | public launch se pehle |
| D11 | Payments live | owner, phir Claude | checkout ban chuka hai, live keys nahi | faisla 20 |
| D12 | Aakhri sweep P42, phir launch ke niyam P43 (M5) | Claude | shuru nahi | D1–D11 |
| D13 | 1–2 beta colleges, feedback channel, support aur on-call | owner | shuru nahi | faisla 19, faisla 24 |

## 4. Aage ka naya kaam (sirf naam)

Ye ban chuke kaam se alag hai. Kram:

- 142s tables (chal raha)
- 142r dry run me loop ki state
- 142q: H3 dono bhasha me publish + live rows ka Hinglish re-project, phir H4 `textLang` API, H5 Hinglish default, phir H6 switch (O23 ke baad)
- 142c Phase B: seams, scale, tests (P08–P37, P35g, P36)
- 142d Phase C: dono bhasha aur dry run publish (P10–P22, M2a)
- 142e pictures (P11–P23, M2b; O28 ke baad)
- 142f Learn me sab dikhe (P24–P35u, M3)
- 142g console admin (P17–P33, M4)
- 142h curriculum ke launch items (P38–P46)
- 142i aakhri sweep aur launch ke niyam (P42, P43, M5)

## 5. Sources

- `docs/PREP-TRACKER.md`: "Ruka hua kaam" (:424–465), "Faisle" (:296–), rows 142–142s (:617–636), "Build log" (:1135–)
- `docs/LEARN-HANDOFF.md`: §5 3 Dec ke bullets (:450–471) aur :505–517
- `docs/learn/launch/PLAN.md`: §8 R1–R14 (:1220–1233), §9 O1–O39 (:1239–1304)
- `docs/learn/launch/NEXT-UI.md`
- `content/launch/S4/LOG.md`
- `docs/LEARN-LAUNCH-PLAN.md`
- `docs/learn/CODE-READINESS.md`
- `.github/workflows/` (deploy-web, deploy-api, content-import, ci)
- `gh api` (3 Dec ~15:00 UTC): PR #135 draft hai, head `dd6cb34b`, CI chal raha hai. `main` CI run 47121784689 cancelled. Content import run 47125191719 success. Dependabot PRs #88–#98 khule hain.

**Docs me abhi bhi khule dikhte hain, par jawab mil chuka hai:**
- T:434: #109 merge ho gaya (1 Dec).
- T:445: Actions billing theek ho gayi (T:339).
- T:446: #66 merge ho gaya.
- T:437 me O38: P00b bana, CI chal raha hai.
- T:440: G0 staging 10 Nov se live hai. Sirf env baaki hai.
- T:443: AWS ki jagah Hostinger VM (T:319).
- T:447: ab Claude kar sakta hai.
- LH:347: S4 ch 20 ho gaya (LH:404).
- T:462: "10 samples pehle" wala niyam 29 Nov ko hata (T:324).
- LH:506–508: 13 P03 items aur 2 S3 wrong solutions. S0–S5 import me 0 fail aaye (LH:470), to ye theek ho chuke lagte hain.
- LH:325: lesson reader v2 ab 142p/142s/142q me ban raha hai.
- T:627, :630, :632: rows ✅ karni hain (B1).
