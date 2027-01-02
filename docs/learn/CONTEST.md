# Proctored coding contest: poora design (8 Dec 2026)

Owner ki maang (8 Dec 2026, shabd waise hi): "mujhe coding contest conduct karwane ke liye pura env setup chahiye build
karo jisme cheating na ho sake, pura jaisa abhi open hota hai DSA questions vaisa hi open ho but complete proctored aur
pura setup admin se, aur puri ek-ek detail admin ko accessible aur downloadable honi chahiye; tum pura UI design aur
features banao." Saath ke faisle: integrity score ("CIBIL") **poora public** (score, badge, har pakki galti ka record),
isliye har flag public hone se pehle insaan ka review + appeal; kram: pehle Learn wave 3, phir Hire v2.

Ye file sirf design aur build plan hai: abhi koi code nahi. Isi se lanes C0a–C7 (§8) banengi. Line numbers HEAD `c6c5aad1`
(`claude/learn-v2`) ke hain. Read-only naksha teen map files se bana (proctoring, admin, wave 3), phir asli code padh kar.
Chhote naam: T = `docs/PREP-TRACKER.md`, LH = `docs/LEARN-HANDOFF.md`, F1 = `docs/F1-GO-LIVE-PLAN.md`,
SF = `docs/learn/launch/STAGING-FINISH.md`, HV = `docs/HIRE-V2.md`, LV = `docs/LEARN-V2.md`,
DS = `docs/learn/DESIGN-SYSTEM.md`, mock = `docs/learn/mock-v3/app/src`. Code ke naam (`file.ts`, `functionName`,
column, route) bilkul waise hi likhe hain jaise code me hain ya banenge.

## 0. Owner ke liye (seedhi baat)

- **Kya milega:** admin console se poora contest (samay, Learn bank ke ya naye problems, ICPC/IOI, proctoring, kaun
  aaye). Learner: register → system check → 30 min pehle lobby (sahmati, selfie + ID) → start par Learn DSA workspace
  jaisa page (statement, code, Run, Submit), full screen me, poori nigrani me.
- **Teen level, har toggle badlo:** Standard (camera nahi; full screen, tab/paste/devtools record, ek device) · Strict
  (+ camera, ID, chehra jaanch, poori screen share + photos, bahar se paste band, awaaz) · Maximum (+ phone camera desk par).
- **Rukta (jo browser sach bataye):** bahar ka paste, right-click, print, devtools keys, galti se doosre tab/device par
  saath khulna, start se pehle problems, hidden tests. **Pakda jaata (faisla insaan ka):** tab/app badalna (us pal ki
  screen photo), full screen chhodna, chehra na/do chehre/mudna, nakli camera, doosri screen, token copy karke doosre
  device par chalana, net/IP badalna, code ki nakal, achanak bahut saara code ek saath aana.
- **Bachta (imaandari):** "cheating impossible" browser me mumkin nahi: camera ke bahar insaan, chhupa phone, screen
  capture se chhupe AI tools, AI browser extensions, **badla hua browser jo nakli "sab theek" sanket bheje**, remote
  desktop, VM, alag insaan ke alag accounts. Live video + Safe Exam Browser ise kaafi kam karte.
- **Download:** scoreboard CSV/XLSX, har candidate ki PDF (photos, timeline, IP, har submission ka code + verdict), ZIP.
- **Integrity:** gambhir sanket = case; reviewer faisla, doosra pakka kare, learner ko email, 7 din me appeal; tabhi public.
- **Aapse (§10):** under-18 (tab tak 18+), Parikshaa org me 3 reviewer (2FA ke saath), asli IP dikhana, public record
  kitne saal, LiveKit, Safe Exam Browser, kharcha. Pehla contest sirf seedhe link se, jab tak Learn me "contests" na judein.

## 1. Neev: kis par banega, aur kyun

### 1.1 Faisle (coordinator; is design ki buniyaad)

| Sawaal | Faisla | Kyun (code ka saboot) |
|---|---|---|
| Contest kis engine par | **Exam engine par, "contest mode" me** (`ExamPolicy.mode = "contest"`), metadata alag table `exam_contests` me (exam se 1:1) | Proctor tables (`proctor_media`, `proctor_events`, `code_timeline`) ka FK `attempts (org_id, id)` par, aur sab attempt ki data key se sealed (`0011_proctoring.sql`, `0009_privacy.sql`). Practice contests (`contests`, 0013) par proctoring lagana matlab poora redesign. Ledger, playback, similarity, exports, invigilation sab exam par pehle se |
| Learn learner andar kaise | **Bridge:** register → server learner ke liye ek invitation banata → `InvitationService.redeem` se attempt token. Ek learner, ek contest, ek registration, ek attempt (`UNIQUE (org_id, contest_id, learner_id)`) | Proctoring routes attempt token (`/attempts/me/*`) maangte; learner ke paas `pl_` session hai (`practice.ts` `learner()`). Redeem pehle se consent, camera aur lab IP jaanchta |
| Problems kahan se | Learn/practice bank (`practice_problems`, sirf **unpublished** private pool jo kisi practice contest me bhi nahi; warna contest `rated = false`) ya console me naye; server unhe exam me **copy** karta, `storedTests` ke saath, **naye random question id** (`q_<random>`, slug nahi) | `CodeQuestion.storedTests` server-only (`domain.ts:242`); hidden tests kabhi bahar nahi; problems `starts_at` tak kisi ko nahi; published problem par practice ka submit bina penalty ka oracle hai (`practice.ts:755`) |
| Workspace | Learn DSA workspace jaisa look (`LearnWorkspace.tsx`, mock `ContestLiveScreen`), par **naye files** `packages/web/src/contest/*` me | Wave 3 lane 3C `packages/web/src/learn/*` ki maalik (SF §4) |
| Proctoring | Presets Standard / Strict / Maximum, har toggle editable; `ProctoringPolicy` me naye optional fields (§4.2) | Hiring exams ko bhi wahi level milte (HV F20: "hiring preset = F1 ka level") |
| Sanket aur faisla | Sanket sirf observation; insaan faisla karta. Apne aap sirf wahi jo admin ne chalu kiya (jaise N full screen exit par submit), aur woh hamesha log | `proctoring.ts` ka header; HV §6 "Never auto-reject" |
| Integrity | Har gambhir sanket → `integrity_cases` row (learner + contest), saboot ke links; decide + countersign + appeal; public sirf iske baad | Owner 8 Dec (T Faisle L300) |
| Admin kaun | Contest us org ka jiska practice site hai (public Learn = Parikshaa ki apni org; college/company baad me). Schedule = `content:publish` + 2FA (insaan), invigilator dekhta, reviewer void/faisla, export = naye `contest:export` (board/registrations) aur `contest:export_evidence` (photos, events, IP, PDF, ZIP; sirf owner/reviewer), dono insaan + 2FA + audit | `staff-auth.ts` `NEEDS_TWO_FACTOR`, `PERSON_ONLY` |
| Downloads | Har view ka download; bada ZIP async job, at-rest encrypted, 15 min ka signed link (har GET par user + 2FA + job dobara jaanche, max 3 download) | `fflate` API me pehle se (`xlsx.ts`, `content-bundle.ts`) |
| Exam ka baaki raasta | Contest exam console ki Exams list me nahi; har exam-side mutator (window, invite/import/links/resend/revoke, lab, grade, release, reopen, delete) aur purane candidate code routes contest exam par 409 | Bina iske invigilator `links.csv` se invite code nikaal sakta, `grade()` storedTests ko rubric model par bhejta (`service.ts:1589`) |

### 1.2 Jo pehle se hai aur kya badlega

| Cheez | Aaj kahan | Contest ke liye badlav |
|---|---|---|
| Proctoring events + photos | `api/src/proctoring.ts` `EVENT_NEEDS` (L40), `ProctorStore` (`store/src/proctor-store.ts`), 10 kinds | 37 naye kinds, `detail jsonb`, `source`, `proctor_event_counts`, media kinds `screen`/`phone`/`room` (0093); `at` server ka hi |
| Webcam, screen, awaaz (web) | `web/src/camera.ts`, `screen.ts` (`shareScreen`, `extendedDisplay`), `voice.ts`, `proctoring.ts` `useProctoring` | Naye detectors `web/src/proctor/*`; `screen.ts` stream dikhata (screen photo ke liye) |
| Full screen | Kabhi maanga nahi jaata; `CodeAnswer.tsx` L309 sirf layout | Asli `requestFullscreen` + overlay + ginti |
| Paste | Sirf record (`CodeAnswer.tsx` L232 `onPasteCapture`) | Bahar ka paste band (toggle) |
| Device lock | Ek hi link kai device par (`invitation-service.ts` L355) | `contest_devices` + `requireAttempt` me hook (galti se do jagah rokta; token + device id copy karna sirf pakadta, §5.9) |
| Code judge | `ExamService.runCode` L876, `submitCode` L935, `#run` L1076: seedha runner, sirf `question.tests`, counters RAM me (`MAX_RUNS_PER_QUESTION` 100, `MAX_SUBMITS_PER_QUESTION` 30). `JudgeQueue` lanes FIFO (`judge-queue.ts:202`), runner har test chalata, ruke bina (`execute.ts:781`) | `TestSets.testsOf` se `storedTests`, `JudgeQueue` ka `contest` lane **attempt-wise round robin**, runner me early stop + wall budget, `limitsFor` (wave-3 seam), DB counters sirf contest mode |
| Live | `InvigilationService.live` (`invigilation.ts` L90), console `Live.tsx` (5 s) | Contest wall: photos + sanket + scoreboard, warning, pause |
| Similarity | `core/src/similarity.ts` `similarPairs` (O(n²), `REPORT_AT` 0.7), `ResultsService.similarity` | Contest-wide, inverted index, common template filter, faisla |
| Exports | `results.csv/xlsx` (`results-routes.ts` L249), `report.pdf` (`candidate-report.ts`) | Contest board, PDF me photos (`pdf.ts` me `image()`), ZIP job |
| Scoreboard | Practice ka ICPC `scoreboard()` (`practice.ts` L278, `PENALTY_MINUTES` 20, 5 s cache) | Naya `contest-board.ts`: ICPC + IOI + freeze (practice.ts 3B ka, chhuna nahi) |
| Lab IP | `LabService.set/check` (`lab.ts`; `set` ko `exam:write` chahiye, jo content roles ke paas nahi) | Wizard ka field, naya `LabService.setSystem` (C1b) |
| IP + browser | `ProxyService.recordOrigin` (`proxy.ts` L76, IP ka HMAC + UA ka hash; `device` = sirf UA hash) | Har beat par compare → `network_changed`, `device_cloned`; contest me asli IP + UA attempt ki key se sealed (admin ko dikhe, §6.1) |
| DPDP | `privacy.ts` `COLLECTED`, `NOTICE_HI`, `noticeOf` | Policy se bani naye lines (§7.3), naya hash |

## 2. User flows

### 2.1 Learner

1. **Dhoondhna:** `/practice/<site>/contest` (list; wave 3 ke baad Learn ka "Contests" screen yahi dikhayega, §8.4).
   Card: naam, din/samay IST, lambai, problems ki ginti, level ka badge ("Strict: camera + screen"), registered ginti,
   "Kaun de sakta".
2. **Register** (`/practice/<site>/contest/<slug>`): sign-in + email verified (`identity.assertMayContribute` jaisa
   niyam). Signed out ho to contest app ka apna sign-in card (Learn ke hi endpoints; session `practice/client.ts`
   `saveToken` wali jagah). Google ka callback hamesha `/practice/<site>#session=…` par laut-ta
   (`practice-identity-routes.ts:162`), isliye jaane se pehle contest app `sessionStorage`
   `parikshaa.contest.<site>.return` me apna path rakhta, aur `PracticeRoot.tsx` (C3) `#session=` + ye key dekh kar
   token save karke `history.replaceState` se wapas brief par laata, `LearnApp` mount hone se pehle (Learn ka `safeNext`
   slug wale `contest/<slug>` ko nahi maanta, aur `learn/data.tsx` 3C ki). Eligibility jaanch. Form: dikhne wala naam
   (2–40; sirf akshar, ank, space, `.`, `-`, `_`; control/bidi characters aur `/ \` nahi; contest me unique;
   scoreboard par yahi), "Main 18 saal ya usse bada hoon" (§7.6), niyam padhe (checkbox; rules ka sha256
   `rules_version` me). Phir "Registered ✓", "System check karo", calendar `.ics`. Lobby khulne se pehle tak withdraw.
3. **System check** (`/contest/<slug>/check`, kabhi bhi; lobby se pehle zaroori): browser + desktop (≥ 1024 px),
   full screen API, camera + preview (Strict+), mic (awaaz on ho to), poori screen share ka test (aur band), doosri
   screen, WebGL + chehra model load + "chehra dikh raha" test, network (latency + 300 KB upload). Nateeja registration
   me (`checked_at`, `check_result`); admin ko dikhta.
4. **Lobby** (start se `lobby_minutes`, default 30, pehle): `POST .../enter` → (a) DPDP sahmati (contest ki notice:
   policy se bani lines, EN + हिंदी; consent me notice ka hash) → (b) camera/mic/screen chalu → attempt banta (`redeem`,
   clock ka end = contest end) → (c) selfie + photo ID (college ID ya masked Aadhaar; chehra jaanch: theek ek chehra) →
   (d) Maximum: phone QR se jodo, laptop par "Phone joda: <browser>, ye aapka?" haan, kamra dikhao (4 photo) → (e)
   niyam + "Full screen me jao" (user gesture) → waiting room countdown. Problems abhi bhi nahi (`starts_at`), sirf
   letters.
5. **Live:** start par workspace khulta. Problems list, statement (English ya Hinglish, Learn jaisa switch), code; Run
   (samples ya apna input), Submit (verdict: "Test 23 par galat"; ek waqt me ek submit judge me), apne submissions,
   scoreboard tab, announcements + warnings, **"Sawaal poochho"** (clarification, staff ka jawab). Sahayak aur
   editorial band.
6. **Submit / khatam:** har problem alag submit; "Contest khatam karo" (pakka?) → `POST /attempts/me/submit`. Samay
   khatam par server khud band karta (`closeIfExpired`). N full screen exits (agar admin ne chalu kiya) par apne aap
   submit; invigilator wajah ke saath `reopen` kar sakta (§5.2 #81).
7. **Nateeja** (`/contest/<slug>/result`): `results` setting ke hisaab se (live / end ke baad / review ke baad). Rank,
   score, har problem, "Review chal raha hai" jab tak admin publish na kare. Integrity: koi pakka (countersigned) case
   ho to email aata (`Mailer`) aur yahan card + "Appeal karo" (deadline email pahunchne ke din se gini jaati).
8. **Appeal** (`/contest/<slug>/integrity/<caseId>`): kya mila, kab, reviewer ki wajah, apni us samay ki photos;
   appeal ka text (≤ 4,000) → faisla aane par email. Deadline nikal gayi to bhi "der se appeal" wajah ke saath.

### 2.2 Admin (console → Contests)

1. **New contest wizard** (4 kadam, `content:edit`, 16 Dec owner: "simple"): Basics (andar mudha "Who can enter",
   default anyone signed in) → Problems → Rules & proctoring (level/Custom upar; scoring defaults ke saath mudha) →
   Review & schedule. Start PIN wale contest ko schedule se pehle room ka network chahiye (checklist `room_network`).
2. **Problems:** private pool (unpublished `practice_problems`, kisi practice contest me nahi) se chuno ya Practice ke
   problem editor me naya banao; letter A–Z, points, IOI groups; har problem ka "Check": reference/solution sab tests
   par judge me (`checkProblem`). Published problem ya practice contest wala problem **refuse** (409
   `problem_public`), jab tak contest "Unrated" (`rated = false`, board par "Unrated" badge, public record me nahi) na
   ho: wahan Learn par bina penalty submit karke AC copy kiya ja sakta. Copy me problem ka Hinglish overlay bhi
   (statement, formats, constraints, sample explanation; tests kabhi nahi) aur naya random question id.
3. **Rules & scoring:** ICPC (penalty minutes, default 20) ya IOI (points, groups, galat par minus points, default 0);
   freeze (aakhri N min); nateeja kab (live / after_end / after_review); tie-break; feedback (pehla fail test / har
   verdict / sirf samples); max submit per problem (50); bhashaen.
4. **Proctoring:** preset card chuno, har toggle badlo; lab networks + "sab saath shuru" (`LabService.setSystem`,
   "aapka apna address" wali jaanch ke saath); "apne aap hone wale kaam" alag box me saaf (jaise "5 exits par
   submit"); candidate ko dikhne wali notice lines ka preview (wahi `contestNoticeOf` jo consent me jaata).
5. **Eligibility:** open / email domains (`@college.edu.in`) / email list (CSV) / class; registration kab khule/band;
   capacity; 18+; identity review kitne top rank tak zaroori (`identity_review_top`, default 100).
6. **Publish** (`content:publish` + 2FA): checklist (problems checked, start ≥ 30 min aage, judge ka andaaza, org ki
   privacy settings hain warna 409 `privacy_notice_missing`, integrity rules chalu hon to org me ≥ 3 log jinke paas
   `integrity:decide` + 2FA warna 409 `reviewers_missing`) → `scheduled`, exam window bani, audit `contest.scheduled`.
7. **Start se pehle:** registrations (system check ka haal), announcement; lobby khulne ke baad problems lock. Start
   aage khiskana (judge dikkat, statement me galti): "Postpone" (`content:publish`, minute + wajah) jab tak `live` na
   ho: `starts_at`/`ends_at`/window aage, lobby wale attempts ka samay juda (§5.7).
8. **Live:** wall + scoreboard + submissions feed + judge; pause/extend/end; warning; announce; clarifications ka jawab.
9. **End:** samay par khud; "Abhi khatam karo" (`content:publish`, wajah). State `ended` tab, jab aakhri attempt ka
   deadline (extension samet) nikal jaaye.
10. **Review:** similarity (har problem ki jodiyan, side-by-side, faisla), integrity cases, identities (top N + jinke
    high case), appeals.
11. **Results:** "Results publish karo" (`content:publish`): pending jodiyan ho to 409 `pairs_pending`, top
    `identity_review_top` ya high case wale ki identity bina review ho to 409 `identities_pending`; phir freeze hat-ta,
    learners ko final.
12. **Exports:** Downloads center (§3.3 A9): board/registrations `contest:export`; photos, events, IP, PDF, ZIP
    `contest:export_evidence`.

Contest ka exam console ki **Exams list me nahi** aata (`listExams` default `mode = "exam"`), aur exam-side ke saare
mutators contest exam par 409 `managed_by_contest` (§5.4): contest sirf Contests section se chalta.

### 2.3 Invigilator (role `invigilator`: `attempt:read`, `attempt:extend`, naya `contest:read`)

Live wall dekhta ("dhyan chahiye" upar), tile par click → candidate drawer (badi photos, live timeline, submissions ke
verdict; code nahi: woh `attempt:review`). Kar sakta: warning bhejna (preset ya apna text), ek candidate ya poore
contest ko pause/resume, time badhana (wajah; `ends_at` ke paar sirf `content:publish` + 2FA), auto-submit hua attempt
`reopen` (wajah), clarifications ka jawab, sabko announcement, "observation" case kholna (manual, `warn`). Void aur
faisla nahi.

### 2.4 Reviewer (role `reviewer` + owner: `attempt:review`, `attempt:void`, naya `integrity:decide`)

Integrity queue → case: saboot (events, ±2 min ki webcam/screen/phone photos, similarity jodi side-by-side, playback,
IP/device) → "Clear" ya "Confirm" + wajah (≥ 20 akshar). Confirm par **doosra** reviewer countersign karta: "Sahmat"
(tabhi learner ko email aur appeal window `appeal_days`, default 7, email pahunchne se) ya "Asahmat" (case wajah ke
saath wapas `open`, dono naam history me). Appeal ko teesra insaan (na decider, na countersigner) dekhta: `upheld` ya
`overturned`. Similarity jodi ka "Clear"/"Void" bhi `integrity:decide`. Identity tab: account ka naam ID photo ke
saath; top N + high case walon ki identity review zaroori. Gambhir case par alag se attempt void (`attempt:void`).
Har faisle ke liye teen alag log chahiye: Parikshaa org me pehle contest se pehle ≥ 3 (owner/reviewer + 2FA).

### 2.5 Ek contest ki timeline (`exam_contests.state`)

| Kab | State | Kya hota |
|---|---|---|
| Banate waqt | `draft` | Wizard; exam (mode contest) bana, abhi koi window nahi |
| Publish | `scheduled` | Exam window: `opensAt = starts_at − lobby_minutes`, `closesAt = ends_at`, `hardClose = true`; registration khula |
| T − lobby | `scheduled` | Sweeper lobby kholta: `enter` chalu; problems lock; "Postpone" abhi bhi ho sakta |
| T | `live` | `starts_at` aa gaya: problems dikhte, Run/Submit chalu |
| T + lambai (+ pause/extend), aakhri attempt ke deadline par | `ended` | Sab attempts band (`closeIfExpired`), unfreeze/similarity/integrity rules **tabhi** (pehle nahi: koi extended candidate abhi likh raha ho sakta) |
| Turant | `reviewing` | Cases aur jodiyon par faisla |
| Admin | `published` | Final board; appeal windows chalu (countersigned cases par) |
| Kabhi bhi (start se pehle) | `cancelled` | Registrants ko notice |

## 3. Screens

Sab DS ke tokens se (`--page`, `--panel`, `--panel-2`, `--sunk`, `--raised`, `--overlay`, `--card-line`, `--sheen`,
`--line`, `--ink`…`--ink-4`, `--pen`, `--red`, `--tick`, `--coin`, `--marker`, `-soft`/`-text`/`-line` saathi),
koi hex nahi (`.stylelintrc.json`). Default kaala theme. Contest ka UI (chrome) **sirf English** (owner faisla 5, 3 Dec;
DS §9); statement content English + Hinglish, Learn jaisa `TextLang` switch (LH:477); notice EN + हिंदी. Har mukhya screen ki 5 haalatein (DS §9: pehli baar, khaali, loading skeleton, error "aapka kuch
nahi gaya", offline patti). Jaanch 1440, 390, 320 px, dono theme, axe 0 serious/critical. Mock screenshots:
`docs/learn/mock-v3/screens/desktop/{contests,contest-brief,contest-live,contest-result,adm-contests}-1440-dark.jpg`.

### 3.1 Learner (web, `packages/web/src/contest/*`, route `/practice/<site>/contest/...`)

| # | Screen | File | Layout (1440) | 390 / 320 |
|---|---|---|---|---|
| L1 | List | `ContestList.tsx` | mock `ContestsBody`: page head, Seg tabs Upcoming / Live / Past, `.ct-row` card (date chip, naam, samay, lambai·problems, registered, level badge, Register/Rules) | card stack, date chip upar, buttons poori chaudai (40 px) |
| L2 | Brief + register | `ContestBrief.tsx` | mock `ContestBriefBody`: hero (eyebrow, title 43, samay, problems, registered; countdown boxes), 2 col: "Rules" (numbered, settings se bane) aur "Register" card (signed out: `SignInCard`, §2.1 step 2; eligibility sirf "Aap de sakte ✓ / nahi", list kabhi nahi); neeche "Kya dekha jaayega" (policy se icon rows: camera, screen, phone, full screen, paste band…) + "Poori notice" link | ek column: hero, Register, Rules, Kya dekha jaayega |
| L3 | System check | `SystemCheck.tsx` | mock "Before you start" `sys-row` list: icon, naam, haal (tick / laal cross / spinner), "Theek kaise karein"; daayein camera preview + screen preview ("Ye dikh raha hai") | phone par: "Contest computer par hota hai" card; list sirf padhne ke liye |
| L4 | Lobby | `Lobby.tsx` | FocusBar (title, center me "Shuru hone me 12:40"); baayein step rail (1 Sahmati, 2 Devices, 3 Pehchaan, 4 Phone [Maximum], 5 Niyam); daayein step ka panel | desktop-only block (contest computer par) |
| L5 | Sahmati | `Lobby.tsx` `ConsentStep` | notice card: kya, kitne din, kaun dekhega, adhikaar, public record wali line; "हिंदी में पढ़ें"; checkbox + "Main sahmat hoon" | — |
| L6 | Pehchaan | `Lobby.tsx` `IdentityStep` (andar `components/IdentityCapture.tsx`) | preview 4:3, "Selfie lo", "ID ki photo lo" (contest ka apna hint: "College ID, ya Aadhaar jiske pehle 8 ank dhake hon"), chehra jaanch ka nateeja | — |
| L7 | Phone jodo | `Lobby.tsx` `EyeStep` | QR (server ke modules se SVG; jab tak jude nahi, QR par blur jab tak "Dikhao" na dabaye), code, "Intezaar…" → "Phone joda: Chrome on Android, ye aapka?" Haan / Nahi (nahi = link radd, naya code) → "Jud gaya ✓ (aakhri photo 4 s pehle)", "Phone badlo" (revoke + naya), kamra scan ka haal | — |
| L8 | Waiting room | `Lobby.tsx` `RulesStep` | niyam, bada "Full screen me jao" button, countdown; T par apne aap L9 | — |
| L9 | Live workspace | `ContestWorkspace.tsx` | mock `ContestLiveScreen`: `FocusBar` (back = "Contest chhodna?" dialog; title; sub "Rank 640 / 3,980 · 300 pts" ya "Board frozen"; center timer, `warn` < 15 min, `--red` < 5 min; right: PaneToggles, proctoring pill [camera · screen · phone · net dots], "Finish"). `Panes`: Problems 0.16 (min 210; letter, haal ac/wa/pending, points, galat ginti; "Abhi top" 3 + apni row), Statement 0.32 (min 280; samples, chuni bhasha ka time limit), Code 0.52 (min 360; lazy `CodeEditor`, bhasha select, file tab "B.cpp", statusbar me aakhri verdict "Test 23 par galat · −5" ya penalty; Run, Submit). Statement par `TextLang` switch (EN / Hinglish). Code ke neeche drawer tabs: Testcase / Result / Submissions / Board / Messages (announcements, warnings, apne clarifications + "Sawaal poochho": letter + ≤ 500 akshar). Submit ke baad jab tak verdict na aaye Submit button "Judging…" (ek waqt me ek). Sahayak tab dikhta par taala ("Contest me band") | < 1024 px: "Ye contest computer par hi" (live block) |
| L10 | Scoreboard | `ContestBoard.tsx` | table: rank, naam, solved/score, penalty, har problem cell (ICPC "+2 0:31", "−3", frozen "?"; IOI points), apni row pinned, freeze banner, pages of 100 | rank, naam, score; row khul kar problems |
| L11 | Nateeja | `ContestResult.tsx` | mock `ContestResultBody`: hero (rank, score, "Provisional" stamp jab tak publish na ho), har problem ki table (points, kab, galat), editorial links (problems publish hone par), integrity card | ek column |
| L12 | Case + appeal | `IntegrityCase.tsx` | kya mila (kind, kab, ginti), reviewer ki wajah, apni us waqt ki photos (thumb), status timeline (decided → countersigned → appeal → final), appeal form + deadline | ek column |

**Overlays** (`overlays.tsx`, sab `role="alertdialog"`, workspace par `inert`):

- `FullscreenOverlay`: poori screen `--overlay` par, workspace blur + statement DOM hata hua; "Full screen chhoot gaya
  (2/5)", "Full screen me wapas" button (user gesture chahiye). N−1 par laal chetavani "Agla exit = contest submit".
- `ShareStoppedOverlay`: "Screen share ruk gaya" + "Phir se share karo" (sirf poori screen).
- `WarningDialog`: invigilator ka sandesh, "Samajh gaya" (ack → `warning_ack`).
- `PausedOverlay`: "Contest ruka hai: invigilator ne roka", samay nahi kat raha (pause khatam par time joda jaata).
- `SupersededScreen`: "Ye contest doosre device par khula hai" + "Yahan wapas laao" (takeover, log hota).
- `OfflineBanner` (kit): "Net nahi hai: code isi device par save ho raha hai; Submit net aane par".
- `EyeLostBanner`, `CameraOffOverlay` (Strict+: camera band = blocking), `SecondScreenOverlay` (Maximum: blocking).

**Haalatein:** loading = `Skeleton shape="workspace"`/`"list"` + "Loading…"; error = `ErrorState` ("Aapka code is
device par safe hai", Retry, reference id); khaali list = `Empty` ("Abhi koi contest nahi" + "Practice karo"); pehli
baar = L9 par 3 kadam ka `FirstTime` card (panes, Run/Submit, proctoring pill), band karne layak; offline = upar.

### 3.2 Phone "third eye" (E1, `packages/web/src/contest/EyeApp.tsx`, route `/eye/<code>`)

Phone ke liye bana (390/320 pehle). Kadam: (1) "Camera ki ijazat" (piche ka camera `facingMode: environment`) →
(2) lagane ki guide: 1–1.5 m door, 45° side se, landscape; dikhna chahiye: candidate ka side, laptop ki screen,
keyboard aur haath (chhota chitra + checklist) → (3) kamra scan: 4 photo, har 90° par → (4) "Chal raha hai": dim UI,
aakhri photo ka samay, net, battery, "Phone ko mat chhuo". Wake Lock (`navigator.wakeLock.request("screen")`).
Haalatein: code expire/use ho chuka, camera mana, offline (photos ruk kar wapas), contest khatam ("Ab band kar sakte").

### 3.3 Console (`packages/console/src/components/Contest*.tsx`, section "Contests", group `assess`)

| # | Screen | File | Layout |
|---|---|---|---|
| A1 | List | `Contests.tsx` | `PageFrame` "Contests" + "New contest" (`content:edit`); tabs All / Live / Review / Past (mock `AdmContests`); table: Contest, When (IST), Registered, Problems, Level, State badge, Open |
| A2 | Wizard | `ContestWizard.tsx` | baayein 6 kadam ki rail, daayein form, neeche sticky Back / Save draft / Next; aakhri kadam me checklist + "Schedule" (2FA na ho to "Needs two-step sign-in") |
| A3 | Overview | `Contests.tsx` `ContestOverview` | header + state badge, timeline patti (registration → lobby → start → freeze → end → review → results), `StatBar` (Registered, Checked, In lobby, Live, Submitted, Open cases), quick actions, Downloads |
| A4 | Registrations | `Contests.tsx` `Registrations` | table: naam, email, dikhne wala naam, eligibility, system check, state, device, IP (`attempt:review` ko asli IP, baaki ko HMAC ke pehle 6), disqualify (`attempt:void`) |
| A5 | Live | `ContestLive.tsx` | `StatBar` (Live now, Submissions/s, Judge queue + p95, Errors, Open flags; mock jaisa); tabs Wall / Scoreboard / Submissions / Judge / Messages (announcements, warnings, clarifications ki queue: jawab private ya sabko). **Wall**: 1440 par 4–6 tile ek row me, page me 24; tile = webcam thumb + screen thumb + chhota phone thumb, naam, abhi ki problem, solved, sanket chips ("No face 2", "Tab 5"), status dot (online `--tick`, away `--coin`, offline `--red`, paused dashed `--ink-3`), last seen; sort "dhyan chahiye" pehle; filters. Upar bar: Announce, Pause contest, Extend, End now; scheduled me Postpone |
| A6 | Candidate drawer | `ContestCandidate.tsx` | data #39 (`attempt:read`) se: header (naam, email, attempt state, device, IP, phone); tabs Live (badi photos) / Timeline (events + photos ek saath, kind filter) / Submissions (verdicts; code + har test + `PlaybackDrawer` sirf `attempt:review` par #18) / Identity (`ProctoringReview`; account ka naam ID ke saath) / Integrity (`attempt:review`) / Actions (Warn, Pause/Resume, Extend, Reopen, Void, Open case; jo permission nahi woh nahi dikhta); "Report PDF", "Is candidate ka ZIP" (`contest:export_evidence`) |
| A7 | Review | `ContestReview.tsx` | tabs Similarity (problem ke hisaab se jodiyan: pair, problem, similarity, bhasha, faisla; side-by-side drawer me shared fingerprints highlight; Clear / Void A / Void B / Void both / Open case; faisla `integrity:decide`) · Integrity (queue: state/kind/severity/round filter; case drawer: saboot, history, Clear/Confirm, Countersign Sahmat/Asahmat) · Identities (top N + high case, "pending" ginti) · Appeals (der wali alag) |
| A8 | Results | `ContestResults.tsx` | staff ka unfrozen final board, `after_end` submissions ka nishaan, "Results publish karo" (`content:publish`; 409 `pairs_pending`/`identities_pending` par seedha link), ratings (baad me) |
| A9 | Downloads | `ContestDownloads.tsx` | har export: kya hai, andaazan size, permission; turant wale buttons; ZIP maangte waqt "ID photos bhi" alag tick + wajah; jobs table (kind, kisne, state, %, size, expiry, downloads n/3, Download link); upar note "Download ki copy aapki zimmedaari; Parikshaa use mita nahi sakta" |

Console kit: `PageFrame`, `PageStatus`, `PageActions`, `StatBar`, `StateBadge`, `RowMenu`, `EmptyState`,
`SkeletonRows`, `Banner`, `FigureStrip` (snapshot strips), `@parikshaa/brand/ui` ke `Drawer`, `Dialog`, `useToast`.
390/320 par wall ek column ki chhoti tiles; tables `tabIndex=0` ke saath side scroll. Jokhim wale kaam (void, End now,
Confirm case) `Dialog` me wajah ke saath; Confirm ka four-eyes server par.

## 4. Data model

### 4.1 Migrations (sirf 0091–0095)

0091 se upar koi branch nahi (admin map: 46 remote branches dekhi); 0077, 0078, 0080, 0083–0087 PLAN ke reserved,
inhe nahi chhoona. Har file ke upar header comment (kyun, ye doc), learner wali tables badalte waqt
`SET LOCAL lock_timeout = '5s'` (0090 jaisa). Har table par: `ENABLE ROW LEVEL SECURITY`; `tenant_isolation`
RESTRICTIVE (`org_id = current_setting('parikshaa.org_id', true)`); `<t>_staff` policy (`parikshaa.actor = 'staff'`);
aur neeche likhi learner/candidate policies. Down migration nahi; galti = nayi migration. Test:
`packages/store/src/migrate-0091.test.ts` (PGlite, `migrate-0090.test.ts` ka pattern) 0091–0095 sab ke liye.

**0091_exam_contests.sql**

```sql
CREATE TABLE exam_contests (
  org_id                 text        NOT NULL REFERENCES organisations (id),
  id                     text        NOT NULL,
  exam_id                text        NOT NULL,
  slug                   text        NOT NULL CHECK (slug ~ '^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$'),
  title                  text        NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  description            text        NOT NULL DEFAULT '' CHECK (length(description) <= 20000),
  state                  text        NOT NULL DEFAULT 'draft'
                         CHECK (state IN ('draft','scheduled','live','ended','reviewing','published','cancelled')),
  visibility             text        NOT NULL DEFAULT 'listed' CHECK (visibility IN ('listed','unlisted')),
  rated                  boolean     NOT NULL DEFAULT true,   -- false = published/practice problems ki ijazat; public record me nahi
  registration_opens_at  timestamptz,
  registration_closes_at timestamptz,
  lobby_minutes          integer     NOT NULL DEFAULT 30 CHECK (lobby_minutes BETWEEN 10 AND 120),
  starts_at              timestamptz NOT NULL,
  ends_at                timestamptz NOT NULL,
  late_entry_minutes     integer     NOT NULL DEFAULT 15 CHECK (late_entry_minutes BETWEEN 0 AND 60),
  scoring                text        NOT NULL DEFAULT 'icpc' CHECK (scoring IN ('icpc','ioi')),
  penalty_minutes        integer     NOT NULL DEFAULT 20 CHECK (penalty_minutes BETWEEN 0 AND 120),
  wrong_penalty_points   integer     NOT NULL DEFAULT 0 CHECK (wrong_penalty_points BETWEEN 0 AND 1000),
  freeze_minutes         integer     NOT NULL DEFAULT 0 CHECK (freeze_minutes >= 0),
  results                text        NOT NULL DEFAULT 'after_review' CHECK (results IN ('live','after_end','after_review')),
  feedback               text        NOT NULL DEFAULT 'first_failure'
                         CHECK (feedback IN ('first_failure','all_verdicts','samples_only')),
  max_submits_per_problem integer    NOT NULL DEFAULT 50 CHECK (max_submits_per_problem BETWEEN 1 AND 200),
  languages              text[]      NOT NULL DEFAULT '{cpp,java,python}' CHECK (cardinality(languages) BETWEEN 1 AND 8),
  preset                 text        NOT NULL CHECK (preset IN ('standard','strict','maximum','custom')),
  eligibility            jsonb       NOT NULL DEFAULT '{"kind":"open"}' CHECK (pg_column_size(eligibility) <= 262144),
  capacity               integer     CHECK (capacity IS NULL OR capacity BETWEEN 1 AND 100000),
  adults_only            boolean     NOT NULL DEFAULT true,
  appeal_days            integer     NOT NULL DEFAULT 7 CHECK (appeal_days BETWEEN 3 AND 30),
  media_keep_days        integer     NOT NULL DEFAULT 90 CHECK (media_keep_days BETWEEN 30 AND 365),
  identity_review_top    integer     NOT NULL DEFAULT 100 CHECK (identity_review_top BETWEEN 0 AND 100000),  -- publish se pehle itne top rank ki identity review
  paused_at              timestamptz,                -- poora contest abhi ruka hai
  created_by text NOT NULL, created_at timestamptz NOT NULL DEFAULT now(), updated_at timestamptz NOT NULL DEFAULT now(),
  scheduled_by text, scheduled_at timestamptz,
  ended_by text, ended_at timestamptz, end_reason text CHECK (length(end_reason) <= 500),
  results_published_by text, results_published_at timestamptz,
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, slug),
  UNIQUE (org_id, exam_id),
  FOREIGN KEY (org_id, exam_id) REFERENCES exams (org_id, id),
  CHECK (ends_at > starts_at AND ends_at - starts_at <= interval '12 hours'),
  CHECK (registration_closes_at IS NULL OR registration_closes_at <= ends_at),
  CHECK (freeze_minutes * interval '1 minute' < ends_at - starts_at)
);
CREATE INDEX exam_contests_when_idx ON exam_contests (org_id, state, starts_at);

CREATE TABLE exam_contest_problems (
  org_id            text    NOT NULL,
  contest_id        text    NOT NULL,
  letter            text    NOT NULL CHECK (letter ~ '^[A-Z]$'),
  question_id       text    NOT NULL CHECK (question_id ~ '^q_[A-Za-z0-9_-]{22}$'),  -- exam.questions[].id: naya random, slug kabhi nahi
  source_problem_id text,                  -- practice_problems.id; NULL = yahin likha
  source_stamp      text,                  -- copy ke waqt problem ka updated_at
  points            integer NOT NULL DEFAULT 100 CHECK (points BETWEEN 1 AND 10000),
  groups            jsonb   NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(groups) = 'array' AND pg_column_size(groups) <= 8192),
  checked_at        timestamptz,           -- reference sab tests par pass
  text_hi_latn      jsonb   CHECK (text_hi_latn IS NULL OR pg_column_size(text_hi_latn) <= 65536),  -- Hinglish overlay (statement, formats, constraints, sample explanation); tests kabhi nahi
  position          integer NOT NULL,
  PRIMARY KEY (org_id, contest_id, letter),
  UNIQUE (org_id, contest_id, question_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id) ON DELETE CASCADE
);
```

RLS: dono par staff. Learner: `exam_contests` par SELECT jab `parikshaa.actor = 'learner' AND state <> 'draft'
AND state <> 'cancelled'` (listing). Staff aur learner ek hi DB role se aate, isliye column grant se `eligibility` nahi
chhup sakti: `ContestStore` ki learner queries column ki seedhi list padhti (`eligibility` kabhi nahi), brief sirf
`{ kind, eligible }` deta, aur test: list ka koi email kisi Practice response me nahi. **15 Dec 2026 (owner):** learner
list (`learnerList`) me open contest sirf listed hone par; list/domain/class wala contest, listed ho ya unlisted, sirf
us signed-in learner ko jise rule andar le: milan SQL me (`jsonb_array_elements_text`, bina case), list bahar nahi
jaati. Schedule par list ke har address ko invite email (title, IST samay, `/practice/<site>/contest/<slug>`), baad me
jode address ko ek baar, `POST /contests/:id/invites` se dobara (content:publish, audit `contest.invited`); email na
aaye tab bhi Learn me dikhta. Review ke baad (15 Dec): sirf **confirmed** email ginta (password signup se koi bhi
invited address le sakta); link (slug) se bhi brief, board, result wagaira sirf usi ko jise rule andar le (ya jisne
register kiya): signed out 403 `invited_only` (page: invited email se sign in), unconfirmed 403 `email_not_verified`,
baaki sab 404. Scheduled contest ki `eligibility` aur `visibility` badalna content:publish (2FA) maangta. 50 se zyada
address background me 10-10 karke jaate (`queued`), "Send again" ek contest par 10 minute me ek baar (429
`invites_too_soon`). `exam_contest_problems` par
learner/candidate koi policy nahi (service letters + points staff scope se deta). Grants: `SELECT, INSERT, UPDATE`
(+ `DELETE` problems par).

**0092_contest_registrations.sql**

```sql
CREATE TABLE contest_registrations (
  org_id            text        NOT NULL,
  id                text        NOT NULL,
  contest_id        text        NOT NULL,
  learner_id        text        NOT NULL REFERENCES learners (id),
  state             text        NOT NULL DEFAULT 'registered' CHECK (state IN ('registered','withdrawn','disqualified')),
  display_name      text        NOT NULL CHECK (length(display_name) BETWEEN 2 AND 40 AND display_name !~ '[[:cntrl:]/\\]'),  -- zod: ^[\p{L}\p{M}\p{N} ._-]+$, bidi nahi
  adult_declared    boolean     NOT NULL,
  rules_version     char(64)    NOT NULL,     -- dikhaye gaye niyamon ka sha256
  eligibility_basis text        NOT NULL CHECK (length(eligibility_basis) <= 120),  -- 'open' | 'domain:x' | 'list' | 'class:<id>'
  registered_at     timestamptz NOT NULL DEFAULT now(),
  withdrawn_at      timestamptz,
  checked_at        timestamptz,
  check_result      jsonb       CHECK (check_result IS NULL OR pg_column_size(check_result) <= 4096),
  invitation_id     text,
  attempt_id        text,
  disqualified_by text, disqualified_at timestamptz, disqualified_reason text CHECK (length(disqualified_reason) <= 1000),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, contest_id, learner_id),
  UNIQUE (org_id, attempt_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id)
);
CREATE INDEX contest_registrations_contest_idx ON contest_registrations (org_id, contest_id, state);
CREATE UNIQUE INDEX contest_registrations_name ON contest_registrations (org_id, contest_id, lower(display_name)) WHERE state <> 'withdrawn';

-- Ek attempt, ek chalta device (session lock, §5.9). Device ka asli id kabhi nahi: uska sha256.
CREATE TABLE contest_devices (
  org_id        text        NOT NULL,
  attempt_id    text        NOT NULL,
  device_hash   char(64)    NOT NULL,
  state         text        NOT NULL CHECK (state IN ('active','superseded','released')),
  first_seen_at timestamptz NOT NULL,
  last_seen_at  timestamptz NOT NULL,
  ip_hmac       char(16)    NOT NULL,     -- ProxyService.recordOrigin jaisa
  ua_hash       char(16)    NOT NULL,
  status        jsonb       CHECK (status IS NULL OR pg_column_size(status) <= 1024),  -- aakhri beat ka haal (wall ke liye)
  origin_sealed text,                    -- asli IP + User-Agent, attempt ki data key se sealed (§6.1); erasure par NULL
  last_ip_hmac  char(16), last_ua_hash char(16), switches integer NOT NULL DEFAULT 0,  -- device_cloned ke liye (§5.9)
  superseded_at timestamptz,
  PRIMARY KEY (org_id, attempt_id, device_hash),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id)
) WITH (fillfactor = 70);                 -- har 15 s ka update HOT rahe
CREATE UNIQUE INDEX contest_devices_one_active ON contest_devices (org_id, attempt_id) WHERE state = 'active';

-- Phone "third eye" ka jodna (§6.6): ek baar ka code, 5 min; laptop par candidate ki "haan" ke baad hi photos ginti me.
CREATE TABLE contest_eye_links (
  org_id        text        NOT NULL,
  id            text        NOT NULL,
  attempt_id    text        NOT NULL,
  code_hash     char(64)    NOT NULL UNIQUE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  expires_at    timestamptz NOT NULL,
  claimed_at    timestamptz,
  phone_hash    char(64),
  phone_ua_hash char(16),
  last_photo_at timestamptz,
  confirmed_at  timestamptz, revoked_at timestamptz,
  state         text        NOT NULL DEFAULT 'waiting' CHECK (state IN ('waiting','claimed','paired','lost','revoked','expired')),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (expires_at <= created_at + interval '10 minutes')
);
CREATE UNIQUE INDEX contest_eye_links_one ON contest_eye_links (org_id, attempt_id) WHERE state IN ('claimed','paired','lost');
```

RLS: staff sab. Learner: registrations par SELECT/INSERT apni (`learner_id = nullif(current_setting('parikshaa.learner_id', true), '')`),
UPDATE sirf `GRANT UPDATE (state, withdrawn_at, checked_at, check_result, display_name)` ke columns. Candidate:
`contest_devices` aur `contest_eye_links` par SELECT/INSERT/UPDATE jab `attempt_id = current_setting('parikshaa.attempt_id', true)`.

**0093_contest_proctoring.sql**

```sql
SET LOCAL lock_timeout = '5s';
-- Naye kinds (§6.2). Purane 10 waise hi.
ALTER TABLE proctor_events DROP CONSTRAINT IF EXISTS proctor_events_kind_check;
ALTER TABLE proctor_events ADD CONSTRAINT proctor_events_kind_check CHECK (kind IN (
  'tab_hidden','fullscreen_exit','copy','paste','camera_off','camera_on','screen_share_off','screen_share_on','second_screen','voice',
  'tab_visible','blur','focus','fullscreen_return','resize',
  'paste_blocked','copy_blocked','large_paste','drop_blocked','right_click','print_screen','key_blocked','devtools','devtools_key',
  'no_face','many_faces','face_turned','face_back','camera_blocked','virtual_camera','face_check_unavailable',
  'session_takeover','device_changed','device_cloned','network_changed','offline','online',
  'third_eye_paired','third_eye_lost','third_eye_back','auto_submit','warning_ack',
  'screen_missing','frozen_camera','late_entry','typing_burst','code_run')) NOT VALID;
ALTER TABLE proctor_events VALIDATE CONSTRAINT proctor_events_kind_check;
-- `at` hamesha server ka receive samay (aaj jaisa, proctoring.ts:181); client ka samay sirf detail.clientAt.
ALTER TABLE proctor_events ADD COLUMN detail jsonb CHECK (detail IS NULL OR pg_column_size(detail) <= 1024);
ALTER TABLE proctor_events ADD COLUMN source text NOT NULL DEFAULT 'page' CHECK (source IN ('page','phone','server'));

ALTER TABLE proctor_media DROP CONSTRAINT IF EXISTS proctor_media_kind_check;
ALTER TABLE proctor_media ADD CONSTRAINT proctor_media_kind_check
  CHECK (kind IN ('selfie','id','snapshot','screen','phone','room')) NOT VALID;
ALTER TABLE proctor_media VALIDATE CONSTRAINT proctor_media_kind_check;
ALTER TABLE proctor_media ADD COLUMN trigger text CHECK (trigger IS NULL OR length(trigger) <= 40);  -- 'interval' | 'event:no_face' …
ALTER TABLE proctor_media ADD COLUMN bytes integer CHECK (bytes IS NULL OR bytes > 0);              -- export ka andaaza
CREATE INDEX proctor_media_latest_idx ON proctor_media (org_id, attempt_id, kind, taken_at DESC);

-- Har attempt + kind ki ginti (cap ke baad bhi): integrity rules isi ko padhte, rows ko nahi (§5.3).
CREATE TABLE proctor_event_counts (
  org_id text NOT NULL, attempt_id text NOT NULL, kind text NOT NULL,
  n integer NOT NULL DEFAULT 0 CHECK (n >= 0), away_ms bigint NOT NULL DEFAULT 0 CHECK (away_ms >= 0),
  first_at timestamptz NOT NULL, last_at timestamptz NOT NULL,
  PRIMARY KEY (org_id, attempt_id, kind),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id)
);

-- Invigilator ka ek candidate ko sandesh. Sabko wala `announcements` (0008) pehle se.
CREATE TABLE contest_warnings (
  org_id text NOT NULL, id text NOT NULL, contest_id text NOT NULL, attempt_id text NOT NULL,
  preset text CHECK (preset IS NULL OR length(preset) <= 40),
  message text NOT NULL CHECK (length(message) BETWEEN 1 AND 500),
  sent_by text NOT NULL, sent_at timestamptz NOT NULL DEFAULT now(), acked_at timestamptz,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id)
);
CREATE INDEX contest_warnings_attempt_idx ON contest_warnings (org_id, attempt_id, sent_at);

-- Learner → staff sawaal (clarification). Jawab private (sirf us attempt ko) ya sabko (announcement bhi banta).
CREATE TABLE contest_clarifications (
  org_id text NOT NULL, id text NOT NULL, contest_id text NOT NULL, attempt_id text NOT NULL,
  letter text CHECK (letter IS NULL OR letter ~ '^[A-Z]$'),
  question text NOT NULL CHECK (length(question) BETWEEN 1 AND 500), asked_at timestamptz NOT NULL DEFAULT now(),
  answer text CHECK (length(answer) <= 1000), answered_by text, answered_at timestamptz,
  to_all boolean NOT NULL DEFAULT false,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  CHECK ((answer IS NULL) = (answered_at IS NULL))
);
CREATE INDEX contest_clarifications_queue_idx ON contest_clarifications (org_id, contest_id, answered_at NULLS FIRST, asked_at);

-- Pause: attempt_id NULL = poora contest. Khatam par wahi minute attempt(s) me jod diye jaate (§5.6).
CREATE TABLE contest_pauses (
  org_id text NOT NULL, id text NOT NULL, contest_id text NOT NULL, attempt_id text,
  started_at timestamptz NOT NULL, ended_at timestamptz, reason text NOT NULL CHECK (length(reason) BETWEEN 3 AND 500),
  started_by text NOT NULL, ended_by text,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  CHECK (ended_at IS NULL OR ended_at >= started_at)
);
CREATE UNIQUE INDEX contest_pauses_open ON contest_pauses (org_id, contest_id, coalesce(attempt_id, '')) WHERE ended_at IS NULL;

-- Har Submit ki ek row: board, exports aur similarity isi se. Code ledger me (answer_submitted), yahan uska sha256.
CREATE TABLE contest_submissions (
  org_id       text        NOT NULL,
  id           text        NOT NULL,
  contest_id   text        NOT NULL,
  attempt_id   text        NOT NULL,
  letter       text        NOT NULL CHECK (letter ~ '^[A-Z]$'),
  question_id  text        NOT NULL,
  seq          bigint      GENERATED ALWAYS AS IDENTITY,
  at           timestamptz NOT NULL,          -- ledger ka submittedAt: queue me ruka to bhi yahi gina jaata
  language     text        NOT NULL CHECK (length(language) <= 20),
  code_sha256  char(64)    NOT NULL,
  verdict      text        NOT NULL CHECK (verdict IN ('pending','accepted','partial','wrong_answer','time_limit',
                                                       'memory_limit','runtime_error','compile_error','judge_error')),
  passed       integer     CHECK (passed >= 0),
  total        integer     CHECK (total >= 0),
  score        numeric(10,2) CHECK (score >= 0),     -- IOI points; ICPC me NULL
  verdicts     text        CHECK (verdicts ~ '^[AWTMRE]*$' AND length(verdicts) <= 4000),  -- har test ka ek akshar
  times_ms     integer[]   CHECK (cardinality(times_ms) <= 4000),
  max_time_ms  integer, max_memory_kb integer,
  first_failed integer     CHECK (first_failed >= 1),
  stopped_early boolean    NOT NULL DEFAULT false,  -- judge pehle fail par ruk gaya (§5.5); baaki tests chale hi nahi
  runner_ms    integer     CHECK (runner_ms >= 0),  -- runner ka samay: attempt ka budget isi ka jod
  after_end    boolean     NOT NULL DEFAULT false,  -- contest ke ends_at ke baad (extension wala): similarity me pehle
  judged_at    timestamptz,
  voided_at timestamptz, voided_by text, void_reason text CHECK (length(void_reason) <= 500),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id)
);
CREATE INDEX contest_submissions_board_idx ON contest_submissions (org_id, contest_id, attempt_id, letter, seq);
CREATE INDEX contest_submissions_feed_idx  ON contest_submissions (org_id, contest_id, seq DESC);
CREATE INDEX contest_submissions_pending_idx ON contest_submissions (org_id, at) WHERE verdict = 'pending';
-- Ek attempt ka ek hi submission judge me (§5.5): doosra Submit 409 `judging`.
CREATE UNIQUE INDEX contest_submissions_one_pending ON contest_submissions (org_id, attempt_id) WHERE verdict = 'pending';

-- Run/Submit ki ginti, har process me alag RAM Map ki jagah (service.ts #runs/#submits). Sirf contest mode ke
-- attempts; hiring exams aaj ki tarah Map par (unka behaviour nahi badalta).
CREATE TABLE attempt_code_counters (
  org_id text NOT NULL, attempt_id text NOT NULL, question_id text NOT NULL,
  runs integer NOT NULL DEFAULT 0 CHECK (runs >= 0), submits integer NOT NULL DEFAULT 0 CHECK (submits >= 0),
  PRIMARY KEY (org_id, attempt_id, question_id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id)
);
```

RLS: staff sab. Candidate: `contest_warnings` SELECT apne attempt ki + `GRANT UPDATE (acked_at)`; `contest_clarifications`
SELECT/INSERT apne attempt ki (jawab staff scope se; `to_all` wale service announcement se dikhata);
`contest_submissions` SELECT apne attempt ki (likhna service staff scope se); `attempt_code_counters` SELECT/INSERT/UPDATE
apne attempt ki; `proctor_event_counts` sirf staff (service staff scope se badhata, candidate seedha nahi). `proctor_events`, `proctor_media` ki purani candidate INSERT policy hi naye kinds par chalti (phone bhi
candidate scope me likhta, §6.6).

**0094_integrity.sql**

```sql
CREATE TABLE integrity_cases (
  org_id          text        NOT NULL,
  id              text        NOT NULL,
  contest_id      text,                       -- NULL = contest nahi, saada exam (Hire baad me)
  exam_id         text        NOT NULL,
  attempt_id      text        NOT NULL,
  learner_id      text        REFERENCES learners (id),
  kind            text        NOT NULL CHECK (kind IN ('tab_switches','fullscreen_exits','paste_outside','devtools',
                    'no_face','many_faces','face_turned','face_check','camera','screen_share','second_screen','voice',
                    'sessions','third_eye','offline','typing','late_entry','identity','proxy','similarity','manual')),
  round           integer     NOT NULL DEFAULT 1 CHECK (round >= 1),  -- faisle ke baad naya saboot = naya round (§5.10)
  severity        text        NOT NULL CHECK (severity IN ('warn','high')),
  origin          text        NOT NULL CHECK (origin IN ('rule','similarity','person')),
  rule            text        CHECK (length(rule) <= 60),             -- jaise 'tab_switches>15'
  summary         text        NOT NULL CHECK (length(summary) BETWEEN 1 AND 300),
  evidence        jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(evidence) = 'array' AND pg_column_size(evidence) <= 65536),
  evidence_until  timestamptz NOT NULL,       -- contest ends_at + 180 din: iske baad khula case apne aap 'cleared' (system), photos jaati
  history         jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(history) = 'array'),  -- countersign "asahmat" se pehle ke faisle
  state           text        NOT NULL DEFAULT 'open'
                  CHECK (state IN ('open','cleared','confirmed','appealed','upheld','overturned')),
  opened_at       timestamptz NOT NULL DEFAULT now(), opened_by text,   -- NULL = rule
  decided_at timestamptz, decided_by text, decision_reason text CHECK (length(decision_reason) <= 2000),
  countersigned_at timestamptz, countersigned_by text,
  appeal_deadline timestamptz,                -- notified_at + appeal_days (countersign se nahi)
  notified_at timestamptz, notify_tries integer NOT NULL DEFAULT 0,  -- email pahuncha (Mailer) ya learner ne khud dekha
  final_at timestamptz,
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, attempt_id, kind, round),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (countersigned_by IS NULL OR countersigned_by <> decided_by),
  CHECK ((state = 'open') = (decided_at IS NULL)),
  CHECK (state NOT IN ('appealed','upheld','overturned') OR countersigned_at IS NOT NULL),
  CHECK (appeal_deadline IS NULL OR notified_at IS NOT NULL),
  CHECK (final_at IS NULL OR state NOT IN ('confirmed','upheld') OR (countersigned_at IS NOT NULL AND notified_at IS NOT NULL))
);
CREATE INDEX integrity_cases_queue_idx ON integrity_cases (org_id, contest_id, state, severity);
CREATE INDEX integrity_cases_learner_idx ON integrity_cases (learner_id, state) WHERE learner_id IS NOT NULL;

CREATE TABLE integrity_appeals (
  org_id text NOT NULL, id text NOT NULL, case_id text NOT NULL, learner_id text NOT NULL REFERENCES learners (id),
  body text NOT NULL CHECK (length(body) BETWEEN 20 AND 4000),
  filed_at timestamptz NOT NULL DEFAULT now(),
  decided_at timestamptz, decided_by text, outcome text CHECK (outcome IN ('upheld','overturned')),
  reason text CHECK (length(reason) <= 2000),
  late boolean NOT NULL DEFAULT false,         -- deadline ke baad, wajah body me
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, case_id),
  FOREIGN KEY (org_id, case_id) REFERENCES integrity_cases (org_id, id),
  CHECK ((outcome IS NULL) = (decided_at IS NULL))
);

CREATE TABLE contest_similarity (
  org_id text NOT NULL, contest_id text NOT NULL, letter text NOT NULL,
  a_submission text NOT NULL, b_submission text NOT NULL,       -- a < b
  similarity numeric(4,3) NOT NULL CHECK (similarity BETWEEN 0 AND 1), shared integer NOT NULL,
  kind text NOT NULL DEFAULT 'copy' CHECK (kind IN ('copy','probe')),  -- probe: ek ka WA doosre ke AC jaisa (§5.11)
  decision text NOT NULL DEFAULT 'pending' CHECK (decision IN ('pending','cleared','void_a','void_b','void_both','case')),
  decided_by text, decided_at timestamptz, reason text CHECK (length(reason) <= 1000),
  found_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, contest_id, a_submission, b_submission),
  CHECK (a_submission < b_submission)
);
```

RLS: staff sab. Learner: `integrity_cases` SELECT jab `learner_id = setting AND countersigned_at IS NOT NULL AND
state <> 'cleared'` (sirf pakke + countersigned; khule ya clear case learner ko nahi, §5.10); `integrity_appeals`
SELECT/INSERT apni. `contest_similarity` sirf staff. Cross-table niyam (appeal ka decider ≠ case ka decider ya
countersigner) service me, test ke saath.

**0095_contest_exports.sql**

```sql
CREATE TABLE contest_export_jobs (
  org_id       text        NOT NULL,
  id           text        NOT NULL,
  contest_id   text        NOT NULL,
  kind         text        NOT NULL CHECK (kind IN ('everything','code','media','data','candidate')),
  attempt_id   text,                                   -- sirf kind = 'candidate'
  include_id_photos boolean NOT NULL DEFAULT false,    -- ID card ki photos sirf alag tick + wajah se
  id_photos_reason  text    CHECK (length(id_photos_reason) <= 300),
  part         integer     NOT NULL DEFAULT 1 CHECK (part >= 1),
  parts        integer     CHECK (parts IS NULL OR parts BETWEEN 1 AND 50),
  state        text        NOT NULL DEFAULT 'queued' CHECK (state IN ('queued','running','ready','failed','expired','revoked')),
  requested_by text        NOT NULL, requested_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz, heartbeat_at timestamptz, finished_at timestamptz,
  progress     integer     NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  object_key   text, bytes bigint CHECK (bytes >= 0), sha256 char(64),
  wrapped_key  text,                                   -- export ki apni data key, KEK se wrapped
  expires_at   timestamptz,
  downloads    integer     NOT NULL DEFAULT 0, max_downloads integer NOT NULL DEFAULT 3 CHECK (max_downloads BETWEEN 1 AND 3),
  error        text        CHECK (length(error) <= 500),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  CHECK ((kind = 'candidate') = (attempt_id IS NOT NULL)),
  CHECK (NOT include_id_photos OR length(id_photos_reason) >= 10),
  CHECK (downloads <= max_downloads)
);
CREATE INDEX contest_export_jobs_queue_idx ON contest_export_jobs (state, requested_at) WHERE state IN ('queued','running');
```

RLS: sirf staff. Grants `SELECT, INSERT, UPDATE`. Worker sab orgs ki queue `staffScope` ke bina ek
`SECURITY DEFINER` function `contest_export_next()` se uthata (`content_upload` worker jaisa; `FOR UPDATE SKIP LOCKED`).

### 4.2 Core types (C0a likhta)

`packages/core/src/domain.ts` (sirf optional fields; purane exams waise hi):

```ts
export interface ProctoringPolicy {
  // …purane: identity, snapshotEverySeconds, browserEvents, screenShare?, audio?
  readonly fullscreen?: { readonly enforce: boolean; readonly autoSubmitAfter: number | null };  // ginti: countedExit() (§6.3)
  readonly clipboard?: "record" | "block_outside";
  readonly blockKeys?: boolean;                          // right-click, drag-drop, print, devtools keys
  readonly devtools?: boolean;                           // size heuristic (§6.2)
  readonly faceCheck?: boolean;
  readonly screenSnapshotEverySeconds?: number | null;   // screenShare chahiye
  readonly singleScreen?: "flag" | "require";
  readonly singleDevice?: boolean;
  readonly thirdEye?: { readonly everySeconds: number } | null;
}
export interface ExamPolicy {
  // …purane
  readonly mode?: "exam" | "contest";   // contest: purane candidate code routes 409, JudgeQueue ka contest lane, sirf Contests se badle
}
```

Start ka samay exam definition me **nahi** (exam lobby khulte hi frozen hota, phir start khiskaya nahi ja sakta):
`exam_contests.starts_at` hi akela sach. `ExamService` ko naya option `contestClock?: (orgId, examId) =>
Promise<{ revealAt: Timestamp; paused: boolean } | null>` (C1a; `ContestService` deta, process me 5 s cache, postpone/pause
par turant hata). Isse pehle `candidateState` me `questions: []`.

Naye: `packages/core/src/contest.ts` — `ContestState`, `ContestScoring = "icpc" | "ioi"`, `ResultsVisibility`,
`FeedbackMode`, `ProctoringPreset = "standard" | "strict" | "maximum" | "custom"`, `PROCTORING_PRESETS`
(§6.1 ki table), `presetOf(policy)`, `ContestGroup { label; points; from; to }` (test ke 1-based kram ki range),
`EligibilityRule = { kind: "open" } | { kind: "domains"; domains } | { kind: "list"; emails } | { kind: "class"; classId }`,
`VerdictCode`, `verdictChar` (A/W/T/M/R/E), `countedExit(event)` (client aur server dono ka ek hi niyam: `detail.expected`
wale exits nahi gine). `packages/core/src/integrity.ts` — `IntegrityKind`, `CaseState`, `INTEGRITY_RULES` (§5.10, ek hi
jagah, tested), `nextCaseState(from, action)`, `publicEligible(case, now)`. Dono
`core/src/index.ts` aur (web ke kaam wale) `core/src/browser.ts` se export.

### 4.3 Store modules (`packages/store/src/*`, `store/src/index.ts` se export; har method org leta, `withScope`)

| Module | Methods |
|---|---|
| `contest-store.ts` `ContestStore` | `list(scope)`, `get(scope, id)`, `bySlug(scope, slug)`, `create(scope, draft)`, `update(scope, id, seen, patch)`, `move(scope, id, from, to, by)` (state, optimistic), `problems(scope, contestId)`, `putProblem`, `removeProblem`, `registrations(scope, contestId, page)`, `registration(scope, contestId, learnerId)`, `register(learnerScope, draft)`, `withdraw`, `saveCheck`, `linkAttempt(scope, registrationId, invitationId, attemptId)`, `disqualify`, `claimDevice(scope, attemptId, device, takeover) → "ok" \| "in_use" \| "took_over" \| "changed"`, `activeDevice(scope, attemptId)`, `touchDevice(scope, attemptId, device, status)`, `wall(scope, contestId, page)` (devices + latest media + counts ek query me), `createEyeLink`, `claimEyeLink(codeHash, phone)`, `eyeState`, `touchEye`, `addWarning`, `warnings(scope, attemptId)`, `ackWarning`, `startPause`, `endPause`, `pauses(scope, contestId)`, `addSubmission` (one-pending index par 409 `judging`), `setVerdict`, `pending(limit)`, `runnerMs(scope, attemptId)` (budget), `submissions(scope, contestId, filter)`, `boardRows(scope, contestId, until?)`, `voidSubmission`, `similarity(scope, contestId)`, `upsertPairs`, `decidePair`, `postpone(scope, id, minutes, by)`, `ask`, `clarifications(scope, contestId \| attemptId)`, `answer`, `confirmEye`, `revokeEye`, `noteOrigin(scope, attemptId, device, ipHmac, uaHash) → { switched }` (device_cloned), `eraseAttempt(scope, attemptId)` (devices, eye links, warnings, clarifications delete; registration ka `display_name` = "Deleted <id ke aakhri 6>") |
| `integrity-store.ts` `IntegrityStore` | `open(scope, draft)` (attempt + kind ka **khula** case ho to saboot jodta; us kind ka aakhri round decided ho to naya round, decided case kabhi nahi badalta), `cases(scope, filter)`, `get(scope, id)`, `decide`, `countersign(scope, id, by, agree, reason)` (asahmat = `open`, pichla faisla `history` me), `markNotified(scope, id, at)` (`appeal_deadline = at + appeal_days`), `unnotified(limit)`, `fileAppeal(learnerScope, …, late)`, `decideAppeal`, `forLearner(learnerScope)`, `finalise(now)` (deadline nikle **aur** `notified_at` wale cases `final_at`), `expireOpen(now)` (`evidence_until` nikle khule cases system `cleared`) |
| `code-counter-store.ts` `CodeCounterStore` | `bump(scope, attemptId, questionId, kind: "runs" \| "submits", max): Promise<number \| null>` (null = seema paar; `UPDATE … SET n = n + 1 WHERE n < max RETURNING n`); sirf contest mode ke attempts |
| `export-job-store.ts` `ExportJobStore` | `queue`, `next(now)` (`contest_export_next`), `heartbeat`, `finish`, `fail`, `list(scope, contestId)`, `get`, `takeDownload(scope, id)` (`downloads < max_downloads` par hi +1, warna null), `expire(now)`, `revokeForContest(scope, contestId)` |
| `proctor-store.ts` (badlav) | `ProctorEventKind` + naye kinds, `MediaKind` + `screen`/`phone`/`room`; `addEvent(scope, attemptId, kind, at, options?: { detail?, source? })`; `addMedia(…, options?: { trigger?, eventId? })` (bytes bhi likhe); `events()` me `id`, `detail`, `source`; naya `latest(scope, examId)` (har attempt + kind ki aakhri photo, `proctor_media_latest_idx`) |

## 5. API contract

### 5.1 Permissions (`staff-auth.ts`; sirf code, koi role migration nahi)

Naye: **`contest:read`** (owner, author, invigilator, reviewer, viewer, content_editor, content_reviewer),
**`contest:export`** (board, registrations, submissions bina code, similarity, integrity CSV: owner, reviewer,
content_reviewer), **`contest:export_evidence`** (photos, events, IP, code, PDF, ZIP: sirf owner, reviewer; content
roles console me ye sab dekh hi nahi sakte, to download bhi nahi), dono `PERSON_ONLY` + `NEEDS_TWO_FACTOR` +
`UNTIL_VERIFIED`; **`integrity:decide`** (owner, reviewer; `PERSON_ONLY` + `NEEDS_TWO_FACTOR`; case faisle **aur**
similarity jodi ke `cleared`/`void_*`, kyunki `attempt:review` viewer/recruiter aur API keys ke paas bhi hai,
`staff-auth.ts:147`). Ek staff user ka ek hi role: decide + countersign + appeal ke liye teen alag owner/reviewer log
chahiye (§9.4). Purane jahan theek baithte:
`content:edit` (draft, problems), `content:read` (problem ke hidden tests dekhna), `content:publish` (schedule,
cancel, end, results, rejudge; insaan + 2FA), `attempt:read` (wall, photos), `attempt:extend` (warning, pause,
extend, announce, manual case; insaan), `attempt:review` (submissions ka code, similarity, cases padhna),
`attempt:void` (void attempt/submission, disqualify; insaan). Console `api.ts` permission strings hi leta: naye
strings ke liye koi type badlav nahi.

### 5.2 Routes

Tags: naya **"Contests"** (staff); learner routes **"Practice"** (`/practice/{site}` ke neeche, openapi.test ka
niyam); attempt routes **"Candidate"** (`/attempts/me` ke neeche); phone routes **"Proctoring"**. Naya security
scheme `eyeToken` (phone ka JWT). openapi.test.ts ke `open` set me do naye: `post /eye/{code}/claim`,
`get /exports/{token}` (code/token hi saboot). Candidate/Practice responses me `tests`, `hidden`, `weight`,
`expected`, `rubric`, `rationale`, `tolerance`, `correctIndex`, `expectedPoints`, `vivaTriggerRatio` naam ki koi
property nahi: isliye `verdicts`/`passed`/`total`/`firstFailed`/`visible`/`expectedOutput`. Zod schemas naye file
`packages/api/src/contest-schemas.ts` me (saajha `schemas.ts` nahi chhoona).

**Staff (tag Contests, `staffAuth`)**. Files lane ke hisaab se (§8.3): `contest-routes.ts` (C1a: 1–14, 16–19, 28, 38,
80), `contest-live-routes.ts` (C1b: 15, 20–27, 39, 81–83), `contest-review-routes.ts` (C1c: 29–37).

| # | Method + path | Permission | Request → response | Audit |
|---|---|---|---|---|
| 1 | `GET /contests` | `contest:read` | query `state?` → `contestListResponse` | |
| 2 | `POST /contests` | `content:edit` | `contestDraftBody` → `contestResponse` | `contest.created` |
| 3 | `GET /contests/:contestId` | `contest:read` | → `contestResponse` (settings, problems: letter, title, points, groups, checkedAt; tests ki ginti, content nahi) | |
| 4 | `PUT /contests/:contestId` | `content:edit` (scheduled ke baad title aur description chhod kar sab = `content:publish`) | `contestPatchBody` (`seen` stamp; `labNetworks`, `startTogether` → `LabService.setSystem`) → `contestResponse` | `contest.changed` (pehle/baad) |
| 5 | `POST /contests/:contestId/problems` | `content:edit` + `content:read` | `contestProblemsBody` `{ problems: [{ problemId?, letter, points, groups? }] }` → `contestResponse` (published ya practice contest wala problem rated contest me 409 `problem_public`) | `contest.problems_changed` |
| 6 | `PUT /contests/:contestId/problems/:letter` | `content:edit` | `contestProblemPatchBody` → `contestResponse` | same |
| 7 | `DELETE /contests/:contestId/problems/:letter` | `content:edit` | → 204 | same |
| 8 | `POST /contests/:contestId/problems/:letter/check` | `content:read` | `problemCheckBody` `{ language, source }` → `problemCheckResponse` (har test: status, time) | |
| 9 | `POST /contests/:contestId/problems/:letter/rejudge` | `content:publish` | `rejudgeBody` `{ reason, submissionId?, full? }` (`full` = early stop ke bina, poora set, practice lane ki baari par) → `{ queued }` | `contest.rejudged` |
| 10 | `POST /contests/:contestId/schedule` | `content:publish` | → `contestResponse` (409 `not_ready` + kami ki list, `privacy_notice_missing`, `reviewers_missing`) | `contest.scheduled` |
| 11 | `POST /contests/:contestId/unschedule` | `content:publish` | → `contestResponse` (sirf jab 0 registration) | `contest.unscheduled` |
| 12 | `POST /contests/:contestId/cancel` | `content:publish` | `reasonBody` → `contestResponse` | `contest.cancelled` |
| 13 | `GET /contests/:contestId/registrations` | `contest:read` | query `page`, `state` → `registrationsResponse` | |
| 14 | `POST /contests/:contestId/registrations/:registrationId/disqualify` | `attempt:void` | `reasonBody` → 204 (ek transaction: registration `disqualified`, attempt ho to `ExamService.voidAttempt`, invitation revoke, device `superseded`; lock hook disqualified ko 403 deta) | `contest.disqualified` |
| 15 | `GET /contests/:contestId/live` | `attempt:read` | query `page`, `filter` (`attention`/`offline`/`flagged`/`all`), `sort` → `contestLiveResponse` | |
| 16 | `GET /contests/:contestId/board` | `contest:read` | query `page` → `contestBoardResponse` (unfrozen) | |
| 17 | `GET /contests/:contestId/submissions` | `attempt:review` | query `after` (seq), `letter`, `attemptId` → `contestSubmissionsResponse` | |
| 18 | `GET /contests/:contestId/submissions/:submissionId` | `attempt:review` | → `contestSubmissionResponse` (code ledger se, har test ka verdict + samay) | |
| 19 | `GET /contests/:contestId/judge` | `contest:read` | → `judgeStatsResponse` (`JudgeQueue.stats()` + submissions/s, p95) | |
| 20 | `POST /contests/:contestId/announcements` | `attempt:extend` | `announcementBody` → `announcementResponse` (`InvigilationService.announce` par) | `contest.announced` |
| 21 | `POST /contests/:contestId/attempts/:attemptId/warnings` | `attempt:extend` | `warningBody` `{ preset?, message }` → `warningResponse` | `contest.warning_sent` |
| 22 | `POST /contests/:contestId/pause`, `/resume` | `attempt:extend` | `reasonBody` → `contestResponse` | `contest.paused` / `contest.resumed` |
| 23 | `POST /contests/:contestId/attempts/:attemptId/pause`, `/resume` | `attempt:extend` | `reasonBody` → 204 | same |
| 24 | `POST /contests/:contestId/extend` | `attempt:extend` | `extendBody` `{ minutes, reason }` → `contestResponse` | `contest.extended` |
| 25 | `POST /contests/:contestId/attempts/:attemptId/extend` | `attempt:extend`; naya deadline `ends_at` ke paar = `content:publish` (insaan + 2FA) | `extendBody` → `{ expiresAt }` (`ExamService.extendTime`) | ledger `time_extended` |
| 26 | `POST /contests/:contestId/end` | `content:publish` | `reasonBody` → `contestResponse` | `contest.ended_early` |
| 27 | `POST /contests/:contestId/attempts/:attemptId/void` | `attempt:void` | `reasonBody` → 204 (`ExamService.voidAttempt`) | ledger `attempt_voided` + audit |
| 28 | `POST /contests/:contestId/submissions/:submissionId/void` | `attempt:void` | `reasonBody` → 204 | `contest.submission_voided` |
| 29 | `GET /contests/:contestId/similarity` | `attempt:review` | query `letter?`, `decision?` → `contestSimilarityResponse` | |
| 30 | `POST /contests/:contestId/similarity/run` | `attempt:review` | → `{ pairs }` | |
| 31 | `PUT /contests/:contestId/similarity/:letter/:a/:b` | `integrity:decide` (`void_*` par `attempt:void` bhi; `case` = `attempt:extend`) | `similarityDecisionBody` → 204 | `contest.similarity_decided` |
| 32 | `GET /contests/:contestId/integrity` | `attempt:review` | query `state`, `kind`, `severity` → `integrityCasesResponse` | |
| 33 | `POST /contests/:contestId/integrity` | `attempt:extend` | `manualCaseBody` `{ attemptId, summary, evidence }` → `integrityCaseResponse` | `integrity.case_opened` |
| 34 | `GET /contests/:contestId/integrity/:caseId` | `attempt:review` | → `integrityCaseResponse` (saboot ke links + appeal) | |
| 35 | `POST /contests/:contestId/integrity/:caseId/decision` | `integrity:decide` | `caseDecisionBody` `{ outcome: clear \| confirm, reason }` → `integrityCaseResponse` | `integrity.case_decided` |
| 36 | `POST /contests/:contestId/integrity/:caseId/countersign` | `integrity:decide` (doosra insaan) | `countersignBody` `{ agree: boolean, reason }` → `integrityCaseResponse` (asahmat = case wapas `open`, faisla `history` me) | `integrity.case_countersigned` / `integrity.case_disputed` |
| 37 | `POST /contests/:contestId/integrity/:caseId/appeal-decision` | `integrity:decide` (teesra insaan) | `appealDecisionBody` → `integrityCaseResponse` | `integrity.appeal_decided` |
| 38 | `POST /contests/:contestId/results/publish` | `content:publish` | → `contestResponse` (409 `pairs_pending`; rated contest me 409 `identities_pending` jab top `identity_review_top` ya high case wale ki identity review na hui) | `contest.results_published` |
| 39 | `GET /contests/:contestId/candidates/:attemptId` | `attempt:read` | → `contestCandidateResponse` (identity, media list sab kinds, events, submissions ke verdict **bina code**, devices, eye, origins, warnings, pauses, clarifications). Asli IP + UA sirf `attempt:review` par; code #18, playback purana route, cases #34 (`attempt:review`) | |
| 80 | `POST /contests/:contestId/postpone` | `content:publish` | `postponeBody` `{ minutes (5–1440), reason }` → `contestResponse` (sirf `scheduled`: `starts_at`/`ends_at`/registration close/window aage, lobby wale khule attempts `extendOpen`, `contestClock` cache hata; registrants ko email) | `contest.postponed` |
| 81 | `POST /contests/:contestId/attempts/:attemptId/reopen` | `attempt:extend` | `extendBody` `{ minutes, reason }` → `{ expiresAt }` (`ExamService.reopen`; auto-submit ya galti se Finish ke baad, grading se pehle) | ledger + `contest.reopened` |
| 82 | `GET /contests/:contestId/clarifications` | `attempt:read` | query `open?` → `clarificationsResponse` | |
| 83 | `POST /contests/:contestId/clarifications/:clarificationId/answer` | `attempt:extend` | `clarificationAnswerBody` `{ answer, toAll }` → `clarificationResponse` (`toAll` = announcement bhi) | `contest.clarified` |

Photos ke liye purana `GET /attempts/:attemptId/proctoring/photos/:mediaId` (`attempt:read`) hi naye kinds par;
response par `cache-control: private, max-age=300` (photo badalti nahi).

**Exports (tag Contests)**, `contest-export-routes.ts` (C5a: 40–47, 88) aur `contest-export-job-routes.ts` (C5b: 48–53) — sab audit `contest.exported`
`{ contestId, what, rows }`; E = `contest:export_evidence`, baaki `contest:export`:

| # | Method + path | Permission | Response |
|---|---|---|---|
| 40 | `GET /contests/:contestId/board.csv`, `board.xlsx` | export | final unfrozen board (IST, har problem ka column) |
| 41 | `GET /contests/:contestId/registrations.csv` | export | registrations + system check |
| 42 | `GET /contests/:contestId/submissions.csv` | export | har submission (code ke bina) |
| 43 | `GET /contests/:contestId/similarity.csv` | export | jodiyan + faisle |
| 44 | `GET /contests/:contestId/events.csv` | E | ≤ 200,000 rows turant; zyada par 409 `use_export_job` |
| 45 | `GET /contests/:contestId/audit.csv` | E | `audit_log` jahan `detail->>'contestId'` ya target contest/exam/attempts |
| 46 | `GET /contests/:contestId/integrity.csv` | export | cases + appeals |
| 47 | `GET /contests/:contestId/candidates/:attemptId/report.pdf` | E | §5.12 ki PDF |
| 48 | `POST /contests/:contestId/exports` | E | `exportRequestBody` `{ kind, attemptId?, includeIdPhotos?, idPhotosReason? }` → 202 `exportJobResponse` (`contest.export_requested`) |
| 49 | `GET /contests/:contestId/exports` | E | `exportJobsResponse` |
| 50 | `GET /contests/:contestId/exports/:jobId` | E | `exportJobResponse` |
| 51 | `POST /contests/:contestId/exports/:jobId/link` | E | `exportLinkResponse` `{ url, expiresAt }` (15 min; `contest.export_link`) |
| 52 | `GET /exports/:token` | open (token) + dobara jaanch | har GET par token ka user dobara load: abhi bhi E + 2FA, job `ready` (revoked/expired nahi), `takeDownload` (≤ 3); warna 403/410. Stream download, decrypt chalte-chalte (`contest.export_downloaded`); rate limit per IP 1/s |
| 53 | `DELETE /contests/:contestId/exports/:jobId` | E | 204 (object delete, `revoked`) |
| 88 | `GET /contests/:contestId/clarifications.csv`, `announcements.csv` | export | sawaal-jawab aur announcements (IST) |

**Learner (tag Practice, `learnerAuth`)**, `contest-learner-routes.ts` (C1a: 54–62) aur `integrity-learner-routes.ts` (C1c: 63–66) — prefix
`/practice/:site/proctored-contests` (purane `/practice/:site/contests` practice contests ke rehte; 3B ki file nahi chhooti):

| # | Method + path | Request → response | Limit |
|---|---|---|---|
| 54 | `GET /practice/:site/proctored-contests` | (session optional) → `learnerContestListResponse` | 2/s |
| 55 | `GET /practice/:site/proctored-contests/:slug` | → `learnerContestBriefResponse` (letters + points, title start se pehle nahi; rules; signals; eligibility sirf `{ kind, eligible }`, list/domains nahi; meri registration) | 2/s |
| 56 | `POST …/:slug/registration` | `registrationBody` `{ displayName, adult, rulesVersion }` → `registrationResponse` (409 `name_taken`) | 0.2/s, burst 5 |
| 57 | `DELETE …/:slug/registration` | → 204 (lobby se pehle) | same |
| 58 | `POST …/:slug/check` | `systemCheckBody` → 204 | 0.2/s |
| 59 | `POST …/:slug/check/upload` | ≤ 512 KB bytes, phenk diye jaate → `{ ms }` | 1/min |
| 60 | `POST …/:slug/enter` | `enterBody` `{ deviceId, consent?: { noticeVersion, noticeHash }, camera, takeover? }` → `enterResponse` `{ attemptToken, attemptId, resumed, revealAt, endsAt }`; 409 `consent_required` (contest ki notice), 409 `device_in_use`, 403 `not_registered` / `lobby_closed` / `late_entry_closed` / `disqualified` / `camera_required` / `privacy_notice_missing` | 0.2/s, burst 5 |
| 61 | `GET …/:slug/board` | query `page` → `publicBoardResponse` (freeze ke saath, apni row) | 1/s |
| 62 | `GET …/:slug/result` | → `learnerResultResponse` | 1/s |
| 63 | `GET /practice/:site/integrity` | → `learnerCasesResponse` (sirf countersigned, clear nahi) | 1/s |
| 64 | `GET /practice/:site/integrity/:caseId` | → `learnerCaseResponse` | 1/s |
| 65 | `GET /practice/:site/integrity/:caseId/evidence/:mediaId` | apni photo, `image/jpeg` (sirf jo case ke saboot me) | 2/s |
| 66 | `POST /practice/:site/integrity/:caseId/appeal` | `appealBody` `{ body }` → `learnerCaseResponse` (deadline ke baad bhi, `late: true`; GET #64 pehli baar khulna = `notified_at` agar email na pahuncha ho) | 0.05/s |

**Attempt (tag Candidate, `attemptToken`)**, `contest-learner-routes.ts` (C1a: 67, 69–72), `contest-attempt-routes.ts`
(C1b: 68, 73, 74, 84, 85), `contest-eye-routes.ts` (C7: 75, 76, 86, 87); har request par header `x-parikshaa-device` (§5.9):

| # | Method + path | Request → response |
|---|---|---|
| 67 | `GET /attempts/me/contest` | → `contestAttemptResponse` (start se pehle sirf letters + points; start ke baad letter → random questionId, statement, Hinglish overlay, samples; groups ke label/points; revealAt, endsAt, frozen, feedback, meri standing, warnings, paused, eye, policy) |
| 68 | `POST /attempts/me/contest/beat` | `beatBody` (deviceId, visible, focus, fullscreen, screenShare, cameraOn, face, eye, online, queued) → `beatResponse` (state, now, endsAt, revealAt, paused, warnings, announcements, clarifications, eye, boardVersion); halka raasta (§5.4 beat), har baar `ExamService.heartbeat` nahi |
| 69 | `POST /attempts/me/contest/run` | `contestRunBody` `{ letter, language, source, input? }` → `candidateRunResponse` (purana shape) |
| 70 | `POST /attempts/me/contest/submit` | `contestSubmitBody` → `contestVerdictResponse` (`verdict`, `passed?`, `total?`, `firstFailed?`, `score?`, `groups?`, `statuses?` (hidden tests ke sirf verdict akshar), `samples?` (sirf visible tests: time/memory/output), `maxTimeBucket?` (100 ms ke khaane), `maxMemoryBucket?` (4 MB ke khaane), `penaltyMinutes?`, `queued`); 409 `judging` (pichla abhi judge me), 429 `judge_budget_spent` |
| 71 | `GET /attempts/me/contest/submissions` | query `letter?` → `ownSubmissionsResponse` (wahi kaat-chhant: hidden test ka time/memory kabhi nahi) |
| 72 | `GET /attempts/me/contest/board` | → `publicBoardResponse` |
| 73 | `POST /attempts/me/contest/warnings/:warningId/ack` | → 204 (+ event `warning_ack`) |
| 74 | `POST /attempts/me/screen-snapshots` | `screenSnapshotBody` `{ image, trigger, eventId? }` → 204 (≤ 300 KB, JPEG) |
| 75 | `POST /attempts/me/eye-link` | → `eyeLinkResponse` `{ code, url, expiresAt, qr: { size, modules } }` (`qrcode-generator` server par; web me nayi dependency nahi; naya link purane `waiting` ko `expired` karta) |
| 76 | `GET /attempts/me/eye` | → `eyeStateResponse` (`claimed` me phone ka UA naam, confirm ke liye) |
| 84 | `POST /attempts/me/contest/clarifications` | `clarificationBody` `{ letter?, question }` → `clarificationResponse` (0.05/s, attempt me max 30) |
| 85 | `GET /attempts/me/contest/clarifications` | → apne + `toAll` wale |
| 86 | `POST /attempts/me/eye/confirm` | `{ yes: boolean }` → `eyeStateResponse` (haan = `paired`, photos ginti me; nahi = `revoked`) |
| 87 | `DELETE /attempts/me/eye` | → 204 (phone hata kar naya jodna; `third_eye_lost` + audit, Maximum me naya code turant) |
| — | `POST /attempts/me/proctor-events` (purana, `proctoring-routes.ts`) | body me naye kinds + `detail?` + `clientAt?`; `at` hamesha server ka samay (aaj jaisa), `clientAt` detail me, 60 s se zyada fark = `detail.skew` |
| — | `POST /attempts/me/snapshots`, `/identity`, `/submit`, `/drafts/:questionId`, `/code/:questionId/timeline`, `GET /attempts/me`, `/announcements`, `/heartbeat` (purane) | waise hi; start se pehle `GET /attempts/me` me `questions: []`, aur questionId lene wale sab 403 `contest_not_started` (id sahi ho ya galat, ek hi jawab) |
| — | `POST /attempts/me/run`, `/code/submit`, `/answers`, `/assist`, `/probe`, `/probes/:probeId/reply`, `/sections/next`, `GET /attempts/me/code/:questionId/submissions` (purane) | contest mode attempt par hamesha 409 `use_contest_route` (id dekhe bina): warna inse contest ke feedback/ginti/board/`storedTests` se bacha ja sakta, ledger me aisa answer jaata jo board nahi dekhta, aur `aiAssist` wala sahayak khul sakta |

**Phone (tag Proctoring)**, `contest-eye-routes.ts` (C7):

| # | Method + path | Security | Request → response |
|---|---|---|---|
| 77 | `POST /eye/:code/claim` | open (code saboot); per IP 5/min, poore server par 50/s | `eyeClaimBody` `{ deviceId }` → `eyeClaimResponse` `{ eyeToken, everySeconds, endsAt, title }` (link `claimed`; laptop ki haan #86 tak photos `pending`) |
| 78 | `POST /eye/me/photos` | `eyeToken` | `eyePhotoBody` `{ image, kind: "phone" \| "room" }` → 204 (≤ 250 KB / room ≤ 400 KB, max 8; `taken_at` server ka samay, phone ka `clientAt` sirf detail) |
| 79 | `POST /eye/me/events` | `eyeToken` | `eyeEventsBody` `{ kinds: ("phone_camera_off" \| "phone_camera_on" \| "phone_backgrounded")[] }` → 204 (sirf ye teen; `camera_off` / `camera_on` / `tab_hidden` ban kar, `source = 'phone'`) |

### 5.3 Rate limits aur seemaen

| Kya | Seema |
|---|---|
| Attempt ki har request | purana `rate-limit.ts` (10/s, burst 60) |
| Beat | 1 / 5 s, burst 3 (attempt) |
| Run | 0.5/s burst 10 + durable `MAX_RUNS_PER_QUESTION` 100; ek attempt ka ek hi run judge me |
| Submit | 0.2/s burst 5 + `max_submits_per_problem` (default 50) durable; ek attempt ka ek hi submit judge me (409 `judging`) |
| Runner budget | har attempt ka contest me kul runner samay `CONTEST_RUNNER_BUDGET_MS` (default 20 min; `contest_submissions.runner_ms` + runs ka jod); paar = 429 `judge_budget_spent` + event, invigilator badha sakta |
| Webcam snapshots | `2 × lambai/interval + 10` + event wale 60 tak; ≤ 250 KB |
| Screen snapshots | `2 × lambai/interval + 10` + event wale 60; ≤ 300 KB |
| Phone photos | `2 × lambai/everySeconds + 10`; ≤ 250 KB; room ≤ 8 × 400 KB |
| Proctor events | batch ≤ 50; **har kind** ki apni seema (jaise `blur` 2,000, `right_click` 300, `many_faces` 500; kul ≤ 10,000). Seema ke baad row nahi, par rule ke counters (`proctor_event_counts`, attempt + kind) server par badhte rehte: bekaar kinds bhar kar asli sanket nahi chhup sakte |
| Phone claim | per IP 5/min, server par 50/s; galat code par same jawab (`invalid_code`) |
| Export | ek contest par ek user 1/min; org me 3 jobs line me; ek API process me ek job chale; link GET per IP 1/s, job par max 3 download |
| Wall | staff purana per-org limit (100/s); console 5 s par, page 24 |

### 5.4 Service (`packages/api/src/*`)

- **`contest.ts` `ContestService`**: `list`, `get`, `create`, `update`, `addProblems` (`PracticeStore.problemsByIds`
  se question copy, `storedTests` ke saath, naya random id `q_<22 base64url>`, `aiAssist` hata kar, Hinglish overlay
  `exam_contest_problems.text_hi_latn` me; rated contest me published ya kisi practice contest wala problem 409
  `problem_public`; doosri org ka problem ho to `TestSets.load` → `TestSets.keep(targetOrg)`), `setProblem`,
  `removeProblem`, `checkProblem` (`ExamService.checkReference` ka storedTests wala roop), `rejudge`, `schedule` (org
  ki privacy settings + ≥ 3 decide karne wale jaanch; exam window: naya `InvitationService.setWindowSystem`
  `notify: false`; `durationMs = ends_at − (starts_at − lobby)`), `postpone`, `unschedule`, `cancel`,
  `registrations`, `disqualify` (§5.2 #14, ek transaction); learner: `learnerList`, `brief`, `register`, `withdraw`,
  `saveCheck`, `enter` (registration/late entry/disqualified jaanch → `InvitationService.inviteSystem` agar invitation
  nahi → `InviteCodes.issue(orgId, invitationId)` se code → `InvitationService.redeem(code, consent, camera, ip, ua,
  { viaContest: true })` → `SessionLock.claim`; `starts_at` ke baad pehla enter = `late_entry` event);
  attempt: `attemptView`, `beat`, `run`, `submit`, `ownSubmissions`, `ackWarning`, `ask`, `clarifications`; boards:
  `publicBoard`, `staffBoard`, `result`; live: `live`, `submissions`, `submission`, `announce`, `warn`, `answer`,
  `pause`, `resume`, `extend`, `reopen`, `end`, `voidAttempt`, `voidSubmission`, `candidate`, `publishResults`
  (`pairs_pending`, `identities_pending`); `eraseLearner(orgId, learnerId)` (§7.5). Learner pehchaan:
  `PracticeService.learner(site, bearer)` (sirf call; `practice.ts` badalta nahi).
- **Beat (halka raasta):** `ContestService.beat` har 15 s, 2,000 log = ~133/s. Har baar `ExamService.heartbeat` nahi
  (woh `#context`: poora ledger load + decrypt + exam + fold, `service.ts:461`). Iske badle: `store.touch` +
  `contest_devices` update + process ka cache `(attempt → exam definition, deadline, state)`, extend/pause/submit/void
  par hataya; poora `#context` har 8ve beat par ya state badalne par. ExamService ka `loadExam` contest exams ke liye
  process me cache (exam frozen hai). C1b ke test me budget: 2,000 beats/15 s par DB queries ≤ 3/beat.
- **`contest-board.ts`**: `icpcBoard`, `ioiBoard`, `rank`, `BoardCache` (§5.8).
- **`contest-lock.ts` `SessionLock`**: `claim`, `check(claims, deviceHeader, ip, userAgent)` (`requireAttempt` ka
  hook; registration `disqualified` = 403; §5.9).
- **`contest-eye.ts` `EyeLinks`**: code (HMAC, `candidate-report.ts` `ReportLinks` jaisa; manual code me org ka
  4-akshar prefix), `EyeTokens` (JWT, audience `parikshaa-eye`), `claim`, `confirm`, `revoke`, `photo`, `events`.
- **`contest-similarity.ts`**: `contestPairs(submissions, starter)` (§5.11).
- **`integrity.ts` `IntegrityService`**: `evaluate(orgId, attemptId)` (rules, `proctor_event_counts` se), `openManual`,
  `cases`, `get`, `decide`, `countersign(agree)`, `notify` (`Mailer` se email; `markNotified`), `decideAppeal`,
  `forLearner`, `appeal` (late bhi), `evidenceImage`.
- **`contest-sweep.ts` `ContestSweep.tick()`** (har 15 s, `pg_try_advisory_lock` se ek hi process): lobby kholna;
  `scheduled → live` (T par); `live → ended` (**sabse aakhri attempt deadline** ke baad, extension samet; har attempt
  `closeIfExpired`); `ended → reviewing` (unfreeze ka hisaab, similarity + `IntegrityService.evaluate` sab attempts
  par); pending submissions ka rejudge; **server ke sanket** (client ke bina): beat ka gap > 45 s → `offline`
  `source = 'server'` (`detail.gapMs`; offline rule isi ko ginta, client ka `awayMs` nahi), `third_eye_lost` (60 s
  bina phone photo), `camera_off` (3 interval bina webcam photo), `screen_missing` (screenShare chalu par 3 interval
  bina `screen` photo), beats me 2 min tak `face` status na aaye (faceCheck chalu) → `face_check_unavailable`, lagaataar
  3 webcam photo ka same sha256 → `frozen_camera`, `code_timeline` me 1 s me ≥ 80 akshar bina paste op → `typing_burst`;
  integrity notice ke email (`unnotified`), appeal deadlines → `IntegrityStore.finalise`, `expireOpen`; erased
  learners ke contest attempts (§7.5); export expiry.
- **`service.ts` (ExamService) badlav**: options `{ judge?: JudgeQueue; tests?: TestSets; counters?: CodeCounterStore;
  contestClock? }`; `#run(question, answer, tests, ownInput, orgId, lane, key)`; `judgeSubmission(access, questionId,
  answer)` (andar ka, sirf `ContestService` bulata; har test ka status/samay/memory deta). **Contest mode attempt par**
  purane `runCode`, `submitCode`, `submitAnswer`, `askAssistant`, `codeSubmissions`, probe/section methods
  `AttemptError("use_contest_route")` (409), questionId dekhne se pehle. Start (`contestClock().revealAt`) se pehle
  `candidateState` me `questions: []`, `saveDraft`/timeline 403 `contest_not_started` (id ki jaanch se pehle). Pause
  me `AttemptError("contest_paused")` (423). `createContestExam(orgId, exam, by)` aur `updateContestExam` (system;
  `ContestService` apni permission pehle jaanchta). **Ek guard `refuseIfContest(exam)` (409 `managed_by_contest`)**:
  `createExam`/`PUT /exams/:id`, delete/archive, `reopen`/`extendOpen`/`extendTime`/`voidAttempt` (exam-side
  routes se 409; `ContestLiveService` inhe `{ viaContest: true }` option ke saath bulata, apni permission pehle jaanch
  kar), `grade`/`gradeSubmitted`. `grade()` me "tests se" ka faisla `hasTests()` (core
  `code.ts:68`, storedTests samet) se, `q.tests` se nahi (`service.ts:1589`): warna storedTests wala code rubric model
  par jaata. `listExams` default `mode = "exam"` (contest exam list me nahi).
- **`invitation-service.ts`**: naye `inviteSystem(orgId, examId, draft)` (actor ke bina; `candidateRef =
  "learner:<id>"`, email aur naam learner ke; **koi channel nahi**, isliye koi message/reminder nahi) aur
  `setWindowSystem(orgId, examId, window)` (purane `setWindow` ka logic, `exam:write` ke bina, `notify: false`,
  reminders nahi; extend/pause/postpone isi se). Wahi guard `setWindow`, `importCandidates`, `inviteOne`,
  `inviteMany`, `links`, `resend`, `revoke` par (409). `redeem` contest invitation ko 409 `use_contest_entry` deta jab
  tak `viaContest` na ho (open `/invitations/redeem` se registration/late entry/disqualified jaanch nahi bachti).
  Options ka `notice` ab `(orgId, exam) => Promise<Notice | null>`: contest exam par `contestNoticeOf(settings,
  policy)`, aur org ki settings na hon to contest exam par `null` nahi, 403 `privacy_notice_missing`. Consent ka
  `noticeHash` bhi milaaya jaata (sirf version nahi).
- **`results.ts`**: `release` (aur results email) contest exam par 409 (nateeja `ContestService.publishResults` se).
- **`lab.ts`**: `setSystem(orgId, examId, settings, by, ip)` (system, "aapka apna address" jaanch ke saath); route
  permission `ContestService` jaanchta (draft me `content:edit`, scheduled ke baad `content:publish`).
- **`proxy.ts`**: `check`/`checkAll` (photo AI compare) contest exam par 409 `not_for_contests` (photos AI ko nahi;
  identity insaan dekhta).
- **`judge-queue.ts`**: `run(request, lane, key?)`: contest lane me `key` (attemptId) ke hisaab se round robin, har key
  ka ek hi program ek waqt me; practice contest ke purane callers bina key ke (aaj jaisa).
- **`proctoring.ts`**: `EVENT_NEEDS` naye kinds: `tab_visible`, `blur`, `focus`, `copy_blocked`, `paste_blocked`,
  `large_paste`, `drop_blocked` → `browserEvents`; `fullscreen_return`, `resize` → `browserEvents ||
  fullscreen?.enforce`; `right_click`, `print_screen`, `key_blocked`, `devtools_key` → `blockKeys`; `devtools` →
  `devtools`; `no_face`, `many_faces`, `face_turned`, `face_back`, `camera_blocked`, `face_check_unavailable` →
  `faceCheck`; `virtual_camera` → koi bhi camera (`identity` ya `snapshotEverySeconds`); `offline`, `online`,
  `warning_ack` → hamesha; `auto_submit` → `fullscreen?.autoSubmitAfter != null`. `SERVER_ONLY` set (page inhe nahi
  bhej sakta, 400): `session_takeover`, `device_changed`, `device_cloned`, `network_changed`, `third_eye_paired`,
  `third_eye_lost`, `third_eye_back`, `screen_missing`, `frozen_camera`, `late_entry`, `typing_burst`, `code_run`.
  `at` = server ka samay; client ka `clientAt` detail me. Har event `proctor_event_counts` badhata (cap ke baad bhi).
  Saath me `screenSnapshot`, media caps (§5.3), `detail` ki jaanch (flat object, ≤ 8 keys, string ≤ 80). Har run par
  ek `code_run` (letter, bhasha, ok/compile error; input nahi).
- **`privacy.ts`**: naya `contestNoticeOf(settings, policy)` (purane method `PrivacyService.noticeFor(orgId)` se alag
  naam; §7.3), retention + erasure (§7.4–7.5).
- **`store/src/ledger-store.ts`**: `erase` me nayi tables bhi (contest_devices, contest_eye_links, contest_warnings,
  contest_clarifications, proctor_event_counts delete; registration `display_name` blank) usi transaction me (C1c).

### 5.5 Judge ka raasta

1. **Tests:** contest submit → `judgeSubmission` → `question.storedTests` ho to `TestSets.testsOf(orgId, question)`
   (sha256/bytes/count/hidden jaanch ke saath; `TestsUnavailable` = `judge_error`, rejudge line me), warna
   `question.tests`. Run sirf samples: `storedTests.samples` (row me hi, storage nahi padhta) ya apna input. Purane
   `/attempts/me/run` aur `/code/submit` contest attempt par 409 `use_contest_route` (§5.2).
2. **Lane aur nyaay:** `exam.policy.mode === "contest"` → `JudgeQueue.run(request, "contest", attemptId)`. Contest
   lane ke andar **attempt-wise round robin** (har attempt ki apni chhoti line, baari-baari), aur ek attempt ka ek hi
   program ek waqt me (DB me `contest_submissions_one_pending`; doosra Submit 409 `judging`). Practice ka hissa
   wahi (`CONTEST_SHARE`). Baaki exams aaj ki tarah seedhe runner (hiring ka behaviour nahi badalta). `JudgeBusy` par
   answer pehle hi ledger me commit (time wahi gina jaata), row `verdict = 'pending'`, client ko `queued: true`
   ("Judge vyast: submission line me, samay abhi ka gina gaya"); sweeper 10 s me dobara.
3. **Jaldi rukna (runner, C1a):** runner request me naya optional `stop` (`runner/src/server.ts` zod +
   `execute.ts:781` loop): `{ afterFailures?: number; groups?: { from; to }[]; wallMs?: number }`. ICPC aur
   `first_failure`: pehle fail par ruk (`afterFailures: 1`). IOI groups: group ka pehla fail us group ke baaki tests
   chhod kar agle group par. Har submission ka kul test samay `wallMs` (default `min(60 s, 2 × tests × timeMs)`); dusre
   TLE ke baad baaki tests nahi. Na chale tests ka verdict nahi; row `stopped_early = true`. Poore set ka
   jawab chahiye to staff "full rejudge" (route 9, low priority). Saath me har attempt ka runner budget
   (`CONTEST_RUNNER_BUDGET_MS`, §5.3). Nateeja: ek `sleep(∞)` submit ab ~2 × timeMs + compile leta, 100 × 3 s nahi.
4. **Time limit:** wave-3 seam ka helper `limitsFor(question, language)` (core; `timeMsByLanguage[language] ??
   timeMs`) `#run` me. Agar seam ne `service.ts` me pehle hi laga diya to C1a sirf test jodta. Runner ka zod
   (`runner/src/server.ts:36`) `timeMsByLanguage` hata deta, isliye ek hi `timeMs` bheja jaata.
5. **Counters:** contest mode me `CodeCounterStore.bump` (DB) `#runs`/`#submits` Maps ki jagah; baaki exams Map par.
6. **Feedback (hidden tests se kuch nahi nikalta):** `first_failure` → verdict + `firstFailed` (sirf number);
   `all_verdicts` → har test ka sirf status akshar (`statuses`); `samples_only` → sirf visible tests, verdict aur score bhi (`samples_passed`), aur board contest khatam hone tak ruka. Hidden test ka
   input, output, stdout, stderr **aur** us test ka `timeMs`/`memoryKb` kabhi nahi (program input ke hisaab se memory
   le ya ruke to purane `submitCode` ke per-test time/memory se ~15 bit/test nikal sakte the, `service.ts:978`). Max
   time/memory sirf accepted submission par, `samples_only` me kabhi nahi (2 Jan 2027; pehle 100 ms aur 4 MB ke khaane the). Staff ko poora (`times_ms`, `max_*`).
7. **IOI groups:** `groups` me range (`from`–`to`) poori pass → group ke points; groups na hon → `points × weighted
   passed/total` (purana `scoreTests`; yahan `afterFailures` nahi lagta, sirf `wallMs`).
8. **Row:** submit ke baad `contest_submissions` me `verdicts` (chale tests ke akshar), `times_ms`, `max_*`,
   `first_failed`, `score`, `runner_ms`, `stopped_early`, `after_end`; board cache ka version badhta.

### 5.6 Pause aur extend

Poora contest pause: `contest_pauses` row (attempt NULL), `exam_contests.paused_at`; run/submit 423
`contest_paused`, client `PausedOverlay`. Start se pehle ka pause problems bhi chhupata (`contestClock().paused`),
isliye T par pause chalu ho to problems nahi khulte. Resume par ruka hua samay `d`: `ends_at += d`, exam window
`closesAt += d`, har khule attempt ko `ExamService.extendOpen` (system raasta, ledger `time_extended`). Ek candidate
ka pause: wahi, sirf `extendTime` us attempt par. ICPC minute contest ke start se, poore-contest ke pause ghata kar
(`minutesAt(at) = (at − start − pausedBefore(at)) / 60_000`); ek candidate ka pause uske minute nahi badalta (use sirf
samay wapas milta). Extend (`+N`): wahi `ends_at`/window/`extendOpen`.

**`ends_at` ke baad likhna:** `deadlineOf` hard close ke upar extra time jodta (`service.ts:1906`), isliye ek candidate
ka pause/extend use contest ke end ke baad likhne deta. Niyam: (1) ek candidate ka naya deadline `ends_at` ke paar sirf
`content:publish` + 2FA (insaan, wajah) se; invigilator ka `attempt:extend` `ends_at` tak hi. (2) Contest `ended` (aur
unfreeze, similarity, integrity) sirf aakhri khule attempt ke deadline ke baad (§5.4 sweep). (3) `ends_at` ke baad ke
submissions `after_end = true`: staff board par nishaan, similarity me pehle (khatam kar chuke log code baant sakte).

### 5.7 Lobby aur reveal

Window `opensAt = starts_at − lobby_minutes`: lobby me `enter` attempt banata (consent, camera, identity, phone pehle
ho jaate). Start ka **ek hi sach** `exam_contests.starts_at` (`contestClock`, §4.2): isse pehle `GET /attempts/me` me
`questions: []`, `GET /attempts/me/contest` me sirf letters + points, aur questionId lene wala har `/attempts/me/*`
route ek jaisa 403 `contest_not_started` (id sahi ho ya galat: "unknown_question" se oracle nahi). Question ids
random (`q_…`), slug nahi (`content-publish.ts:289` me Learn ke ids slug hote: lobby ke 30 min me slugs guess karke
problem pehchaana ja sakta tha). Problems lobby khulte hi lock (exam frozen jab koi attempt ho); start aage karna ho to
**postpone** (#80): `starts_at`, `ends_at`, window aage, lobby wale attempts ko `extendOpen`, registrants ko email.
Late entry: `starts_at + late_entry_minutes` (default 15, max 60) ke baad naya `enter` 403 `late_entry_closed`;
`starts_at` ke baad ka har pehla enter `late_entry` event (pehle aaye logon se statement le kar der se aane wala
saathi: reviewer dekhe). Pehle se bana attempt resume ho sakta. End sabke liye ek: `hardClose` (`deadlineOf`).

### 5.8 Scoreboard (`contest-board.ts`)

- **Input:** `ContestStore.boardRows` = `(attempt_id, letter, seq, at, verdict, score, verdicts)` jahan `voided_at IS
  NULL`, attempt void nahi, registration `disqualified` nahi (staff board par grey + wajah; public se bahar).
- **ICPC:** har (attempt, letter): pehla `accepted` → `solvedAt = floor(minutesAt(at))`; usse pehle ke
  `wrong_answer|time_limit|memory_limit|runtime_error` = `wrong` (`compile_error`, `judge_error`, `pending` nahi
  gine). `penalty = Σ solved (solvedAt + penalty_minutes × wrong)`. Kram: solved ↓, penalty ↑, aakhri AC ka minute ↑;
  teeno barabar = ek hi rank (agla rank chhoot ke, `1, 2, 2, 4`).
- **IOI:** har letter: groups ho to har group ka max (kisi bhi submission me poora pass), na ho to submissions ka max
  `score`; `total = Σ − wrong_penalty_points × (best tak ke galat)`. Kram: total ↓, jis minute total bana ↑, kam
  submissions ↑; barabar = ek rank.
- **Freeze:** `freeze_minutes > 0` aur `at ≥ ends_at − freeze`: public/attempt board par doosron ke us waqt ke
  submissions `?` (ICPC: "+? (2)", IOI: purana score + "?"). Apni row hamesha live (USER-FLOWS F13), `samples_only` chhod kar: usme poora board khatam hone tak ruka. Staff board
  kabhi frozen nahi. `results = 'after_review'` me end ke baad bhi frozen rehta jab tak `publishResults`.
- **Cache:** har contest ke do view (public frozen, staff) process me; key = (contest, max seq, freeze/paused flag);
  5 s se zyada purana nahi (practice ke `BOARD_KEEP_MS` jaisa). 2,000 attempts × 26 problems < 50 ms (test).
  Public page 100 rows + apni row + ±5 padosi; `boardVersion` beat me, client tabhi refetch karta.
- **Naam:** registration ka `display_name` (public, contest me unique, §2.1); staff ko asli naam + email bhi.
- **Unrated** (`rated = false`) contest ke board par "Unrated" badge; uske cases bhi public record me nahi.

### 5.9 Session lock (`contest-lock.ts`)

1. Client har contest tab me `crypto.randomUUID()` banata, `sessionStorage` `parikshaa.contest.<slug>.device`.
   Server sirf `sha256` rakhta.
2. `enter`: `ContestStore.claimDevice(attempt, device, takeover)`. Koi aur `active` device jiska `last_seen_at`
   `LOCK_STALE_MS` (45 s = 3 beat) ke andar → 409 `device_in_use` `{ since, lastSeenAt, sameNetwork }`. Client
   pooche "Is device par laao?" → `takeover: true` → purana `superseded`, naya `active`, server event
   `session_takeover` `{ sameNetwork, uaChanged }`. Purana stale ho → chupchap badlav + `device_changed`.
3. Har `/attempts/me/*` request: `server.ts` `requireAttempt` me lab check ke baad naya hook
   `options.sessionLock?.check(claims, request.headers["x-parikshaa-device"], request.ip, request.headers["user-agent"])`.
   Contest attempt na ho → turant theek (exam ids ka 60 s cache). Registration `disqualified` → 403 `disqualified`.
   Device active nahi → 409 `session_superseded` → client `SupersededScreen`. Active device ka cache har process me 5 s
   (DB sach): do process ke beech ≤ 5 s ki khidki, test me likhi.
4. Har request par `ContestStore.noteOrigin`: IP HMAC + UA hash pichli request se alag → `switches` +1. Ek beat
   khidki (15 s) me ek hi device id ka IP ya UA aage-peeche badalna (A → B → A) → server event `device_cloned`
   (`sessions` rule, high). Sirf ek baar badla → `network_changed` (sirf sanket; mobile hotspot aam hai).
5. **Ye kya rokta, kya nahi (seedha):** galti se ya aam taur par doosre tab/device me kholna **rukta** (409). Attempt
   token (bearer JWT, TTL window + lambai + 1 h, `invitation-service.ts:419`) aur device id dono copy karke doosre device
   ya `curl` se chalana **rukta nahi**: alag network/browser ho to `device_cloned` se **pakda** jaata; usi Wi-Fi aur
   usi browser version par **pata nahi chalta**. Aisa doosra device `GET /attempts/me/contest` se statement JSON me padh
   kar AI ko de sakta, jise camera/screen nahi dekhte: ye §7.1 me bacha khatra hai.
6. Exam jo contest nahi, unpar koi badlav nahi.

### 5.10 Integrity: rules aur case ka safar

**Rules** (`core/src/integrity.ts` `INTEGRITY_RULES`; HV §6 ki thresholds se mel), `ended` par aur har 5 min live.
Ginti `proctor_event_counts` se (cap ke baad bhi sahi), samay server ka:

| Kind | Rule (attempt me) | Severity |
|---|---|---|
| `tab_switches` | `tab_hidden` + 2 s se lambe `blur` > 5 / > 15 | warn / high |
| `fullscreen_exits` | `countedExit` (expected wale nahi) > 3 / `autoSubmitAfter` tak pahunche | warn / high |
| `paste_outside` | `paste_blocked` ≥ 3, ya record mode me `large_paste` ≥ 1 | warn |
| `typing` | `typing_burst` ≥ 2 (1 s me ≥ 80 akshar bina paste: extension/automation ka sanket) | warn |
| `devtools` | `devtools` ≥ 1 ya `devtools_key` ≥ 3 | warn |
| `no_face` | kul > 60 s / > 5 min | warn / high |
| `many_faces` | ≥ 1 (photo ke saath) | high |
| `face_turned` | kul > 3 min | warn |
| `face_check` | `face_check_unavailable` (client ya server) kul > 2 min jab `faceCheck` chalu | warn |
| `camera` | `virtual_camera` ≥ 1 ya `frozen_camera` ≥ 1 / `camera_off` + `camera_blocked` kul > 2 min | high / warn |
| `screen_share` | `screen_share_off` ya `screen_missing` ≥ 1 / kul > 2 min | warn / high |
| `second_screen` | ≥ 1 | high |
| `voice` | ≥ 3 | warn |
| `sessions` | `device_cloned` ≥ 1 / `session_takeover` ≥ 2, ya `device_changed` + `network_changed` saath | high / warn |
| `third_eye` | `third_eye_lost` kul > 3 min | warn |
| `offline` | server ke `offline` (beat gap) kul > 5 min | warn |
| `late_entry` | `late_entry` + kisi pehle aaye ke saath wahi network/similarity | warn |
| `identity` | identity person ne `rejected` kiya, ya maanga tha aur nahi diya | high |
| `proxy` | `ProxyService` report: wahi photo doosre attempt me (high); wahi IP + browser doosri registration par **sirf kisi aur sanket ke saath** (warn; hostel/college NAT me sab ek jaise dikhte) | high / warn |
| `similarity` | sirf reviewer ke "Open case" se (jodi par), dono taraf alag case | high |
| `manual` | invigilator ka observation | warn |

Case me `evidence` = `[{ type: "event" | "media" | "pair" | "submission" | "note", id, at }]`; rule ke kinds ke
events + unke aas-paas (±2 min, **server samay** se) ki photos apne aap. `IntegrityStore.open` sirf **khule** case me
saboot jodta; us kind ka case decide ho chuka ho to naya saboot naya `round` kholta (warn case minute 20 par clear,
minute 90 par high = round 2); decided case kabhi chupchap nahi badalta.

**Safar:** `open` → reviewer `clear` (band; learner ko kabhi nahi dikhta) ya `confirm` (wajah) → **doosra** reviewer
`countersign`: **sahmat** → `IntegrityService.notify` learner ko email (`Mailer`; na ho to learner ka pehla view #64);
`notified_at` likha jaata aur `appeal_deadline = notified_at + appeal_days`; **asahmat** → case wapas `open`, dono
faisle `history` me, teesra reviewer dekhe. Email 3 baar fail aur learner ne dekha nahi → staff queue me "notice nahi
pahunchi". Appeal na aaye to deadline par `final_at` (sirf `notified_at` wale); appeal aaye (deadline ke baad bhi,
`late` + wajah, reviewer maane ya na maane) to `appealed` → teesra insaan (na decider, na countersigner) `upheld` ya
`overturned` (`final_at`). `publicEligible = final_at IS NOT NULL AND notified_at IS NOT NULL AND countersigned_at IS
NOT NULL AND state IN ('confirmed','upheld') AND contest rated`. Khula case `evidence_until` (contest `ends_at` + 180
din) tak decide na ho → system `cleared` (kabhi public nahi), photos retention ke hisaab se. Public score page baad ka
tukda isi ko padhega. Result page par open cases ki sirf ginti ("1 cheez review me"), detail nahi.

### 5.11 Contest-wide similarity (`contest-similarity.ts`)

Har letter, har bhasha: har attempt ka aakhri accepted (na ho to aakhri) submission + har `accepted` submission;
`after_end` wale pehle. `fingerprintsOf` (core, K 5, W 4) − starter ke prints − **aam prints** (jo ≥ 5% submissions me
hon: fast-IO templates, `#include` blocks). Inverted index (print → submissions) se sirf wahi jodiyan jo kam se kam
`MIN_FINGERPRINTS` share karein; `similarity = shared / min(size)`; ≥ `REPORT_AT` (0.7) → `contest_similarity`
(purane faisle bache rehte). **Probe jodi** (`kind = 'probe'`): ek attempt ke aakhri 3 `wrong_answer` submissions ka
kisi doosre ke `accepted` se mel, jahan WA pehle aaya (alt account se galat jawab aazma kar, main account se saaf AC;
alt account ki penalty kisi ko nahi lagti). 2,000 submissions/letter: O(n · k) ke paas, test me < 2 s. Side-by-side:
dono code + shared token ranges highlight. Faisle (`integrity:decide`): `cleared`, `void_a`/`void_b`/`void_both`
(`voidSubmission` + board dobara), `case` (dono ke `similarity` case). Results publish se pehle har `pending` jodi
par faisla zaroori. Bacha khatra: ek bhasha se doosri me anuvaad (C++ → Java) nahi pakadta; "idea" share karna nahi
pakadta.

### 5.12 Exports (`contest-export.ts`, `contest-report.ts`, `contest-csv.ts`)

- **Turant (stream):** CSV `results-routes.ts` jaisa (BOM, `csvCell` formula se bachav, IST), XLSX `xlsx()`.
- **Candidate report PDF** (`contest-report.ts`, `pdf.ts` me naya `Page.image(x, top, w, h, jpeg)` DCTDecode;
  PNG ID photo par "ZIP me dekho" box): page 1 pehchaan (selfie + ID, account ka naam, decision, device, asli IP +
  browser (sealed se khol kar), registration, system check), page 2 photos ki patti (webcam, screen, phone; har ek ke neeche IST samay; zyada ho to har 10 min ki
  ek + har event wali), page 3+ event timeline (samay, kind, source, detail), har submission (letter, samay, bhasha,
  verdict, har test ka akshar + samay, code monospace wrap), similarity jodiyan, integrity cases + faisle + appeal.
  Seema 10 MB; zyada ho to "Baaki ZIP me".
- **Pehle contest ke liye kaafi (C5a):** sab CSV/XLSX, candidate PDF, aur `code`/`data` ZIP **turant stream** (request
  par, job ke bina; ≤ 200 MB, warna 409 `use_export_job`). Photos wala bada job (C5b) pehle contest ke raaste par nahi.
- **ZIP job (C5b):** `POST …/exports` → `contest_export_jobs` → worker: `fflate` `Zip` streaming (`ZipPassThrough` JPEG ke
  liye, `ZipDeflate` text ke liye) → har 1 MiB par AES-256-GCM (export ki apni key, `DataKeys` KEK se wrapped, AAD =
  job id + chunk number) → temp file (`EXPORT_TMP_DIR`) → bucket `exports/<org>/<contest>/<job>-partN.bin`
  (`storage.ts` me streamed `putStream`, 6 MB tukde) → temp delete → `ready`, `expires_at = +7 din`. Part ≤ 2 GiB
  plaintext (fflate har file 4 GB tak, archive ZIP64 likhta nahi); `parts` ≤ 50; photos candidates ke kram se baante.
  Andaaza pehle: `proctor_media.bytes` ka jod.
- **Layout:**

```text
contest-<slug>-<kind>-part1.zip
  README.txt                 kya andar hai, samay IST, hash ka niyam
  manifest.json              job, contest, kab, kisne, ginti, har file ka sha256
  scoreboard.csv  scoreboard-frozen.csv  registrations.csv  submissions.csv  events.csv  runs.csv
  similarity.csv  integrity-cases.csv  appeals.csv  audit.csv  devices.csv (asli IP + browser)  warnings.csv
  pauses.csv  announcements.csv  clarifications.csv
  candidates/<attemptId>__<naam-slug>/      naam-slug = display_name se [a-z0-9-], ≤ 30; path kabhi user text se seedha nahi
    report.pdf  events.csv
    identity/selfie.jpg  identity/id.jpg     (id.jpg sirf "ID photos bhi" tick + wajah par)
    webcam/<IST>.jpg  screen/<IST>.jpg  phone/<IST>.jpg  room/<n>.jpg
    code/<letter>/<n>-<verdict>-<IST>.<ext>
    playback/<letter>.json   (core `replay` se ops)
```

  Kinds: `everything`, `code` (code + submissions + playback + CSVs; chhota), `media` (sirf photos, parts), `data`
  (sirf CSVs), `candidate` (ek candidate ka sab). Har path segment `attemptId`, letter, ginti, IST samay aur
  `[a-z0-9-]` slug se bana (zip-slip, `CON`, `../`, RTL wale naam ka koi raasta nahi); manifest me asli display_name
  text ke roop me. README ki pehli line: "Is ZIP ki copy aapki zimmedaari hai: Parikshaa ise mita nahi sakta. Candidate
  ke erasure par ise bhi mitaayein."
- **Link:** `POST …/link` → token = base64url(payload `{ job, user, exp }`) + HMAC-SHA256 (`EXPORT_LINK_SECRET`),
  15 min. `GET /exports/:token` har baar: user dobara load (abhi bhi `contest:export_evidence` + 2FA), job dobara
  (`ready`, revoked/expired nahi), `ExportJobStore.takeDownload` (≤ 3); phir bucket se padh kar chunk-by-chunk decrypt
  karke stream; har download audit. Range nahi (pehla roop). App URL log nahi karta (`server.ts:472`), par link browser
  history/forward me ja sakta: isliye chhoti umar + ginti + dobara jaanch.
- **Erasure:** kisi attempt ka erasure → us contest ki sab `ready` jobs `revoked` + object delete (unme uska data tha).
  Pehle download ho chuki copies Parikshaa ke haath me nahi (README aur A9 par likha).

## 6. Web proctoring client

Detectors naye folder `packages/web/src/proctor/*` me (exam ke `proctoring.ts` ko nahi chhoote; baad me hiring exams
bhi le sakte). `useStrictProctoring(transport, policy, phase)` sab jodta; `transport` C0b ka interface
`ProctorTransport` (`proctor/transport.ts`: `events`, `snapshot`, `screenSnapshot`, `beat`), jise C3 contest client se
bharta.

### 6.1 Presets (`core/src/contest.ts` `PROCTORING_PRESETS`; har field wizard me badla ja sakta)

| Field | Standard | Strict (default) | Maximum |
|---|---|---|---|
| `identity` (selfie + photo ID) | ✗ | ✓ | ✓ |
| `snapshotEverySeconds` (webcam) | `null` | 60 | 30 |
| `faceCheck` | ✗ | ✓ | ✓ |
| `fullscreen.enforce` | ✓ | ✓ | ✓ |
| `fullscreen.autoSubmitAfter` | `null` | `null` | 5 |
| `browserEvents` (tab, blur, copy/paste ka record) | ✓ | ✓ | ✓ |
| `clipboard` | `record` (+ bada paste sanket) | `block_outside` | `block_outside` |
| `blockKeys` | ✓ | ✓ | ✓ |
| `devtools` | ✓ | ✓ | ✓ |
| `screenShare` (poori screen) | ✗ | ✓ | ✓ |
| `screenSnapshotEverySeconds` | — | 120 | 60 |
| `singleScreen` | — | `flag` | `require` |
| `audio` (awaaz ki loudness) | ✗ | ✓ | ✓ |
| `singleDevice` | ✓ | ✓ | ✓ |
| `thirdEye` | `null` | `null` | `{ everySeconds: 30 }` |
| Lab networks (`LabService`) | khaali | khaali | khaali (admin bhare) |

**Classroom** (16 Dec, owner): ek kamre me baithe students, camera/mic nahi. `identity`, webcam, face, audio,
screen share sab ✗; `fullscreen { enforce, autoSubmitAfter: 3 }`, `clipboard: block_outside`, `blockKeys`, `devtools`,
`singleDevice` ✓; naye fields: `tabSwitchAutoSubmitAfter: 3` (server `tab_hidden` ginta, limit par auto-submit,
`auto_submit { reason: "tab_switches" }`), `startPin: true` (pehli entry par invigilator ki screen ka 6-digit PIN,
`GET /contests/{id}/start-pin`, secret + contest id ka HMAC, policy me kabhi nahi), `shuffle: true` (har attempt ke MCQ
apne order me, `resolvePaper`, attempt se seeded; sirf MCQ sawal; options ka shuffle har sawal ki apni setting `shuffleOptions` se, default on, `shuffledOrder` attempt+sawal se seeded; candidate ko sawal wahi order me dikhte jo attempt ke `attempt_started` me record hai; code problems
ka order nahi badalta, isliye candidate notice me shuffle line sirf MCQ wale contest me aati hai). Wizard "Add this room's network" se lab network bharta. Custom me
ye teeno bhi alag toggle hain. Preset naam migration 0106 se DB check me. Reference solution ab schedule ki shart
nahi: tests wala problem kaafi (`problems_tested`); "Try a solution" optional.

IP + device record hamesha (koi toggle nahi): HMAC/hash (lock aur rules ke liye) **aur** contest attempts me asli IP +
User-Agent string, attempt ki data key se sealed (`contest_devices.origin_sealed`), taaki admin "har detail" dekh aur
download kar sake (owner ki maang; `attempt:review` / `contest:export_evidence` ko hi; attempt ke saath erase). Owner se
pakka karna hai (§10). Canvas/WebGL fingerprinting **nahi** (DPDP: kam se kam data).

### 6.2 Detectors

| Detector (file) | Kaise | Events (`detail`) | Threshold | Galat sanket se bachav |
|---|---|---|---|---|
| Full screen (`fullscreen.ts`) | Start button (gesture) par `requestFullscreen({ navigationUI: "hide" })`; Chromium me `navigator.keyboard.lock(["Escape"])` (ESC dabaye rakhna padta); `fullscreenchange` | `fullscreen_exit` `{ n, expected? }`, `fullscreen_return` `{ awayMs }`, `auto_submit` `{ reason: "fullscreen_exits", n }`, `resize` `{ w }` (full screen me split view) | `countedExit` wale exits; `autoSubmitAfter` par submit | screen share ka picker / permission prompt full screen gira dete: `expectExit(reason, 5 s)` us khidki ke exit par `detail.expected: true` (event jaata, ginti nahi; server aur rule bhi nahi ginte); iPhone par full screen API nahi = contest desktop-only |
| Focus (`focus.ts`) | `visibilitychange`, window `blur`/`focus` | `tab_hidden`/`tab_visible` `{ awayMs }`, `blur`/`focus` `{ awayMs }` | — | < 1.5 s ka blur event nahi, sirf beat ki ginti (share bar, OS popups); blur > 2 s par screen photo (saboot) |
| Clipboard (`clipboard.ts`) | workspace root par capture listeners (CodeMirror tak pahunchne se pehle `preventDefault` + `stopPropagation`; `CodeEditor` nahi badalta); page ke andar copy/cut ka sha256 registry (aakhri 20) | `paste` `{ chars, inside }`, `paste_blocked` `{ chars }`, `large_paste` `{ chars }` (≥ `LARGE_PASTE` 200, bahar ka), `copy_blocked`, `copy` `{ chars }`, `drop_blocked` | `block_outside`: registry me na ho to band | andar ka copy-paste chalta; sample ka "Copy" button registry me likhta (custom input me paste ho); IME/autocomplete paste nahi |
| Keys (`keys.ts`) | keydown capture; `contextmenu`; `beforeprint`; `@media print { .ct-hide-print { display: none } }` | `right_click` (10 s me ek), `print_screen` (keyup `PrintScreen`), `key_blocked` `{ key: "print" \| "save" \| "source" }`, `devtools_key` (F12, Ctrl/Cmd+Shift+I/J/C, Cmd+Opt+I) | — | OS ke screenshot (Win+Shift+S, Cmd+Shift+4) page ko dikhte hi nahi: likha hua bacha khatra |
| Devtools (`devtools.ts`) | full screen me har 2 s: `outerWidth − innerWidth` ya height > 160 (devicePixelRatio + `visualViewport.scale` se sudhaar) | `devtools` `{ how: "size", dw, dh }` | 2 jaanch lagaataar | sirf full screen me (side panels band); undocked devtools nahi pakadta → screen photo me dikhega; `debugger` trap nahi (page rokta, hostile) |
| Webcam (`camera.ts` purana) | har N s photo 320 px q0.6; event par turant ek (10 s me ek) | `camera_off`/`camera_on`, `camera_blocked` (10 s tak roshni < 0.08) | — | low light = `face_check_unavailable` nahi, threshold 0.4 |
| Virtual camera (`virtual-camera.ts`) | `track.label` me jaane-maane naam (OBS Virtual Camera, ManyCam, Snap Camera, XSplit, "Virtual") | `virtual_camera` `{ label }` | Maximum: start band | sirf sanket (naam badla ja sakta: likha hua bacha khatra) |
| Chehra (`face.ts`, lazy `face-model.ts`) | §6.4 model; webcam stream se 320×240 frame har 2.5 s (CPU backend par 5 s), `requestIdleCallback` me | `no_face` (10 s lagaataar), `face_back` `{ awayMs }`, `many_faces` `{ count }` (2 jaanch lagaataar, har chehra ≥ 6% frame), `face_turned` (yaw `|r| > 0.35`, 6 s), `face_check_unavailable` | upar | neeche keyboard dekhna aam: pitch nahi ginte, sirf yaw; deewar ki photo/poster: 6% area + 2 jaanch; har event ke saath ek webcam photo reviewer ke liye; frame kabhi nahi jaata |
| Screen photo (`screen-snapshots.ts`) | §6.5 | (media kind `screen`, trigger `interval` / `event:blur` / `event:second_screen` / `event:devtools`) | `screenSnapshotEverySeconds` | — |
| Screen share | `screen.ts` `shareScreen` (sirf `monitor`), `track.onended` | `screen_share_off`/`screen_share_on` | band = blocking overlay | — |
| Doosri screen | `extendedDisplay()`, `onDisplaysChange` (Chromium) | `second_screen` | `require`: start band + overlay | Firefox/Safari bata nahi sakte: bacha khatra |
| Awaaz (`voice.ts` purana) | loudness `VOICE_LEVEL` 0.06, 2.5 s, cooldown 60 s | `voice` | — | sirf loudness, koi audio nahi jaati |
| Device (`device.ts`) | `sessionStorage` id, header `x-parikshaa-device` | (server: `session_takeover`, `device_changed`, `device_cloned`, `network_changed`) | — | id copy karna rokta nahi, sirf pakadta (§5.9) |
| Beat + net (`beat.ts`, `event-queue.ts`) | §6.7 | `offline`/`online` `{ awayMs }` (client ka, sirf dikhane ko); asli `offline` server beat gap se | 45 s bina beat = away (wall) | rule server ke gap ko ginta, client ke `awayMs` ko nahi |
| Phone (`EyeApp.tsx`, `eye.ts`) | §6.6 | `third_eye_paired`/`lost`/`back` (server) | 60 s bina photo = lost | iPhone background me camera rukta: guide me "mat chhuo" |
| Code ki raftaar (server, `code_timeline`) | timeline ops (purana) par sweep | `typing_burst` `{ chars, ms }` | 1 s me ≥ 80 akshar bina paste op | IDE ka autocomplete/snippet contest editor me nahi; bracket auto-close chhota |

Events 50 ke batch me 5 s par (purana); `many_faces`, `devtools`, `screen_share_off`, `fullscreen_exit`,
`virtual_camera` turant. Har event ke saath client ka samay `clientAt`; server `at` apna receive samay rakhta (aaj ka
niyam, `proctoring.ts:181`), aur rules/evidence/kram isi se. **Ye sab client ki report hai:** badla hua browser ya
extension inhe dabaa sakta; isliye server ke apne sanket (§5.4 sweep: beat gap, photo cadence, screen photo ka na
aana, same photo, typing burst) alag se chalte. `pagehide` par `fetch(…, { keepalive: true })` (Authorization header ke saath;
`sendBeacon` header nahi bhej sakta).

### 6.3 Full screen overlay

Start (ya lobby ka "Full screen me jao") ek user gesture se. Bahar nikalte hi: event, `FullscreenOverlay` poore page
par, workspace `inert` + blur, statement ka DOM hata (screenshot me problem na aaye), timer chalta rehta. Ginti "2/5";
`autoSubmitAfter − 1` par laal "Agla exit = submit". Wapas button `requestFullscreen` (gesture). Nth counted exit par
client `POST /attempts/me/submit` + `auto_submit`; server bhi wahi `countedExit` (core, `detail.expected` wale nahi)
gin kar `≥ N` par attempt band karta (agar client na bheje: client hi event na bheje to server nahi jaanta, ye §7 me
likha). Har auto action audit (system). Galat auto-submit ka ilaaj insaan ke haath: invigilator `reopen` (#81, wajah,
grading se pehle).

### 6.4 Chehra jaanch ka model

- **Chuna:** npm `@vladmandic/face-api@1.7.15` (MIT; npm package ke andar `model/` me weights). Sirf
  `tiny_face_detector_model` (bin 193 KB, gzip 158 KB) + `face_landmark_68_tiny_model` (bin 77 KB, gzip 63 KB, yaw ke
  liye). JS: `dist/face-api.esm.js` (tfjs samet) gzip ~340 KB (8 Dec ko naapa).
- **Kyun MediaPipe nahi (F1 §6.1 se alag, naya Faisla):** `@mediapipe/tasks-vision` ka model (`.tflite`) npm me nahi
  aata (Google storage se laana padta) aur WASM ke liye CSP me `'wasm-unsafe-eval'` chahiye. face-api WebGL backend par
  chalta: bundle me `eval`/`new Function` nahi (grep kiya), WASM backend hum load nahi karte → **`script-src` nahi
  badalta**. WebGL na ho to tfjs `cpu` backend (5 s par). Accuracy kam lagi to MediaPipe par jaana ek adapter ka kaam
  (`face-model.ts` ke peeche `detect(frame) → { faces: [{ box, yaw }] }`).
- **Apne origin se:** `scripts/copy-face-model.mjs` (web `prebuild`) `node_modules/@vladmandic/face-api/model/` se
  4 files + LICENSE `packages/web/public/proctor-model/1.7.15/` me copy karta; `faceapi.nets.tinyFaceDetector.loadFromUri("/proctor-model/1.7.15")`.
  Koi third-party CDN nahi. Version folder me, isliye `cache-control: public, max-age=31536000, immutable`
  (`packages/api/src/vercel-output.ts` me `^/proctor-model/` ka route; ye file 3B bhi chhoota, isliye coordinator jodta).
- **Lazy:** `face-model.ts` sirf `faceCheck` par `import()` hota, aur **lobby me** load (start par kuch naya nahi
  aata). Chunk `face-model-*.js` (naam build se pakka). Agla sudhaar: `face-api.esm-nobundle.js` (23 KB) + `@tensorflow/tfjs-core` +
  `tfjs-backend-webgl` + `tfjs-converter` alag (tree-shake), ~200 KB ka andaaza.

### 6.5 Screen photo (getDisplayMedia stream se)

`screen.ts` ka `ScreenShare` naya `readonly stream: MediaStream` dikhata (aur doc comment badalta: ab Strict+ me
photo hoti). `screen-snapshots.ts`: `ImageCapture(track).grabFrame()` (Chromium), warna `<video>` → canvas; lambi
taraf max 1280 px, JPEG q0.5; 300 KB se bada to q0.35. Interval + blur > 2 s + `second_screen` + `devtools` par.
`frameRate: 1` (purana) CPU bachata. System check me preview "Ye dikhega" aur salaah "Niji cheezein band karo".
Tab hidden me timers throttle hote (≥ 1 s), stream chalta rehta: blur wali photo phir bhi.

### 6.6 Phone third eye (lane C7)

1. Lobby step 4: `POST /attempts/me/eye-link` → code (HMAC, 5 min, ek baar, sirf is attempt ka; DB me sha256) + QR
   (server ke `qrcode-generator` modules, web SVG banata; QR blur rehta jab tak candidate "Dikhao" na dabaye, taaki lab
   me padosi na scan kare) + haath se likhne ka code: org ka 4-akshar prefix + 10 akshar (~50 bit).
2. Phone `/eye/<code>` (`main.tsx` me naya `/eye/` branch → lazy `contest/EyeApp.tsx`) → `POST /eye/:code/claim`
   (phone ka device id; per IP 5/min, server par 50/s). Code ke andar hi org + link id (HMAC, invitation ke
   `InviteCodes` jaisa), isliye claim us org ke scope me hota. Jawab: `eyeToken` (JWT `parikshaa-eye`, attempt ke end +
   1 h tak; DB scope = us attempt ka candidate scope, isliye purani `proctor_media_candidate` INSERT policy chalti).
   Link `claimed` (code dobara nahi).
3. **Laptop par pakka karna:** laptop beat me `eye: "claimed"` + phone ka browser naam → "Phone joda: Chrome on
   Android, ye aapka?" → `POST /attempts/me/eye/confirm` `{ yes }`. Haan = `paired`, `third_eye_paired`; tabhi se phone ki
   photos ginti aur saboot me (pehle ki `pending`, confirm par judti, "nahi" par delete). Nahi = link `revoked`, naya
   code. Candidate kabhi bhi "Phone badlo" (`DELETE /attempts/me/eye`, audit + `third_eye_lost`) karke naya jod sakta:
   koi aur pehle claim kar le to victim phansta nahi.
4. Phone: piche ka camera, Wake Lock, guide, kamra scan (4 × `room`), phir har `everySeconds` (30) `phone` photo
   640 px q0.6. Phone sirf teen event bhej sakta (`camera_off`, `camera_on`, `tab_hidden`, sab `source = 'phone'`).
5. Laptop beat me `eye: "paired" | "lost" | "none"`; sweeper 60 s bina photo → `third_eye_lost` (source `server`),
   wapas → `third_eye_back`. Laptop par `EyeLostBanner`, wall par chip.
6. Phone ka net gaya: aakhri 5 photo memory me, wapas aate hi bhejta; `taken_at` server ka receive samay, phone ka
   samay sirf `clientAt` (pehle se khinchi photo par phone apna samay nahi chun sakta).

### 6.7 Offline aur reconnect

Beat har 15 s (`POST /attempts/me/contest/beat`). Do beat fail ya `navigator.onLine = false` → `OfflineBanner`; code
har badlav par `localStorage` (`drafts.ts` jaisa) me; Run/Submit "Net aane par"; events `localStorage`
`parikshaa.contest.<attempt>.events` (max 500) me, wapas aate hi `clientAt` ke saath. Server `at` apna receive samay
rakhta; `clientAt` aur `at` ka fark > 60 s = `detail.skew` (reviewer ko dikhe). Webcam/screen photos offline me aakhri
5 tak memory me. Samay chalta rehta (hard close); lamba net jaana invigilator ko wall par "offline" dikhta, woh
`extend` de sakta. Offline rule (> 5 min) **server ke beat gap** ko ginta (sweeper ka `offline` `source = 'server'`),
client ke `awayMs` ko nahi: client apna gap chhota nahi bata sakta.

### 6.8 Budgets aur CSP

| Chunk (gzip KB) | Budget | Kab load |
|---|---|---|
| `ContestApp-*.js` / `.css` | 30 / 5 | `/practice/<site>/contest*` |
| `ContestWorkspace-*.js` / `.css` (proctor/* isi me, static import) | 34 / 4 | lobby ke baad |
| `face-model-*.js` (+ agar Vite face-api ko alag kare to uska vendor chunk; naam build dekh kar) | 350 | sirf `faceCheck`, lobby me |
| `EyeApp-*.js` / `.css` | 10 / 2 | sirf phone |
| `CodeEditor-*.js` (purana) | 240 | workspace |
| Console `Contests-*.js` / `.css` | 30 / 5 | Contests section |
| Console `ContestLive-*.js`, `ContestReview-*.js`, `ContestWizard-*.js`, `ContestDownloads-*.js` | 16, 14, 16, 6 | apne tab par |
| Console `index-*.js` | 187 (purana; +≤ 1 KB: View, nav, `request`/`download`) | — |

`scripts/bundle-budget.mjs` us pattern par exit 1 karta jo kisi file se mel na khaaye (`:30`), isliye **C0b sirf apne
banaye chunks** (`Contests-*`, `ContestDownloads-*` placeholders, console index) ki lines jodta. Har lane apna chunk
aate hi PR note me coordinator se line maangti, naam asli Vite output dekh kar (lazy chunk ka naam import kiye gaye
module par: `face-model-*`, `proctor-*` nahi banta). Manifest test pattern ko pakka karta.

USER-FLOWS §3 "workspace JS < 450 KB editor ke baad" Strict me face chunk ke saath paar hota: chhoot (Faisla), kyunki
woh lobby me aata, start ke LCP raaste par nahi. Vite manifest test: `ContestWorkspace` me face chunk ka static import
nahi. **CSP:** `script-src` waisa hi (upar). `permissions-policy` (`page-headers.ts` `baseHeaders`) me
`display-capture=(self), fullscreen=(self), screen-wake-lock=(self), keyboard-map=(self)` jodna (camera/microphone
pehle se `self`). Agar kabhi MediaPipe: `pagePolicy` me sirf `/practice/*/contest/*` par `'wasm-unsafe-eval'`.

## 7. Security aur privacy

### 7.1 Threat model

| Cheat ka tareeka | Rokna | Pakadna | Bacha khatra |
|---|---|---|---|
| Doosri tab/app me jawab dhoondhna | Full screen ki zid + overlay; Strict me screen share | `tab_hidden`/`blur` + us pal ki screen photo | Standard me screen nahi dikhti (sirf event) |
| AI/web se paste | `block_outside` | `paste_blocked`, `large_paste`, `typing_burst`, playback me typing ki raftaar, similarity | Doosre device se dekh kar type karna |
| AI browser extension (page padh kar code daale, synthetic input se paste event ke bina, `getUserMedia`/`getDisplayMedia`/full screen ko nakli bana de) | — | `typing_burst` (server, code_timeline), screen photo me extension ka UI, similarity | **Bada**: extension page ke andar chalta; browser se rokna mumkin nahi; SEB extensions band karta |
| Screen capture se chhupne wale AI overlay (Cluely jaise) | — | hotkey/blur kabhi-kabhi | **Bada**: browser se pakadne ka daava nahi (LV "Nahi banayenge"); SEB/live interview hi |
| Doosra insaan kamre me | — | webcam + `many_faces` + awaaz + phone photo | Camera ke bahar se fusfusana / parchi |
| Phone haath me | — | `face_turned`, phone photo (desk) | Chhupa doosra phone; neeche dekhna aam hai isliye pitch nahi |
| Doosra laptop/tablet desk par | — | phone photo, webcam ka kona | Camera aur phone ke bahar |
| Doosri monitor | Maximum me start band (jo browser sach bataye) | `second_screen` (Chromium), poori screen share | Firefox/Safari; HDMI mirror/capture card; badla hua browser |
| Nakli camera (OBS, recorded video) | Maximum me start band (label se) | `virtual_camera` label, `frozen_camera` (same photo), reviewer | Label badla hua virtual camera; chalta video loop |
| Proxy (koi aur baithe, apne chehre + ID ke saath) | — | selfie + ID + **account ke naam se milaan** (rated contest me top N + high case walon ki identity review publish se pehle zaroori), `ProxyService` wahi photo | Hamshakl; nakli ID; top N ke bahar ka proxy review ke bina nikal sakta |
| Ek insaan do accounts | Ek learner ek registration | sirf jab wahi chehra do registrations me dikhe (reviewer; AI compare contest me band) ya IP + browser + koi aur sanket | **Bada**: alag device + alag network par do account nahi pakde jaate. Reference-face milaan (§10) owner ka sawaal |
| Alt account se probe (throwaway account WA se test samjhe, main account seedha AC) | — | similarity `probe` jodi (WA vs doosre ka AC) | Alag likha hua code; idea se probe |
| Do device par saath | Session lock: galti se / seedha khulna 409 | token + device id copy: `device_cloned` (IP/UA aage-peeche) | Same Wi-Fi + same browser version par copy nahi pakdi jaati; doosra device statement JSON padh kar AI ko de sakta |
| Contest ke dauraan code share (collusion) | — | contest-wide similarity, samay ka mel | Idea share; bhasha badal kar likhna |
| Extension wala ya pause wala candidate `ends_at` ke baad likhe, jab baaki code baant rahe | `ends_at` ke paar extension sirf `content:publish` + 2FA | `after_end` submissions similarity me pehle; `ended` aakhri deadline ke baad | Insaan ne extension diya to woh khidki rehti |
| Late entry: pehle aaye se statement le kar der se aana | late entry default 15 min | `late_entry` + similarity | 15 min ki khidki |
| Problem pehle leak | Start tak server kuch nahi deta (letters only, random ids, uniform 403); private pool | staff ke problem kholne ka audit | Staff ke andar se leak |
| Learn practice par wahi problem bina penalty submit karke AC copy | Rated contest me published ya practice contest wale problem refuse; wave 3 ke baad 3B guard (§8.4) | similarity (practice submission se bhi, baad me) | Unrated contest me ye khula (isliye unrated) |
| Hidden tests nikalna (program input print kare, ya input ke hisaab se memory/samay le) | Hidden ka input/output/stdout **aur per-test time/memory** kabhi nahi; max time/memory khaanon me; max 50 submit; ek waqt ek submit | reviewer: bade literal tables, input-hash switch (playback/code) | Verdict par binary search (~1 bit/submit; penalty aur seema se mehnga) |
| Client badal kar detectors band / nakli "sab theek" | — | server ke apne sanket: beat gap → `offline`, photo cadence → `camera_off`, `screen_missing`, `frozen_camera`, `face_check_unavailable` (status na aaye), `typing_burst`, `fullscreen` claim vs screen photo | **Bada**: badla hua browser nakli photos/events bhej sakta; live video/SEB hi |
| Devtools se page chhedna | keys band | size heuristic, `devtools_key` | Undocked devtools doosri screen par |
| Remote desktop (AnyDesk/TeamViewer) | — | screen photo me dikh sakta | Pakka nahi; SEB rokta |
| VM me browser | — | — | Nahi pakadta; SEB VM pakadta |
| Net kaat kar offline cheat | — | server beat gap (client ki baat nahi) + kul samay rule | Chhota gap |
| Client ki ghadi badalna / events ka samay peeche karna | Server ka samay hi deadline, event `at` aur photo `taken_at` (client ka sirf `clientAt`) | `detail.skew` | — |
| Phone link chheen kar kisi ko phansana | claim rate limit, lambe code me org prefix, QR blur, laptop par "ye aapka?" haan, "Phone badlo" | `third_eye_paired` audit | Candidate khud galat phone par "haan" kare |
| Judge par hamla (fork bomb, `sleep(∞)`, bahut saare dheemay submit) | runner sandbox (purana) + contest lane me attempt-wise round robin, ek waqt ek submit, pehle fail par rukna, per-submission `wallMs`, per-attempt runner budget | `judge_budget_spent` event, judge tab p95 | Bahut saare sybil accounts milkar line lambi kar sakte (har ek ka budget, capacity ki seema, registration verified email) |
| Staff ka photos ka galat istemal | role + 2FA exports, evidence export sirf owner/reviewer | har export/download audit, link har GET par dobara jaanch, max 3 download | Screen se photo khinchna; download ki copy Parikshaa ke bahar |
| Export ZIP me nakli naam se file path chhedna | path sirf attemptId + `[a-z0-9-]` slug | — | — |
| Galat flag public ho jaana | decide + countersign (asahmat ka raasta) + email notice + appeal + alag insaan; unrated public nahi | — | Reviewers ka ek jaisa jhukav |

**Live video (row 106) kya jodta:** lagaataar camera + screen + mic, photo ke beech ka sab; insaan live dekhta, turant
baat; recording appeal me saboot. **Safe Exam Browser (row 108) kya jodta:** doosre apps, screen capture tools, remote
desktop, VM, OS clipboard band; overlay AI tool bhi zyaadatar band. Par sirf Windows/macOS/iPad; Linux, Chromebook,
Android par nahi: isliye lab/college ke liye.

### 7.2 Seedha: kya rukta, kya pakda jaata, kya bachta

Sab "rukta" usi browser par jo sach bataye; badla hua browser ya extension in sab ko chakma de sakta.

- **Rukta (browser jitna rok sakta):** bahar ka paste, statement copy, right-click, drag-drop, print, devtools keys,
  galti se ya seedha doosre tab/device par saath kholna, start se pehle problems, hidden tests (aur unka time/memory),
  Maximum me doosri screen/nakli camera (label se) ke saath start.
- **Pakda jaata (sanket → case → insaan):** §6.2 ki saari list + server ke apne sanket (beat gap, photo cadence,
  screen photo na aana, same photo, typing burst, token copy) + similarity (copy aur probe) + proxy (wahi photo).
- **Bachta:** §7.1 ke "Bada" rows (AI extensions, chhupe overlay, badla hua browser, alag log alag accounts, VM).
  Owner aur learners ko kabhi "cheating impossible" nahi kehna; kehna "har koshish record hoti hai aur insaan dekhta
  hai".

### 7.3 DPDP notice ke badlav (`privacy.ts`)

`COLLECTED` (sab exams ka, hash me) waisa hi. Naya `contestNoticeOf(settings, policy)` (naam purane
`PrivacyService.noticeFor(orgId)` method se alag) = `noticeOf(settings)` + policy se bani lines `PROCTOR_LINES` (+
Hindi `PROCTOR_LINES_HI`), `PROCTOR_NOTICE_VERSION = 2` hash me. Jo policy me chalu, wahi line; isliye sahmati theek
usi ko commit karti jo bataya gaya. **Ye notice consent tak pahunche:** aaj `InvitationService.redeem` org ki notice
leta (`this.#notice(orgId)`, `invitation-service.ts:391`; `assemble.ts:232` → `privacy.noticeFor(orgId)`, jo settings
na hon to `null` deta, aur tab consent maanga hi nahi jaata). C1a: options ka `notice` → `(orgId, exam) =>
Promise<Notice | null>`; contest exam par `contestNoticeOf`; org ki settings na hon to contest `schedule` 409
`privacy_notice_missing` aur `enter` 403 wahi; consent body me `noticeHash` bhi, jo milna chahiye. Test: Strict
contest ke ledger `consent_given.noticeHash` = screen wali line samet notice ka hash.

`COLLECTED` ki line "nothing decides anything by itself" contest me poori sach nahi (auto-submit, Strict/Maximum me
nakli camera/doosri screen par start band), isliye contest notice me neeche ki "apne aap" lines usse aage likhi jaati,
aur pehli line "In this contest, these things happen by themselves:" se shuru. Photos AI ko **nahi** jaati: contest
exam par `ProxyService.check/checkAll` (AI photo compare) 409; identity insaan dekhta. Lines (English, jaisi
dikhengi):

| Kab | English | हिंदी |
|---|---|---|
| `screenShare` + photos | "Your whole screen, shared for the whole contest. A picture of it is taken every few minutes and when you leave this page. Close anything personal before you start." | "पूरी प्रतियोगिता के दौरान आपकी पूरी स्क्रीन साझा होगी। हर कुछ मिनट में, और जब आप यह पेज छोड़ें, उसकी एक तस्वीर ली जाती है। शुरू करने से पहले निजी चीज़ें बंद कर दें।" |
| `faceCheck` | "Your camera's picture is checked on your own device for no face, more than one face, or a face turned away. When it finds one, a camera photo is taken and kept for a reviewer, with what it found and when." | "आपके कैमरे की तस्वीर आपके अपने डिवाइस पर जाँची जाती है: कोई चेहरा नहीं, एक से ज़्यादा चेहरे, या चेहरा दूसरी ओर। ऐसा मिलने पर कैमरे की एक फ़ोटो ली जाती है और समीक्षक के लिए रखी जाती है, साथ में क्या मिला और कब।" |
| `thirdEye` | "A second camera: your phone, placed to see your desk, screen and hands. It takes a photo every half minute, and four photos of the room before you start." | "एक दूसरा कैमरा: आपका फ़ोन, जो आपकी मेज़, स्क्रीन और हाथ देख सके। यह हर आधे मिनट में एक फ़ोटो लेता है, और शुरू करने से पहले कमरे की चार फ़ोटो।" |
| `blockKeys` / `clipboard` / `devtools` | "Which keys and menus were blocked (copy, paste from outside, right-click, print, developer tools), and when." | "कौन-सी कुंजियाँ और मेनू रोके गए (कॉपी, बाहर से पेस्ट, राइट-क्लिक, प्रिंट, डेवलपर टूल), और कब।" |
| hamesha (contest) | "Your network address and your browser's name, kept locked with your other data and shown only to the reviewers, so the contest runs on one device at a time and a reviewer can see where it was taken from." | "आपके नेटवर्क का पता और आपके ब्राउज़र का नाम, आपके बाकी डेटा के साथ ताले में रखा जाता है और सिर्फ़ समीक्षकों को दिखता है, ताकि प्रतियोगिता एक समय में एक ही डिवाइस पर चले और समीक्षक देख सके कि यह कहाँ से दी गई।" |
| hamesha (contest) | "How your code was typed: a very large amount appearing at once is shown to a reviewer." | "आपका कोड कैसे टाइप हुआ: एक साथ बहुत सारा कोड आ जाए तो समीक्षक को दिखाया जाता है।" |
| `fullscreen.autoSubmitAfter` = N | "Automatic: if you leave full screen {N} times, your contest is submitted. An invigilator can reopen it." | "अपने आप: अगर आप {N} बार फ़ुल स्क्रीन छोड़ते हैं, तो आपकी प्रतियोगिता जमा हो जाती है। निरीक्षक उसे फिर खोल सकता है।" |
| `singleScreen = "require"` / virtual camera band | "Automatic: the contest does not start while a second screen or a virtual camera is connected." | "अपने आप: दूसरी स्क्रीन या वर्चुअल कैमरा जुड़ा हो तो प्रतियोगिता शुरू नहीं होती।" |
| hamesha (contest) | "If a reviewer confirms that a rule was broken and a second reviewer agrees, you are told by email and can appeal. The finding is kept with this contest's records, where you, the reviewers and the contest's organisers can read it. It is not published." (public record ka page abhi nahi hai; page bane to notice ka naya version) | `privacy.ts` `recordLine` |
| hamesha (contest) | "Photos and screen pictures are deleted {N} days after the results are published. Those a reviewer is still looking at are kept until the review ends, and never more than 180 days after the contest. Your scores and confirmed findings stay." | "फ़ोटो और स्क्रीन की तस्वीरें परिणाम प्रकाशित होने के {N} दिन बाद मिटा दी जाती हैं। जिन्हें समीक्षक अभी देख रहा है वे समीक्षा पूरी होने तक रहती हैं, पर प्रतियोगिता के 180 दिन से ज़्यादा नहीं। आपके अंक और पुष्ट निष्कर्ष बने रहते हैं।" |

Purani baat "screen is never captured" (`proctoring.ts` header, `screen.ts` doc, `ProctoringPolicy.screenShare` ka
comment, F1 §6.2) Strict/Maximum par ab sach nahi: teeno comments badlenge aur T "Faisle" me entry (§9.3).
Standard/purane exams par screen ka kuch nahi liya jaata.

### 7.4 Retention

| Data | Kitne din | Kaise |
|---|---|---|
| Webcam/screen/phone/room photos | results publish + `media_keep_days` (default 90, kam se kam 30), ya org ka `retentionDays` jo pehle | `PrivacyService.sweep` me naya kadam: rows delete + `media_trash` (0066 ka raasta) |
| Kisi khule/appealed case ke saboot wali photos | case `final_at` + 30 din, par **kabhi bhi `evidence_until` (contest `ends_at` + 180 din) ke baad nahi**; tab tak khula case system `cleared` | sweep case dekh kar chhodta |
| Asli IP + browser (`origin_sealed`) | photos ke saath hi | NULL + crypto-shred |
| Events, submissions, devices, warnings, pauses, clarifications | attempt ke saath (org retention) | crypto-shred + delete |
| Exports | 7 din (job), max 3 download | sweeper delete, `expired` |
| Pakka public case | text summary (kind, contest, kab, faisla) jab tak record public (kitne saal: owner, §10); photos nahi | — |
| Registrations | account delete tak | learner erase par naam/email jaisa `learners` (0013 comment) |

### 7.5 Erasure (C1c ka kaam)

Learner/candidate erasure → har contest attempt par `PrivacyService.erase` → `LedgerStore.erase`
(`ledger-store.ts:535`; data key shred: photos, events ke sealed fields, code nahi padha ja sakta). Aaj woh sirf
`proctor_media`, `proctor_events`, `code_timeline` waghaira hatata (`ledger-store.ts:573`); C1c usi transaction me
`contest_devices`, `contest_eye_links`, `contest_warnings`, `contest_clarifications`, `proctor_event_counts` delete aur
registration ka `display_name` blank karta, aur us contest ke exports `revoked`.

**Account delete se kaise pahunche:** `PracticeService.deleteAccount` (`practice.ts:428`, 3B ki file) sirf
`eraseLearner` bulata, jo prep tables saaf karta (`practice-store.ts:698`), contest ke nahi. Isliye (1) `ContestSweep`
har tick me un contest attempts ko erase karta jinke learner ka `erased_at` set hai (wave 3 ke bina chalta), aur (2)
wave 3 ke baad coordinator seam: `deleteAccount` → `ContestService.eraseLearner` (turant). Test: account delete →
attempts erased, registration ka naam blank, exports revoked.

Public integrity record ka sawaal (account delete par pakka case dikhe ya nahi) owner ke paas (§10). Tab tak: account
delete = public profile hi nahi, to record nahi dikhta; case row `learner_id` NULL karke org ke paas. Admin ne pehle jo
ZIP/PDF download kar liye, woh Parikshaa ke bahar hain: unhe mitana admin ki zimmedaari (README, A9 par likha).

### 7.6 Kam umar (minors)

DPDP s.9: 18 se kam ke data par verifiable parental consent, aur bachchon ki "tracking ya behavioural monitoring" par
rok; proctoring yahi hai. Exemptions (rules) hum par lagte ya nahi, ye vakeel bataye. **Tab tak:** proctored contest
`adults_only = true` (registration par 18+ declaration; na ho to "Abhi sirf 18+"). Owner/vakeel ke faisle par guardian
consent ka flow (guardian email + OTP, alag notice) naya tukda.

## 8. Build plan: lanes

### 8.1 Kram aur niyam (SF §2 jaise)

- Owner ka kram: **wave 3 pehle**. Wave 3 aur contest lanes kuch saajhi files chhoote (`server.ts`, `assemble.ts`,
  `testing/harness.ts`, `openapi.ts`, `docs/openapi.json`, `vercel-output.ts`: 3B ka naya `media-routes.ts` inme jud-ta,
  3A `ContentMediaStore` ko `assemble.ts` me), isliye kram:
  1. wave-3 seam (`limitsFor`, `schemas.ts`) merge;
  2. **C0a** (sirf core/store/staff-auth; wave 3 ki files nahi) 3A–3D ke saath-saath chal sakta;
  3. **C0b** apne worktree me ban sakta, par merge **wave-3 PR ke `claude/learn-v2` me aane ke baad**: rebase, phir
     `npm run openapi` dobara;
  4. **C1a** (critical path) → phir C1b, C1c, C2, C3, C4, C5a parallel → C6. **C5b** (photos ZIP job) aur **C7** (phone
     third eye) pehle contest ke raaste par nahi: Strict contest inke bina chal sakta; Maximum preset wizard me
     "jald" (disabled) jab tak C7 merge na ho.
- Har lane apne worktree `/home/user/wt/<lane>`, branch `claude/contest-<lane>`, base = C0b ke baad ki
  `claude/learn-v2` (C0a ki base: seam ke baad).
- C0b ke baad `docs/openapi.json` final shape me (stubs 501 dete), isliye C3/C4 asli contract par UI bana sakte.
- Har lane: `npm run check` (flock), web/console par `npm run build:clients` + `npm run budget` + `npm run lint:css`,
  route/schema badla to coordinator merge ke baad `npm run openapi`. Saajhi files sirf C0a/C0b ya coordinator.
- Har lane ke PR me T ki rows (§9) ka status badalta.

### 8.2 Lanes

**C0a · Contract: data, core, permissions** · M (coordinator, sabse pehle)

- Owns (naye): `packages/store/migrations/0091_exam_contests.sql` … `0095_contest_exports.sql` (poora DDL, §4.1),
  `packages/store/src/migrate-0091.test.ts`, `packages/core/src/contest.ts`, `packages/core/src/integrity.ts`
  (+ unit tests), store skeletons (class + method signatures, `throw`): `contest-store.ts`, `contest-live-store.ts`,
  `contest-eye-store.ts`, `integrity-store.ts`, `code-counter-store.ts`, `export-job-store.ts`.
- Saajhi files (sirf jodna): `core/src/domain.ts` (`ExamPolicy.mode`, `ProctoringPolicy` fields), `core/src/index.ts`,
  `core/src/browser.ts`, `store/src/index.ts`, `store/src/proctor-store.ts` (sirf types), `api/src/staff-auth.ts`
  (§5.1) + test.
- Kaam: [ ] migrations + test [ ] core types + presets + rules + `countedExit` [ ] store skeletons [ ] permissions +
  tests [ ] T me plan rows.
- Tests: migration (fresh + 0090 data par), RLS smoke (learner sirf apni registration, candidate sirf apna device),
  `contest_submissions_one_pending`, `staff-auth` grants (content_reviewer ko `contest:export_evidence` nahi), presets/rules
  unit.
- Done: `npm run check` hara.

**C0b · Contract: API, clients, nav** · M (coordinator; C0a ke baad; merge wave-3 PR ke baad)

- Owns (naye): `packages/api/src/contest-schemas.ts` (sab zod, §5.2 ke naam); route stubs (poore schemas ke saath,
  handler 501 `not_built`): `contest-routes.ts`, `contest-live-routes.ts`, `contest-review-routes.ts`,
  `contest-learner-routes.ts`, `contest-attempt-routes.ts`, `integrity-learner-routes.ts`, `contest-eye-routes.ts`,
  `contest-export-routes.ts`, `contest-export-job-routes.ts`; `packages/web/src/contest/client.ts` (`ContestClient`:
  har learner + attempt + phone route ka method, types), `packages/web/src/proctor/transport.ts` (`ProctorTransport`),
  `packages/console/src/contest-api.ts` (`ContestApi`), placeholders `console/src/components/Contests.tsx`,
  `ContestDownloads.tsx` (ek line ke component).
- Saajhi (coordinator-merge files, wave 3 ke baad rebase): `api/src/server.ts` (ServerOptions; tag "Contests"; scheme
  `eyeToken`; `register…Routes`; `requireAttempt` me no-op `sessionLock` hook), `api/src/openapi.ts`,
  `api/src/openapi.test.ts` (`open` set + 2), `api/src/assemble.ts`, `api/src/testing/harness.ts` (stubs final
  constructor signature ke saath; ExamService ko `judge`, `tests`, `counters`, `contestClock`), `web/src/api.ts`
  (`ParikshaaClient` me optional `extraHeaders`), `console/src/api.ts` (public `request<T>` + `download`),
  `console/src/App.tsx` (View `contests`, lazy, `{ label: "Contests", permission: "contest:read", group: "assess",
  icon: Trophy }`, `SECTION_OF`, `pageTitle`, `PAGE_NOTE`), `bundle-budget.json` (**sirf** `Contests-*`,
  `ContestDownloads-*`, console index; §6.8), `docs/openapi.json`.
- Kaam: [ ] zod [ ] route stubs + openapi [ ] server hook (no-op) [ ] clients ke signatures [ ] console nav [ ] apne budgets.
- Tests: openapi (forbidden names, tags, `open`), stub routes 501, nav permission.
- Done: `npm run check` hara; `docs/openapi.json` me §5.2 ke saare naye operations; console index ≤ 187.

**C1a · Judge, bridge, board** · L (critical path)

- Owns: `store/src/contest-store.ts`, `code-counter-store.ts` (+ tests); `api/src/contest.ts`, `contest-board.ts`,
  `contest-routes.ts`, `contest-learner-routes.ts` (handlers + tests); badlav: `api/src/service.ts` (§5.4: use_contest_route,
  `contestClock`, `judgeSubmission`, `refuseIfContest`, `hasTests` grade, lane, counters, `limitsFor`), `judge-queue.ts`
  (key round robin), `packages/runner/src/execute.ts` + `runner/src/server.ts` (`stop`), `invitation-service.ts`
  (`inviteSystem`, `setWindowSystem`, guard, `viaContest`, notice signature), `results.ts` (guard), `lab.ts`
  (`setSystem`).
- Kaam: [ ] stores [ ] ExamService badlav [ ] runner `stop` + queue fairness [ ] ContestService setup + schedule +
  postpone + window [ ] register/check/enter bridge + display name [ ] run/submit + `contest_submissions` + budget +
  pending rejudge [ ] board ICPC/IOI/freeze + cache [ ] publishResults gates [ ] disqualify.
- Tests: route matrix (har permission: owner/invigilator/reviewer/content_reviewer/viewer/api key; 2FA ke bina 403
  `two_factor_required`); **purane** `/attempts/me/run`, `/code/submit`, `/answers`, `/assist`, `/code/:id/submissions`,
  `/probe` contest attempt par 409 `use_contest_route`; exam-side mutators (window, import, links, resend, revoke,
  release, grade, reopen, lab) 409 `managed_by_contest`; open `/invitations/redeem` contest invite par 409; start se
  pehle sahi aur galat questionId par ek hi 403; storedTests problem 100+ tests par judge; `grade()` storedTests ko model
  par nahi bhejta; cpp 1000 / python 3000 runner tak; do ExamService instances ek counter; **adversarial**: ek attempt
  100-test problem par `sleep(∞)` baar-baar submit kare to baaki attempts ka verdict p95 nahi badalta (fake runner,
  JUDGE_CONCURRENCY 4); hidden test ka koi content ya per-test time/memory kisi candidate response me nahi; board unit
  (tie, compile error, freeze `?`, apni row, void bahar, unrated badge; 2,000 × 26 < 50 ms); Strict contest ka
  `consent_given.noticeHash` = screen line wali notice.
- Done: C1a ke stubs asli; `npm run check` hara; `npm run openapi` me shape nahi badla (badla to C0b se tay).

**C1b · Live: lock, beat, wall, proctoring kinds, sweep** · L (C1a ke stores ke baad)

- Owns: `store/src/contest-live-store.ts` (+ test); `api/src/contest-live.ts` (`ContestLiveService`),
  `contest-lock.ts`, `contest-sweep.ts`, `contest-live-routes.ts`, `contest-attempt-routes.ts` (+ tests); badlav:
  `api/src/proctoring.ts`, `proctoring-routes.ts` (kinds, `clientAt`, counts, screen snapshots, `code_run`),
  `store/src/proctor-store.ts` (implementation).
- Kaam: [ ] session lock + hook + `device_cloned` [ ] halka beat + cache [ ] wall query [ ] warnings, announcements,
  clarifications [ ] pause/resume/extend (cap at `ends_at`)/reopen/end/void [ ] proctoring kinds + per-kind caps +
  `proctor_event_counts` [ ] sweep: lifecycle (`ended` aakhri deadline par), server sanket (beat gap, camera, screen,
  face status, frozen, typing burst) [ ] origin sealed.
- Tests: device lock (in_use, takeover, superseded, stale, cloned A→B→A); disqualified ko 403; pause ke baad time aur
  ICPC minute; extend `ends_at` ke paar bina `content:publish` 403; `ended` extension wale ke baad; beat budget (2,000
  beats/15 s par ≤ 3 query/beat); cap ke baad bhi counts; server `offline` gap se, client `awayMs` se nahi; `at` server
  ka.

**C1c · Review: similarity, integrity, DPDP, erasure** · M (C1a ke stores ke baad)

- Owns: `store/src/integrity-store.ts` (+ test); `api/src/contest-similarity.ts`, `integrity.ts`,
  `contest-review-routes.ts`, `integrity-learner-routes.ts` (+ tests); badlav: `api/src/privacy.ts`
  (`contestNoticeOf`, retention, `evidence_until`), `proxy.ts` (contest par AI compare 409),
  `store/src/ledger-store.ts` (`erase` me nayi tables).
- Kaam: [ ] similarity (copy + probe, `after_end` pehle) [ ] integrity rules + rounds + countersign agree/disagree +
  email notice + appeals (late) + finalise + expire [ ] identities gate data [ ] DPDP notice lines [ ] retention [ ] erasure
  + erased-learner sweep hook.
- Tests: similarity (template filter, 2,000 < 2 s, probe jodi); case safar (decide → countersign alag insaan →
  asahmat = open → notice email → appeal alag insaan; bina `notified_at` final nahi; clear kabhi learner ko nahi;
  decided case par naya saboot = round 2); notice hash policy badalne par badle; erasure: account delete → attempts
  erased, naam blank, exports revoked.

**C2 · Proctoring client + detectors** · L

- Owns (naye): `packages/web/src/proctor/fullscreen.ts`, `focus.ts`, `clipboard.ts`, `keys.ts`, `devtools.ts`,
  `face.ts`, `face-model.ts`, `virtual-camera.ts`, `screen-snapshots.ts`, `device.ts`, `beat.ts`, `event-queue.ts`,
  `useStrictProctoring.ts` (+ `*.test.ts`), `scripts/copy-face-model.mjs`, `packages/web/public/proctor-model/**`
  (generated, `.gitignore` me ya commit: lane tay kare, PR note me); badlav: `packages/web/src/screen.ts` (`stream`,
  doc), `packages/api/src/page-headers.ts` (permissions-policy), `packages/web/package.json` (`@vladmandic/face-api` +
  `prebuild`; lockfile coordinator). `vercel-output.ts` ka `/proctor-model/` route: PR note me coordinator se.
- Kaam: [ ] har detector + events + thresholds (§6.2) [ ] full screen overlay ka state machine + `expectExit` →
  `detail.expected` [ ] face model lazy + backend fallback + state machine [ ] screen photo [ ] virtual camera [ ] event
  queue + keepalive + `clientAt` [ ] beat + offline [ ] CSP/permissions [ ] model copy.
- Tests: fake timers + fake streams; face state machine nakli detector se (jsdom me WebGL nahi); clipboard registry
  (andar ka paste chale, bahar ka ruke); `expectExit` khidki (event jaata, ginti nahi); queue persist + flush;
  `page-headers.test.ts`; vite manifest (face lazy).
- Done: `useStrictProctoring` C3 ke liye taiyaar; face chunk ≤ 350 (asli naam se budget line).

**C3 · Learner contest UI** · L

- Owns (naye): `packages/web/src/contest/ContestApp.tsx`, `ContestList.tsx`, `ContestBrief.tsx`, `SignInCard.tsx`,
  `SystemCheck.tsx`, `Lobby.tsx` (EyeStep ka UI bhi), `ContestWorkspace.tsx`, `ContestBoard.tsx`, `ContestResult.tsx`,
  `IntegrityCase.tsx`, `overlays.tsx`, `contest.css` (+ `*.test.tsx`); `packages/web/src/contest/client.ts` (C0b ke
  baad; methods ka andar); badlav: `packages/web/src/PracticeRoot.tsx` (`/practice/<site>/contest` branch,
  `#session=` + `parikshaa.contest.<site>.return` hand-off, `LearnApp`/`PracticeApp` se pehle).
- Reuse bina badle: `@parikshaa/brand/kit` (`FocusBar`, `Panes`, `usePanes`, `PaneHead`, `Seg`, `Empty`, `Skeleton`,
  `ErrorState`, `OfflineBanner`, `FirstTime`), `components/CodeEditor.tsx` (lazy), `components/code-meta.ts`,
  `components/IdentityCapture.tsx`, `camera.ts`, `ParikshaaClient`, `practice/client.ts` ke `loadToken`/`saveToken`
  (sirf import).
- Kaam: [ ] L1–L12 (§3.1) [ ] sign-in hand-off [ ] overlays [ ] lobby steps + countdown + reveal [ ] workspace panes +
  Run/Submit (judging state) + verdict views + drawer tabs + clarifications + TextLang [ ] board + result + case/appeal
  [ ] desktop-only block [ ] 5 haalatein har screen.
- Tests: har screen (loading, error, offline, khaali, pehli baar), register flow, signed out → sign-in → wapas brief,
  lobby step kram, reveal par problems, overlays (`inert`), superseded, paused, axe 1440/390/320 dono theme.
- Done: mock `contest-brief`/`contest-live`/`contest-result` jaisa (screenshot compare); budgets.

**C4 · Console: admin, live, review** · L

- Owns (naye): `packages/console/src/components/Contests.tsx` (C0b placeholder ki jagah), `ContestWizard.tsx`,
  `ContestLive.tsx`, `ContestCandidate.tsx`, `ContestReview.tsx`, `ContestResults.tsx`, `Contests.css`
  (+ `*.test.tsx`); `packages/console/src/contest-api.ts` (C0b ke baad).
- Reuse bina badle: `kit.tsx`, `Proctoring.tsx` (`ProctoringReview`), `Playback.tsx` (`PlaybackDrawer`), brand `ui`.
- Kaam: [ ] A1–A8 (§3.3) [ ] wizard validation + preset cards + notice preview + lab networks [ ] wall (pages, sort,
  thumbs lazy) + postpone [ ] candidate drawer (permission se tabs) + reopen [ ] clarifications queue [ ] similarity
  side-by-side [ ] case drawer + countersign sahmat/asahmat + identities tab [ ] Gate/2FA haalatein ("Needs two-step
  sign-in") [ ] `ContestDownloads` ko lazy jodna.
- Tests: fake client (`Library.test.tsx` jaisa), axe, permission gating (invigilator ko void/code nahi dikhta), wizard
  save.
- Done: mock `adm-contests` jaisa; budgets.

**C5a · Exports: turant wale + PDF** · M

- Owns (naye): `packages/api/src/contest-csv.ts`, `contest-report.ts`, `contest-zip.ts` (fflate streaming layout,
  §5.12; C5b bhi isko use karta) (+ tests), `contest-export-routes.ts` (handlers), `contest-export-routes.test.ts`,
  `packages/console/src/components/ContestDownloads.tsx` (+ test; C0b placeholder ki jagah); badlav:
  `packages/api/src/pdf.ts` (`Page.image`).
- Kaam: [ ] CSV/XLSX sab (clarifications, announcements samet) [ ] candidate PDF photos + asli IP ke saath [ ] code/data
  ZIP stream (≤ 200 MB) [ ] Downloads center UI (turant wale).
- Tests: CSV formula injection, IST; PDF me JPEG (bytes parse); ZIP path (zip-slip naam, `CON`, RTL) safe; 2FA ke
  bina 403; content_reviewer ko evidence 403.
- Done: A9 se har turant export chalta.

**C5b · Exports: photos ZIP job** · M (C5a ke baad; pehle contest ke raaste par nahi)

- Owns (naye): `packages/api/src/contest-export.ts` (worker, encrypt, parts, manifest, expiry, revoke),
  `contest-export-job-routes.ts` (+ test), `packages/store/src/export-job-store.ts` (+ test); badlav:
  `packages/api/src/storage.ts` (`putStream`, `getStream`; `BlobStore` interface ke bahar, sirf `SupabaseStorage` +
  test ka memory roop), `ContestDownloads.tsx` (C5a ke baad: jobs table).
- Tests: manifest sha256 = andar ki files, part ≤ seema, at-rest ciphertext (plaintext JPEG magic nahi), link 15 min
  baad 401, 4th download 410, role/2FA chhinne par 403, ID photos bina tick ke nahi, har download audit, erasure par
  revoke.
- Done: 2,000 candidate fixture par `media` job chalta, `code` job < 2 min.

**C6 · E2E + load** · M (C1–C5a ke baad; load harness C1a ke saath shuru ho sakta)

- Owns (naye): `packages/e2e/tests/contest-learner.spec.ts`, `contest-console.spec.ts`, `contest-eye.spec.ts` (C7 ke
  baad), `packages/e2e/fixtures/face.y4m` (ek public-domain/CC0 chehre se 320×240, 1 frame),
  `packages/e2e/src/contest-exam-load.ts`, `packages/e2e/contest-exam-2000.txt` (nateeja); badlav:
  `packages/e2e/package.json` (`contest-exam-load` script).
- Chromium: `test.use({ launchOptions: { args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
  "--use-file-for-fake-video-capture=fixtures/face.y4m"] }, permissions: ["camera", "microphone"] })`
  (`proctoring.spec.ts` jaisa); screen share ke liye `addInitScript` se `getDisplayMedia` ki jagah
  `canvas.captureStream()` (settings `displaySurface: "monitor"`), kyunki headless me asli screen nahi. Doosra page
  phone (`devices["Pixel 7"]`) QR code se.
- Kaam: [ ] learner: signed out → register (sign-in hand-off) → check → lobby (consent, identity, phone) → reveal →
  run/submit (WA phir AC) → full screen exit overlay → paste blocked → clarification → finish → result [ ] console:
  schedule (TOTP) → wall me tile + warning → void submission → case decide/countersign → appeal → publish → exports
  [ ] load: 2,000 nakli candidates exam raaste par (enter, beat 15 s, Strict cadence ki nakli photos 25/120 KB,
  runs/submits `contest-load.ts` ke pattern se, 20 "dheemay" attempts `sleep` wale submit ke saath).
- Done: Chromium par sab hare; load: 0 error, beat p95 < 300 ms, snapshot p95 < 800 ms, verdict p95 likha
  (`JUDGE_CONCURRENCY` 32 par lakshya < 10 s, dheemay attempts ke saath bhi), ingest MB/s likha.

**C7 · Phone third eye** · M (C1b ke baad; Maximum preset isi par)

- Owns (naye): `packages/web/src/contest/EyeApp.tsx`, `eye.css`, `packages/web/src/contest/eye.ts`,
  `packages/api/src/contest-eye.ts`, `contest-eye-routes.ts` (handlers + test), `packages/store/src/contest-eye-store.ts`
  (+ test); badlav: `packages/web/src/main.tsx` (`/eye/` branch).
- Kaam: [ ] code + QR + claim (rate limit, org prefix) [ ] laptop confirm / revoke / re-pair [ ] eye token + photos
  (server samay) + 3 events [ ] phone app (camera, Wake Lock, guide, room scan, offline queue) [ ] sweep hook
  `third_eye_lost`.
- Tests: code ek baar, 5 min, doosra attempt mana, claim rate limit, confirm se pehle photos saboot me nahi, "nahi" par
  delete, re-pair; phone ke bahar ke event kinds 400.
- Done: Maximum preset wizard me chalu; budgets `EyeApp-*`.

### 8.3 File ownership (koi do lane ek file nahi; wave 3 ke saath saajhi files coordinator milata)

| File | Contest lane | Wave 3 me |
|---|---|---|
| `store/migrations/0091`–`0095`, `migrate-0091.test.ts` | C0a | — |
| `core/src/contest.ts`, `core/src/integrity.ts` | C0a | — |
| `core/src/domain.ts`, `core/src/index.ts`, `core/src/browser.ts` | C0a (sirf jodna) | wave-3 seam (`content-markers` export, `limitsFor`): seam pehle, C0a baad me rebase |
| `store/src/index.ts`, `api/src/staff-auth.ts` | C0a | — |
| `store/src/proctor-store.ts` | C0a types → C1b implementation | — |
| `store/src/contest-store.ts`, `code-counter-store.ts` | C0a skeleton → C1a | — |
| `store/src/contest-live-store.ts` | C0a skeleton → C1b | — |
| `store/src/integrity-store.ts` | C0a skeleton → C1c | — |
| `store/src/contest-eye-store.ts` | C0a skeleton → C7 | — |
| `store/src/export-job-store.ts` | C0a skeleton → C5b | — |
| `store/src/ledger-store.ts` | C1c | — |
| `api/src/contest-schemas.ts` | C0b | — |
| `api/src/contest-routes.ts`, `contest-learner-routes.ts` | C0b stubs → C1a | — |
| `api/src/contest-live-routes.ts`, `contest-attempt-routes.ts` | C0b stubs → C1b | — |
| `api/src/contest-review-routes.ts`, `integrity-learner-routes.ts` | C0b stubs → C1c | — |
| `api/src/contest-eye-routes.ts` | C0b stubs → C7 | — |
| `api/src/contest-export-routes.ts` | C0b stubs → C5a | — |
| `api/src/contest-export-job-routes.ts` | C0b stubs → C5b | — |
| `api/src/contest.ts`, `contest-board.ts`, `service.ts`, `judge-queue.ts`, `invitation-service.ts`, `results.ts`, `lab.ts` | C1a | `service.ts`: wave-3 seam `limitsFor` (seam pehle; 3A–3D nahi chhoote) |
| `runner/src/execute.ts`, `runner/src/server.ts` | C1a | — (seam sirf note karta, runner nahi badalta) |
| `api/src/contest-live.ts`, `contest-lock.ts`, `contest-sweep.ts`, `proctoring.ts`, `proctoring-routes.ts` | C1b | — |
| `api/src/contest-similarity.ts`, `integrity.ts`, `privacy.ts`, `proxy.ts` | C1c | — |
| `api/src/contest-eye.ts` | C7 | — |
| `api/src/contest-csv.ts`, `contest-report.ts`, `contest-zip.ts`, `pdf.ts` | C5a | — |
| `api/src/contest-export.ts`, `storage.ts` | C5b | — |
| `api/src/server.ts`, `openapi.ts`, `openapi.test.ts`, `assemble.ts`, `testing/harness.ts`, `docs/openapi.json` | C0b, phir coordinator | **3B** (`media-routes.ts` register, openapi), **3A** (`assemble.ts` `ContentMediaStore`): wave 3 pehle merge, C0b rebase + `npm run openapi` |
| `api/src/vercel-output.ts` | coordinator (C2 ka `/proctor-model/` route) | 3B (media route) |
| `api/src/page-headers.ts` | C2 | — |
| `api/src/schemas.ts` | **koi contest lane nahi** | wave-3 seam (`questionSchema` limits, `candidateQuestion` limits) |
| `api/src/practice.ts`, `practice-routes.ts`, `prep.ts`, `prep-routes.ts`, `content-view.ts`, `media-routes.ts` | **koi nahi** (sirf `PracticeService.learner()` ko call) | 3B |
| `api/src/content-publish.ts`, `content-uploads.ts`, `content-reproject.ts`, `store/src/content-store.ts` | **koi nahi** | 3A |
| `store/src/practice-store.ts` | **koi nahi** (sirf `problemsByIds` call) | — |
| `web/src/proctor/*` (transport.ts chhod kar), `web/src/screen.ts`, `web/package.json`, `scripts/copy-face-model.mjs`, `web/public/proctor-model/**` | C2 | — |
| `web/src/contest/client.ts`, `web/src/proctor/transport.ts` | C0b → C3 (`transport.ts` C0b ke baad C2) | — |
| `web/src/contest/EyeApp.tsx`, `eye.css`, `eye.ts`, `web/src/main.tsx` | C7 | — |
| `web/src/contest/` baaki sab (`ContestApp`…`contest.css`, `SignInCard`) | C3 | — |
| `web/src/PracticeRoot.tsx` | C3 | — |
| `web/src/api.ts` | C0b (`extraHeaders`) | — |
| `web/src/learn/*` (LearnWorkspace, LearnApp, data, screens, launch, CodeRun…) | **koi nahi** | 3C (+ 3D sirf naye) |
| `web/src/practice/client.ts`, `web/public/sw.js` | **koi nahi** (`loadToken`/`saveToken` sirf import) | 3C |
| `brand/src/markdown.tsx`, `brand/src/code-view.tsx` | **koi nahi** | 3D |
| `console/src/App.tsx`, `console/src/api.ts` | C0b | — |
| `console/src/contest-api.ts` | C0b → C4 | — |
| `console/src/components/Contests.tsx`, `ContestWizard.tsx`, `ContestLive.tsx`, `ContestCandidate.tsx`, `ContestReview.tsx`, `ContestResults.tsx`, `Contests.css` | C4 (Contests.tsx C0b placeholder ke baad) | — |
| `console/src/components/ContestDownloads.tsx` | C0b placeholder → C5a → C5b | — |
| `e2e/tests/contest-*.spec.ts`, `e2e/fixtures/face.y4m`, `e2e/src/contest-exam-load.ts`, `e2e/package.json` | C6 | — |
| `bundle-budget.json`, `package-lock.json`, `docs/PREP-TRACKER.md`, LH, ye file | C0a/C0b / coordinator (lanes PR note me maangein) | wave 3 bhi: coordinator milata (sirf jodna) |

"C0a → C1a" ka matlab: pehli lane merge ke baad file doosri ki; ek waqt me ek hi lane.

### 8.4 Wave 3 merge ke baad coordinator ka patch

1. `web/src/learn/LearnApp.tsx` `LAZY` me `contests` → lazy `../contest/ContestList.tsx` (prop `embedded`, Learn shell
   ke andar), placeholder hata.
2. `web/src/learn/launch.ts` `LAUNCH_SCREENS` me `"contests"` (owner ki haan par) + launch allow-list. Tab tak contest
   sirf seedhe link se (§0).
3. `web/src/learn/screens.ts` "contests" ka desc ("Proctored contests, rating").
4. Learn Aaj (home) ka contest card → agla registered contest (`data.tsx` me `useProctoredContests`).
5. `learn/data.tsx` `safeNext` me `contest/<slug>` (optional; C3 ka `PracticeRoot` hand-off pehle se chalta).
6. `LearnWorkspace.tsx` ke `RunView`/`VerdictView`/statement ko `components/` me nikal kar `ContestWorkspace` ke saath
   saajha (dohraav hataana; optional).
7. `web/public/sw.js`: `/practice/<site>/contest*` ka shell live ke dauraan network-first (3C ke regex badlav ke baad
   jaanch); `proctored-contests` API pehle se `KEPT` me nahi.
8. Console `Practice.tsx` Contests tab par link "Proctored contests → Contests".
9. **3B guard** (`practice.ts`): kisi org ka proctored contest `live` ho to uske source problems par practice
   run/submit 403 `in_live_contest` (unrated contest ke published problem par bhi), test ke saath.
10. **Erasure seam** (`practice.ts` `deleteAccount`): `ContestService.eraseLearner` turant (sweep pehle se chalta, §7.5).
11. Agar wave-3 seam ne `limitsFor` exam raaste (`service.ts`) par nahi lagaya to C1a ka test pakka kare.
12. `e2e/tests/learn-shell.spec.ts` ka nav test jab contests screen dikhe.
13. Learn profile par integrity record ki jagah (public score ka tukda baad me).

## 9. Tracker ki rows aur acceptance

### 9.1 "Plan: aage kya banega" me (C0a ke PR me)

| # | Kaam | Blueprint | Kyun | Done kab | Status |
|---|---|---|---|---|---|
| 143 | **Proctored coding contest** ([learn/CONTEST.md](learn/CONTEST.md)): exam engine par contest mode, Learn learner ka bridge, Learn jaisa workspace, presets Standard/Strict/Maximum, live wall, ICPC/IOI + freeze, contest-wide similarity, integrity cases + appeal, sab downloads | F11, §9; owner 8 Dec | Owner ki maang: cheating-mukt contest, admin se sab, har detail download | 143a–143k ✅ aur §9.5 ke checks hare | ⬜ wave 3 ke baad |
| 143a | C0a contract: 0091–0095, core types, store skeletons, permissions | | | migration + grants tests | ⬜ |
| 143b | C0b contract: zod, route stubs, clients, nav (wave-3 PR ke baad merge) | | | openapi tests | ⬜ |
| 143c | C1a judge + bridge + board (storedTests, fair contest lane, early stop, purane routes 409, exam guards, ICPC/IOI) | | | route matrix + adversarial judge test | ⬜ |
| 143d | C1b live (lock, beat, wall, proctoring kinds, server sanket, sweep) | | | lock + beat budget tests | ⬜ |
| 143e | C1c review (similarity, integrity safar, DPDP notice, erasure) | | | case safar + erasure tests | ⬜ |
| 143f | C2 proctoring client (full screen, clipboard, keys, devtools, face-api, screen photos, virtual camera, offline) | rows 105, 107 | | detector tests | ⬜ |
| 143g | C3 learner UI (L1–L12, sign-in hand-off) | | | axe + screens | ⬜ |
| 143h | C4 console (wizard, live wall, review, results) | | | axe + tests | ⬜ |
| 143i | C5a exports turant (CSV/XLSX/PDF, code ZIP stream) | | | export tests | ⬜ |
| 143j | C5b photos ZIP job + C7 phone third eye (pehle contest ke baad bhi chal sakte) | row 107 | | job + eye tests | ⬜ |
| 143k | C6 e2e + 2,000 load (exam raasta, dheemay submits ke saath) | | | Chromium e2e + load report | ⬜ |

Row 105 (G5 Strict) → 143f se 🟡/✅ (MediaPipe ki jagah face-api, Faisle). Row 107 (G7 third eye) → "lite" (photos)
143j me; LiveKit wala hissa row 106 ke saath. Rows 106, 108 ⬜ rehti, "Ruka hua kaam" me (§9.4).

### 9.2 §9 Contests table me nayi rows (shuru me ⬜; "Ek nazar me" Contests ki ginti badlegi)

| Feature | Status | Kahan | Note |
|---|---|---|---|
| Proctored contest (exam engine, contest mode) | ⬜ | `api/src/contest.ts`, `exam_contests` (0091) | Learn learner bridge, lobby, `starts_at` reveal, postpone |
| Proctoring presets + strict detectors | ⬜ | `web/src/proctor/*`, `core/src/contest.ts` | Standard/Strict/Maximum, face-api apne origin se |
| Live wall + warning + pause + clarifications | ⬜ | `console/.../ContestLive.tsx`, `api/src/contest-live.ts` | |
| ICPC/IOI scoreboard + freeze | ⬜ | `api/src/contest-board.ts` | practice ka ICPC alag rehta |
| Contest judge fairness (round robin, early stop, budget) | ⬜ | `api/src/judge-queue.ts`, `runner/src/execute.ts` | |
| Contest-wide similarity + faisla | ⬜ | `api/src/contest-similarity.ts` | copy + probe jodi |
| Integrity cases + appeal (public record ka aadhar) | ⬜ | `api/src/integrity.ts`, 0094 | public page baad me |
| Contest downloads (CSV/XLSX/PDF/ZIP) | ⬜ | `api/src/contest-csv.ts`, `contest-export.ts` | |
| Phone third eye (photos) | ⬜ | `web/src/contest/EyeApp.tsx` | live video row 106 |
| Live video + recording | ⬜ | — | LiveKit account (Ruka hua kaam) |
| Safe Exam Browser | ⬜ | — | owner ki haan (Ruka hua kaam) |

### 9.3 "Faisle" me

| Sawaal | Faisla | Kab |
|---|---|---|
| Proctored contest kis par | Exam engine par contest mode + `exam_contests`; practice contests (0013) bina proctoring ke weekly ke liye rehte | 8 Dec 2026 (coordinator) |
| Chehra jaanch ka model | `@vladmandic/face-api` (MIT, weights npm me, WebGL, CSP nahi badalta) MediaPipe (F1 §6.1) ki jagah; adapter ke peeche | 8 Dec 2026 |
| Screen capture | Strict/Maximum me screen ki photos (pehle "screen kabhi capture nahi hoti"); nayi notice lines; Standard/purane exams me kuch nahi | 8 Dec 2026 |
| Integrity case | decide + countersign (doosra insaan, asahmat ka raasta) + email notice + appeal (teesra insaan); public sirf `final` aur rated contest | 8 Dec 2026 |
| Bundle chhoot | Strict workspace me face chunk (~340 KB) 450 KB ki seema se bahar, lobby me load | 8 Dec 2026 |
| Kam umar | Proctored contest abhi sirf 18+ jab tak owner/vakeel na kahe | 8 Dec 2026 (owner ke jawab tak) |
| Fingerprint | Device id + UA hash + IP HMAC (lock/rules); asli IP + UA attempt key se sealed, sirf reviewers (owner pakka kare, §10); canvas/WebGL fingerprinting nahi | 8 Dec 2026 |
| Contest me photos AI ko | Nahi: AI photo compare contest par band, identity insaan dekhta (top N + high case publish se pehle) | 8 Dec 2026 |
| Contest ke problems | Rated contest me sirf private pool (published ya practice contest wale nahi); copy par random id | 8 Dec 2026 |

### 9.4 "Ruka hua kaam" me (jab C0a shuru ho)

| Kaam | Kis cheez ka intezaar | Uske baad |
|---|---|---|
| Pehla rated contest | Parikshaa org me kam se kam 3 log owner/reviewer role + 2FA ke saath (naam batao): decider, countersigner, appeal decider alag hone chahiye | `schedule` ka `reviewers_missing` hat-ta |
| Live video + recording (row 106) | LiveKit Cloud project; server env `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` (chat me nahi, seedha env); Egress ke liye Supabase Storage S3 keys; recording kitne din (salaah 30); mahine ka budget | `LiveVideo` interface, proctor wall par video, recording |
| Safe Exam Browser (row 108) | Owner ki haan; Windows + Mac test machine; labs SEB install karenge ya nahi | `.seb` config, Config Key hash jaanch |
| Kam umar ke learners | Vakeel se DPDP s.9 + rules par raay; guardian consent chahiye to kaisa | `adults_only` ka faisla, guardian flow |
| Contest din ka kharcha | Strict par 2,000 × 120 min ≈ 35 GB photos (Maximum ≈ 55–65 GB), ingest ≈ 60 Mbps peak; runner machines (`JUDGE_CONCURRENCY`) | Storage plan + runner size |
| Integrity notice ke email | Server par `Mailer` (SMTP) chalu; na ho to notice sirf learner ke dekhne par, appeal window der se shuru | — |

### 9.5 Acceptance checks

1. 0091–0095 fresh DB aur 0090 data wale DB par chalti; RLS: learner sirf apni registration/cases, candidate sirf apna
   device/eye/warnings/clarifications.
2. Register → system check → lobby: start se pehle `GET /attempts/me` me `questions: []`, attempt view me sirf letters;
   sahi aur galat questionId dono par ek hi 403 `contest_not_started`; T par problems; postpone se T aage khiskta.
3. Kisi bhi Candidate/Practice response me hidden test ka input/output/stdout **ya per-test time/memory** nahi; openapi
   forbidden names test hara; contest verdict schema ka test.
4. 100+ `storedTests` wala problem poore set par judge (IOI) aur pehle fail par rukta (ICPC); cpp 1000 ms / python
   3000 ms runner tak.
5. Run/submit ginti do API process me ek (DB); 51va submit 429/403; judge me pehle se ek ho to 409 `judging`.
6. **Adversarial judge:** ek attempt ke `sleep(∞)` submits se baaki attempts ka verdict p95 nahi badalta.
7. Purane candidate code routes contest attempt par 409 `use_contest_route`; exam-side mutators 409
   `managed_by_contest`; open redeem contest invite par 409; `grade()` storedTests ko model par nahi bhejta.
8. Doosra device 409 `device_in_use`; takeover ke baad purana 409 `session_superseded`; token + device id copy karke
   alag IP/UA se = `device_cloned`; disqualify ke baad turant 403.
9. Full screen exit par overlay + ginti; expected exit gina nahi jaata; Maximum me 5 counted exit par attempt submitted,
   `auto_submit`, audit; invigilator `reopen` kar sakta.
10. `block_outside`: bahar ka paste ruka, andar ka chala; record mode me 200+ char = `large_paste`; timeline me burst =
    `typing_burst`.
11. Face fixture: chehra hata 12 s → `no_face` + ek webcam photo; do chehre → `many_faces`; face status 2 min na aaye →
    `face_check_unavailable` (server).
12. Screen share sirf poori screen; har N s `screen` media; share band → overlay + `screen_share_off`; client chup ho
    to server `screen_missing`.
13. Phone: code ek baar, 5 min; laptop "haan" ke baad hi photos; `phone` photos server samay se; 60 s bina photo →
    `third_eye_lost` wall par; "Phone badlo" chalta.
14. 2 min offline: code local, events wapas `clientAt` ke saath, `at` server ka; server beat gap se `offline`.
15. Wall: 200 candidates ka page API < 1 s; warning pahunchi + ack; clarification ka jawab pahuncha; pause par 423,
    resume par samay juda aur ICPC minute sahi; extension `ends_at` ke paar sirf `content:publish`.
16. Board: ICPC/IOI tie, compile error, freeze `?`, apni row, void bahar, unrated badge; 2,000 × 26 < 50 ms.
17. Similarity: template filter; probe jodi; void both → board badla; publish se pehle pending 409; jodi ka faisla
    viewer ko 403.
18. Integrity: rule se case; confirm bina countersign learner ko nahi; countersign alag insaan, asahmat = open;
    email notice ke baad hi appeal deadline; appeal alag insaan; bina `notified_at` final nahi; decided case par naya
    saboot = naya round; `publicEligible` sahi; clear kabhi learner ko nahi; publish par `identities_pending`.
19. Exports: CSV formula-safe + IST; PDF me photos + timeline + code + asli IP; ZIP path safe (naam se zip-slip
    nahi); manifest sha256 sahi, at-rest ciphertext, link 15 min, max 3 download, har GET par 2FA/role dobara, har
    download audit; content_reviewer ko evidence 403; ID photos sirf tick + wajah; erasure par revoke.
20. DPDP: notice lines policy se, EN + HI; faceCheck line photo ki baat kehti; auto-action lines; policy badle to hash
    badle; `enter` bina consent 409; org ki privacy settings na hon to schedule 409; consent ka hash contest notice ka.
21. Erasure: account delete → contest attempts erased (sweep), naam blank, devices/eye/warnings/clarifications gaye.
22. Budgets: §6.8 (sirf bane chunks ki lines); face lazy (manifest test); console index ≤ 187.
23. axe 0 serious/critical: L1–L12, E1, A1–A9 @ 1440/390/320, dono theme.
24. E2E Chromium (fake media flags): learner poora (signed out se), console poora, phone.
25. Load 2,000 Strict: 0 error, beat p95 < 300 ms, snapshot p95 < 800 ms, verdict p95 report me (dheemay submits ke
    saath bhi).
26. Owner summary (§0) aur learner ke brief me "cheating impossible" kahin nahi; bacha khatra §7 me (extensions,
    badla hua browser, token copy, alag accounts).

## 10. Owner ke sawaal

1. **Kam umar:** 18 se kam learners proctored contest de sakein? Haan ho to vakeel se DPDP s.9 par raay aur guardian
   consent ka tareeka. Tab tak sirf 18+.
2. **Public record aur account delete:** pakka case account delete ke baad bhi kahin dikhe ya nahi? (Salaah: nahi;
   org ke paas bina naam ke.)
3. **Public record kitne saal:** pakka case public record par kitne saal rahe? (Salaah: 2 saal, phir sirf ginti.)
4. **Photos kitne din:** results ke baad 90 din theek? (Kam = sasta aur DPDP me behtar; appeal ke liye kam se kam 30;
   khule case ke saboot bhi contest ke 180 din baad nahi.)
5. **Teen reviewer:** pehle contest se pehle Parikshaa org me kaun teen log (owner/reviewer + 2FA) decide,
   countersign aur appeal karenge? College jaisi org jahan ek hi reviewer ho wahan kya? (Salaah: Parikshaa ke public
   contests me hamesha teen alag; college ke liye baad me setting.)
6. **Asli IP aur browser admin ko:** aapne "har detail" maangi; asli IP + browser naam attempt ki key se band rakh kar
   sirf reviewers ko dikhayein aur download me dein? (Salaah: haan, photos jitne din.) Na kahein to sirf HMAC rahega.
7. **Ek insaan do accounts:** contest ke andar registrations ke beech chehra milaana (selfie ka reference, opt-in,
   kisi AI service ke bina) chahiye? Ye biometric processing hai: notice line aur vakeel ki raay lagegi.
8. **Maximum me 5 exit par apne aap submit** default rahe ya admin khud chalu kare?
9. **Live video (LiveKit) aur recording:** kab, kitna budget, recording kitne din?
10. **Safe Exam Browser:** colleges ke lab contests ke liye haan?
11. **Contest din:** 2,000 Strict par ~35 GB photos aur runner machines ka kharcha theek?
12. **Learn me kab dikhe:** wave 3 ke baad `LAUNCH_SCREENS` me "contests" jodein? Tab tak pehla contest sirf seedhe
    link se.
13. **Scoreboard par naam:** learner ka chuna hua naam (salaah) ya asli naam?

## 11. Review notes (8 Dec 2026, do critics ke baad)

Do critics ne 39 baatein uthaayin; har ek code se milaayi (`judge-queue.ts`, `runner/src/execute.ts`, `server.ts`,
`service.ts`, `invitation-service.ts`, `privacy.ts`, `assemble.ts`, `proctoring.ts`, `proxy.ts`, `staff-auth.ts`,
`lab.ts`, `content-publish.ts`, `practice.ts`, `practice-store.ts`, `ledger-store.ts`, `learn/data.tsx`,
`practice-identity-routes.ts`, `scripts/bundle-budget.mjs`). Lagbhag sab sahi nikli aur upar laagu hain: judge ki
nyaay (round robin, early stop, budget), purane candidate routes 409, exam-side guards + `hasTests` grade, per-test
time/memory chhupana, server ka samay, server ke apne sanket, session lock ki imaandaar bhasha, `proxy` warn, random
question ids, published problem refuse/unrated, `ends_at` ke baad likhna, disqualify turant, similarity faisla
`integrity:decide`, phone link hijack, export link + evidence permission, ZIP path, eligibility, DPDP lines, notice
consent tak, email notice + rounds + countersign asahmat, identities gate, extensions/badla browser, budgets, wave-3
saajhi files, sign-in hand-off, erasure owner, halka beat, `starts_at` + postpone, lab `setSystem`, invigilator drawer,
teen reviewer, asli IP, clarifications, Hinglish statement, reopen, lanes ka bantwara.

Jo poori tarah nahi maani, aur kyun:

- **Hidden `cases[].timeMs/memoryKb` ko openapi forbidden-name list me daalna:** nahi. `timeMs` aur `memoryKb` naam
  visible samples aur purane exam/practice responses me jaayaz roop se aate hain; naam par global rok sab tod deti.
  Iski jagah contest verdict schema me hidden tests ke liye sirf `statuses` (akshar) field hai, aur C1a ka test kisi
  contest candidate response me hidden test ka time/memory na hone ko jaanchta (§5.5, §9.5 #3).
- **Phone third eye aur photos ZIP job ko "pehle contest ke baad" tak hataana:** coordinator ka faisla "abhi banao"
  hai, aur critic ka saboot sirf size ka jokhim tha, koi technical rok nahi. Isliye dono plan me hain, par alag lanes
  (C7, C5b) me, critical path se bahar: pehla Strict contest inke bina chal sakta, Maximum C7 ke baad khulta.
- **Identity review sab 2,000 ke liye ya "AI compare se flagged" ke liye zaroori:** nahi. Sab ka review pehle contest
  ke liye bahut bhaari hai, aur AI compare contest me band rakha (photos AI ko nahi, DPDP notice saaf). Iski jagah top
  `identity_review_top` (default 100) + har high case wala, publish se pehle (§5.2 #38).
- **Runner me IOI/exports ke liye baaki tests baad me low priority par chalana:** nahi rakha. Isse judge par dobara
  bojh aata; IOI groups ke andar hi pehle fail par rukna kaafi hai, aur poora set chahiye to staff ka "full rejudge"
  (#9) hai. Export me jo test chale wahi dikhte (`stopped_early`).
- **`proxy` rule me "opt-in reference-face matching" turant banana:** nahi; ye biometric processing hai, isliye §10
  sawaal 7 me owner aur vakeel ke paas.

## 12. Owner ke jawab (8 Dec 2026, binding; §10 aur §9.4 se upar)

1. **Reviewer: abhi sirf owner** ("me hounga"). Isliye "teen alag log" (decide, countersign, appeal) ka niyam org setting
   ban jaata hai: `integrity_min_reviewers` (1–3, default 3). Parikshaa org ke liye abhi **1**: owner hi decide,
   countersign aur appeal sun sakta hai. Jab tak 1 hai: case par "ek hi reviewer ne dekha" ka label (staff aur learner
   dono ko), appeal ka faisla kam se kam 24 ghante baad hi ho sake (jaldbaazi nahi), aur public record me "single
   review" dikhe. 2FA wala ek person-account zaroori; rated contest ka schedule tab tak refuse jab tak kam se kam
   `integrity_min_reviewers` log owner/reviewer + 2FA ke saath na hon. Doosra reviewer judte hi setting 2/3 karna.
2. **Umar: koi bhi contest de sakta hai** ("koi bhi de sakta hai"). `adults_only` default **false**. DPDP s.9 ki wajah
   se 18 se kam ke liye lobby me **guardian consent** step: learner janm-varsh batata hai; 18 se kam par guardian ka
   email/phone, us par OTP se sahmati (notice ka guardian version, Hinglish bhi), sahmati record ledger me
   (`guardian_consent_given`, hash ke saath). Guardian sahmati na de to contest nahi khulta. Under-18 ke public integrity
   record me naam nahi, sirf username. Vakeel ki raay "Ruka hua kaam" me rehti (rules badlein to yahi step badlega).
3. **Kaun banayega (8 Dec, C0a ke baad):** guardian consent: C0b contract me routes + zod (stubs), C1a service
   (ask/resend/try/refuse, `ContestStore` ke guardian methods, ledger event `guardian_consent_given` + `verify` ka
   switch), C1c notice ka guardian version (Hinglish bhi) + erasure, C3 lobby ka step. `integrity_min_reviewers`: C1c
   API, C4 console setting; Parikshaa org par 1 karna coordinator ka data step (deploy ke baad).
4. **Learn launch mode me Contests (15 Dec 2026, "Abhi dikhao"):** `LAUNCH_SCREENS` = Aaj, Courses, Contests (§8.4 #2);
   phone ke tabs teen hi, Contests menu ki sheet me; e2e `learn-launch.spec.ts` nav jaanchta (§8.4 #12).

## 13. Lanes jodne ke baad (15 Dec 2026, coordinator)

9 lanes (C1a–C7) `claude/contest-integrate` me jude. Jahan bana hua code upar ke spec se alag hai, wo yahan; spec ki
baaki baatein waisi hi. Faisle wali baatein tracker [Faisle](../PREP-TRACKER.md#faisle-blueprint-section-21) me bhi.

1. **§2.2 step 6:** checklist me `problems_private` bhi: rated contest ka koi problem published nahi (schedule par
   dobara jaanch, 409 `problem_public`). Nayi refusals: `contest_cancelled`, `age_locked`, `problem_public` (sab 409).
2. **§2.3 / §2.4:** contest attempt par identity photos ka faisla `integrity:decide` + 2FA (Reviewer ya Owner);
   `POST /attempts/:id/identity/review` baaki exams par `attempt:extend` hi maangta.
3. **§5.4:** beat ka budget "apne ~2.5 statements + saajhe reads"; test har store ka har statement ginta (≤ 3).
4. **§5.8:** `ContestStore.boardRows` contest ki har unvoided submission deta; kaun alag hai wo `entrants` batata,
   `standings()` sirf diye attempts rakhta (join nahi).
5. **§5.9 / sweep:** `main.ts` sweep har 15 s chalata, `advisoryExclusive` (transaction-level advisory lock, Postgres
   pool par; PGlite par kabhi nahi). Typing burst timeline upload par jaanchta, sweep me nahi.
6. **§5.11:** 5% template niyam ki jagah leaked ring (90%+ ek jaise poore jawab, 40+ prints, ek holder; 3+ ka star);
   50%+ (20+ log) wala hi aam jawab. Probe har non-accepted jawab (50 tak); C aur C++ ek parivaar. Contest khatam par
   submissions judge me hon to integrity hook 30 min tak 409 `judging` (contest `ended` hi rehta).
7. **§6.2 / §6.3:** page ki proctoring C2 ka `useStrictProctoring` hai, `proctor-seam.ts` `useContestProctor` ke
   raaste; reload par full screen se bahar ek baar gina, Leave C2 ki watch ginti, submit ke baad device ki ginti saaf.
8. **§6.6:** "haan" se pehle phone ki photo server rakhta hi nahi (409 `eye_pending`), phone haan ke baad room photo
   dobara leta; bina phone wala attempt 5 min purana hone par hi `third_eye_lost`.
9. **§6.8:** `ContestList-*.css` 8.5 (contest.css brand CSS laata); lobby + workspace chunk ka naam `ContestLive-*`;
   core ka source `core-*.js` (vite `codeSplitting` group, visual core bahar); console ke audit shabd `actions-*.js`
   me, index 185.1/187 KB.
10. **§7.3:** notice me mic ki line, reviewer ginti (`integrity_min_reviewers`) ke hisaab se record ki line, aur
    erasure review ke baad wali line.
11. **§7.5 (owner ki haan baaki):** account delete par naam, guardian contact aur case ke naam turant; attempt ka
    record results publish hone aur koi khula/appeal wala case ya pending jodi na hone tak, ya contest ke 180 din baad.
12. **§8.4:** #1, #3, #4, #8, #9, #10 ho gaye (Learn me contests screen launch mode ke bahar, Aaj par registered
    contest, console Practice → Contests ka link, practice guard, erasure seam); #2 aur #12 15 Dec ko (owner ki haan,
    §12 #4); #7 me kuch nahi chahiye (pages pehle se network-first, contest API `KEPT` me nahi); #5, #6, #13 baad me.
13. **§5.1 purane routes par bhi:** contest ka exam ya attempt jis bhi staff route me `:examId` / `:attemptId` ho
    (report, results, attempts, similarity, review, exam khud apne hidden tests ke saath, invitations, live, seats,
    marking, scorecard…), server.ts ka staff gate route ki apni permission ke baad wahi niyam lagata: API key kabhi nahi,
    insaan ko `contest:read` chahiye (403, `ExamService.contestRuleFor` → `contest-access.ts` `contestReadRule`).
    Results/report ki files (`results.csv`/`.xlsx`, results email, `report.pdf`, report link) contest par 409
    `managed_by_contest`: wo Contests → Downloads se jaati hain.
14. **Baaki (C6 aur baad):** e2e + 2,000 load, asli browsers me proctoring, visual baselines; practice aur contest ki
    ek saajhi judge queue; C5a adapter ka `forJob` (2,000 ka code ZIP < 2 min naapna); `EVENT_NEEDS` core me (page
    aur server ek table); event ka client id jise server dedupe kare.

## 14. Contest ke baad (TP6, lane F, 24 Dec 2026)

Migration 0111; API `learn-contests.ts`; Learn `ContestHub.tsx`, `ContestAfter.tsx`; console Practice contests → "Rating and practice". Lobby, proctoring,
judge aur board me kuch nahi badla. Sab kuch Learn settings → Features ke switch ke peeche hai, shuru me band.

1. **Rating (`contestRating`):** dono tarah ke contest ki ek hi rating, `prep_ratings` me (`proctored` column). Proctored rated contest results publish
   hone ke baad judta hai: jinhone kam se kam ek submission diya. Pehle padhne par ya ghante wale sweep me, publish ke kram me, ek hi baar (org ka lock).
   Coins pehle, phir rating; ek learner ko ek contest ke coins ek hi baar. Badges (`first_contest`, `podium`, `rating_1600`) isi history se.
   Coins aur ranking me wo khaate nahi aate jo tab tak delete ho gaye. Purane khule `/rating` board par wo koi nahi dikhta jiski kisi proctored
   contest me rating bani, aur uska title tabhi dikhta jab usne apni profile public ki ho. Result baad me badle (appeal) to staff sirf sabse naye contest ki rating wapas le sakta, phir dobara rate kare. Learner ko sirf apni rating dikhti.
2. **Release:** staff har contest ke problems + editorials kholta (`content:publish`, two-step). Aane wale kisi contest me wahi problem ho to 409
   `in_other_contest`. Release ke baad result me har problem ka link, aur contest ke page par editorial sabke liye (practice page ka taala alag hai, waisa hi).
3. **Dobara, ghadi ke saath (`contestVirtual`):** poora contest apne samay me, problems practice page par. Us samay ke submissions contest ke niyam se gine
   jaate (ICPC penalty; IOI me problem poora ya kuch nahi), aur board par kaunsi jagah milti ye dikhta. Ek samay me ek run. Rating, coins nahi.
   Doosra shuru karne par 409 `run_open` chalta hua run batata (naam, pata); wo Contests ke upar bhi dikhta, list purani ho ya nayi (`GET …/contest-runs`).
   Pate: `contest/<slug>/practice`, practice contest ka `contest/practice/<slug>`.
4. **Ek list (`contestOneList`):** proctored + practice contests, apni jagah aur rating ke farq ke saath. Practice contest ka page purani site ka hi hai: `contests/<slug>` aur
   `problems/<slug>?contest=<slug>` Learn chalu hone par bhi wahi kholta (`practice/contest-path.ts`), device ki pasand badle bina; wahan se baaki sab link Learn me.
5. **Learn ke andar (`contestShell`):** brief, scoreboard, result, practice aur integrity (finding + appeal) page Learn ke side bar ke saath. Check, lobby
   aur contest hamesha poore page. Do contest ke beech me chalu karein, kisi contest ke dauraan nahi.

## 15. Contest ki apni jaanch (lane P3, 29 Dec 2026)

Migration 0127. Learn settings → Features → **Contest checks** (`contestChecks`, shuru me band) chalu ho tabhi wizard ye chaar toggle deta; har contest apne
alag chunta, aur jisme koi chalu nahi uske liye na koi nayi row, na koi badlaav. Lobby khulne ke baad koi toggle nahi badalta (409 `problems_locked`).
Contest ka roop, board, scoring aur appeal ka raasta waisa hi. Ye sab reviewer ke padhne ke liye hai: na score badalta, na apne aap case banta.

1. **Apna kram (`order`):** har candidate ko problems aur har problem ke examples alag kram me. Letter, points aur judge ka kram sabka ek; test ka number
   candidate ko uske apne page ki ginti se bataya jaata (`contest-papers.ts`). Jis problem ke text me "example 2" jaisa kuch likha ho, uske examples nahi hilte.
   `all_verdicts` wale contest me examples kabhi nahi hilte.
2. **Page ka code (`watermark`):** contest ke page par halka 6 akshar ka code, har candidate ka apna (`web/src/contest/PageCode.tsx`). Text ka contrast AA rehta;
   zyada contrast maangne wale ko pattern nahi, bas ek line. Console → contest → Review → **Checks**: code daalo, candidate mile; ek-do akshar alag wale alag se
   "close" me. Har khoj audit me (`contest.page_code_looked_up`). Notice me iski line hai.
3. **Alag chhupe test (`hiddenNumbers`):** jis problem ka upload me generator hai, uske 5 aur set (`contest-own-tests.ts`), sirf seed badal kar. Set tabhi rakha jaata
   jab upload ke saare gate us par paas hon (validator, har reference, brute, har galat solution pakda jaaye), size aur jawaabon ki vividhta milti ho, aur reference ka samay barabar ho.
   Sab lobby khulne se **pehle**, judge ki content lane me; lobby khulte hi kaam band, der se bana set nahi rakha jaata. Generator na ho to sabka ek hi set, aur wizard me wajah likhi.
   Ek contest ke saare set 96 MiB ke andar (judge ki cache 256 MiB). Rejudge usi set par.
4. **Apne code par do sawaal (`codeQuestions`):** Finish ke baad result page par, P2 ke engine se (`contest-code-round.ts`). Peeche bante, ek baar khulte, 3 minute har sawaal, ek baar jawab;
   contest khatam hone ke ek ghante tak. Candidate ko turant sirf "jawab mil gaye"; kya sahi tha wo results publish hone par, taaki appeal me jawab de sake. Jawab attempt ki key se sealed.
   Sawaal khule hon tab tak practice ka Run ruka rehta. Khaali ya galat jawab koi finding nahi.
5. **Reviewer:** Review → Checks me ye sab ek jagah, aur candidate ke drawer me "Checks" tab. Poore download me `checks.csv`.
6. **Staging par chalu:** Staging admin → `contest-checks-on` / `contest-checks-off` (`contest-checks-cli.ts`).
7. **Load:** `CONTEST_LOAD_CHECKS=on` ke saath wahi `contest-exam-load` (2,000 candidate, judge 32, 29 Dec 2026, ek hi machine): bina jaanch ke aur jaanch ke
   saath dono me 0 error, verdict p95 16.9 s aur 17.0 s (nakli judge ki raftaar se), beat p95 25 se 431 ms aur 166 se 185 ms, start par problems khulna p50 0.03 se 2.1 s
   aur 0.9 se 1.9 s. Do-do baar chala: farak run-run ka hai, jaanch ka nahi dikha.
