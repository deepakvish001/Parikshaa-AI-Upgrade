# Proctored coding contest: poora design (8 Dec 2026)

Owner ki maang (8 Dec 2026, shabd waise hi): "mujhe coding contest conduct karwane ke liye pura env setup chahiye build
karo jisme cheating na ho sake, pura jaisa abhi open hota hai DSA questions vaisa hi open ho but complete proctored aur
pura setup admin se, aur puri ek-ek detail admin ko accessible aur downloadable honi chahiye; tum pura UI design aur
features banao." Saath ke faisle: integrity score ("CIBIL") **poora public** (score, badge, har pakki galti ka record),
isliye har flag public hone se pehle insaan ka review + appeal; kram: pehle Learn wave 3, phir Hire v2.

Ye file sirf design aur build plan hai: abhi koi code nahi. Isi se lanes C0–C6 (§8) banengi. Line numbers HEAD `c6c5aad1`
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
- **Rukta:** bahar ka paste, right-click, print, devtools keys, do device, start se pehle problems, hidden tests.
  **Pakda jaata (faisla insaan ka):** tab/app badalna (us pal ki screen photo), full screen chhodna, chehra na/do
  chehre/mudna, nakli camera, doosri screen, net/IP/device badalna, code ki nakal.
- **Bachta (imaandari):** "cheating impossible" browser me mumkin nahi: camera ke bahar insaan, chhupa phone, screen
  capture se chhupe AI tools, remote desktop, VM. Live video + Safe Exam Browser ise kaafi kam karte.
- **Download:** scoreboard CSV/XLSX, har candidate ki PDF (photos, timeline, har submission ka code + verdict), sab ek ZIP me.
- **Integrity:** gambhir sanket = case; reviewer faisla, doosra pakka kare, learner 7 din me appeal; tabhi public.
- **Aapse (§10):** under-18 ka faisla (tab tak 18+), LiveKit account, Safe Exam Browser ki haan, contest din ka kharcha.

## 1. Neev: kis par banega, aur kyun

### 1.1 Faisle (coordinator; is design ki buniyaad)

| Sawaal | Faisla | Kyun (code ka saboot) |
|---|---|---|
| Contest kis engine par | **Exam engine par, "contest mode" me** (`ExamPolicy.mode = "contest"`), metadata alag table `exam_contests` me (exam se 1:1) | Proctor tables (`proctor_media`, `proctor_events`, `code_timeline`) ka FK `attempts (org_id, id)` par, aur sab attempt ki data key se sealed (`0011_proctoring.sql`, `0009_privacy.sql`). Practice contests (`contests`, 0013) par proctoring lagana matlab poora redesign. Ledger, playback, similarity, exports, invigilation sab exam par pehle se |
| Learn learner andar kaise | **Bridge:** register → server learner ke liye ek invitation banata → `InvitationService.redeem` se attempt token. Ek learner, ek contest, ek registration, ek attempt (`UNIQUE (org_id, contest_id, learner_id)`) | Proctoring routes attempt token (`/attempts/me/*`) maangte; learner ke paas `pl_` session hai (`practice.ts` `learner()`). Redeem pehle se consent, camera aur lab IP jaanchta |
| Problems kahan se | Learn/practice bank (`practice_problems`, pehle **unpublished** private pool) ya console me naye; server unhe exam me **copy** karta, `storedTests` ke saath | `CodeQuestion.storedTests` server-only (`domain.ts:242`); hidden tests kabhi bahar nahi; problems `revealAt` (start) tak kisi ko nahi |
| Workspace | Learn DSA workspace jaisa look (`LearnWorkspace.tsx`, mock `ContestLiveScreen`), par **naye files** `packages/web/src/contest/*` me | Wave 3 lane 3C `packages/web/src/learn/*` ki maalik (SF §4) |
| Proctoring | Presets Standard / Strict / Maximum, har toggle editable; `ProctoringPolicy` me naye optional fields (§4.2) | Hiring exams ko bhi wahi level milte (HV F20: "hiring preset = F1 ka level") |
| Sanket aur faisla | Sanket sirf observation; insaan faisla karta. Apne aap sirf wahi jo admin ne chalu kiya (jaise N full screen exit par submit), aur woh hamesha log | `proctoring.ts` ka header; HV §6 "Never auto-reject" |
| Integrity | Har gambhir sanket → `integrity_cases` row (learner + contest), saboot ke links; decide + countersign + appeal; public sirf iske baad | Owner 8 Dec (T Faisle L300) |
| Admin kaun | Contest us org ka jiska practice site hai (public Learn = Parikshaa ki apni org; college/company baad me). Schedule = `content:publish` + 2FA (insaan), invigilator dekhta, reviewer void/faisla, export = naya `contest:export` (insaan + 2FA + audit) | `staff-auth.ts` `NEEDS_TWO_FACTOR`, `PERSON_ONLY` |
| Downloads | Har view ka download; bada ZIP async job, at-rest encrypted, 15 min ka signed link | `fflate` API me pehle se (`xlsx.ts`, `content-bundle.ts`) |

### 1.2 Jo pehle se hai aur kya badlega

| Cheez | Aaj kahan | Contest ke liye badlav |
|---|---|---|
| Proctoring events + photos | `api/src/proctoring.ts` `EVENT_NEEDS` (L40), `ProctorStore` (`store/src/proctor-store.ts`), 10 kinds | ~31 naye kinds, `detail jsonb`, `source`, media kinds `screen`/`phone`/`room` (0093) |
| Webcam, screen, awaaz (web) | `web/src/camera.ts`, `screen.ts` (`shareScreen`, `extendedDisplay`), `voice.ts`, `proctoring.ts` `useProctoring` | Naye detectors `web/src/proctor/*`; `screen.ts` stream dikhata (screen photo ke liye) |
| Full screen | Kabhi maanga nahi jaata; `CodeAnswer.tsx` L309 sirf layout | Asli `requestFullscreen` + overlay + ginti |
| Paste | Sirf record (`CodeAnswer.tsx` L232 `onPasteCapture`) | Bahar ka paste band (toggle) |
| Device lock | Ek hi link kai device par (`invitation-service.ts` L355) | `contest_devices` + `requireAttempt` me hook |
| Code judge | `ExamService.runCode` L876, `submitCode` L935, `#run` L1076: seedha runner, sirf `question.tests`, counters RAM me (`MAX_RUNS_PER_QUESTION` 100, `MAX_SUBMITS_PER_QUESTION` 30) | `TestSets.testsOf` se `storedTests`, `JudgeQueue` ka `contest` lane, `limitsFor` (wave-3 seam), DB counters |
| Live | `InvigilationService.live` (`invigilation.ts` L90), console `Live.tsx` (5 s) | Contest wall: photos + sanket + scoreboard, warning, pause |
| Similarity | `core/src/similarity.ts` `similarPairs` (O(n²), `REPORT_AT` 0.7), `ResultsService.similarity` | Contest-wide, inverted index, common template filter, faisla |
| Exports | `results.csv/xlsx` (`results-routes.ts` L249), `report.pdf` (`candidate-report.ts`) | Contest board, PDF me photos (`pdf.ts` me `image()`), ZIP job |
| Scoreboard | Practice ka ICPC `scoreboard()` (`practice.ts` L278, `PENALTY_MINUTES` 20, 5 s cache) | Naya `contest-board.ts`: ICPC + IOI + freeze (practice.ts 3B ka, chhuna nahi) |
| Lab IP | `LabService.set/check` (`lab.ts`), `requireAttempt` me check | Wizard ka field, wahi service |
| IP + browser | `ProxyService.recordOrigin` (`proxy.ts` L76, IP ka HMAC + UA hash) | Har beat par compare → `network_changed` |
| DPDP | `privacy.ts` `COLLECTED`, `NOTICE_HI`, `noticeOf` | Policy se bani naye lines (§7.3), naya hash |

## 2. User flows

### 2.1 Learner

1. **Dhoondhna:** `/practice/<site>/contest` (list; wave 3 ke baad Learn ka "Contests" screen yahi dikhayega, §8.4).
   Card: naam, din/samay IST, lambai, problems ki ginti, level ka badge ("Strict: camera + screen"), registered ginti,
   "Kaun de sakta".
2. **Register** (`/practice/<site>/contest/<slug>`): sign-in + email verified (`identity.assertMayContribute` jaisa
   niyam). Eligibility jaanch. Form: dikhne wala naam (2–40, scoreboard par yahi), "Main 18 saal ya usse bada hoon"
   (§7.6), niyam padhe (checkbox; rules ka sha256 `rules_version` me). Phir "Registered ✓", "System check karo",
   calendar `.ics`. Lobby khulne se pehle tak withdraw.
3. **System check** (`/contest/<slug>/check`, kabhi bhi; lobby se pehle zaroori): browser + desktop (≥ 1024 px),
   full screen API, camera + preview (Strict+), mic (awaaz on ho to), poori screen share ka test (aur band), doosri
   screen, WebGL + chehra model load + "chehra dikh raha" test, network (latency + 300 KB upload). Nateeja registration
   me (`checked_at`, `check_result`); admin ko dikhta.
4. **Lobby** (start se `lobby_minutes`, default 30, pehle): `POST .../enter` → (a) DPDP sahmati (policy se bani lines,
   EN + हिंदी) → (b) camera/mic/screen chalu → attempt banta (`redeem`, clock ka end = contest end) → (c) selfie + photo
   ID (chehra jaanch: theek ek chehra) → (d) Maximum: phone QR se jodo, kamra dikhao (4 photo) → (e) niyam +
   "Full screen me jao" (user gesture) → waiting room countdown. Problems abhi bhi nahi (`revealAt`).
5. **Live:** start par workspace khulta. Problems list, statement, code; Run (samples ya apna input), Submit (verdict:
   "Test 23 par galat"), apne submissions, scoreboard tab, announcements + warnings. Sahayak aur editorial band.
6. **Submit / khatam:** har problem alag submit; "Contest khatam karo" (pakka?) → `POST /attempts/me/submit`. Samay
   khatam par server khud band karta (`closeIfExpired`). 5 full screen exits (agar chalu) par apne aap submit.
7. **Nateeja** (`/contest/<slug>/result`): `results` setting ke hisaab se (live / end ke baad / review ke baad). Rank,
   score, har problem, "Review chal raha hai" jab tak admin publish na kare. Integrity: koi pakka case ho to card +
   "Appeal karo" (deadline ke saath).
8. **Appeal** (`/contest/<slug>/integrity/<caseId>`): kya mila, kab, reviewer ki wajah, apni us samay ki photos;
   appeal ka text (≤ 4,000) → faisla aane par notice.

### 2.2 Admin (console → Contests)

1. **New contest wizard** (6 kadam, `content:edit`): Basics → Problems → Rules & scoring → Proctoring → Eligibility &
   registration → Review & publish.
2. **Problems:** private pool (unpublished `practice_problems`) se chuno ya Practice ke problem editor me naya banao;
   letter A–Z, points, IOI groups; har problem ka "Check": reference/solution sab tests par judge me (`checkProblem`).
   Public (published) problem chuna to chetavani "Learn par public hai: pehle se hal ho sakta".
3. **Rules & scoring:** ICPC (penalty minutes, default 20) ya IOI (points, groups, galat par minus points, default 0);
   freeze (aakhri N min); nateeja kab (live / after_end / after_review); tie-break; feedback (pehla fail test / har
   verdict / sirf samples); max submit per problem (50); bhashaen.
4. **Proctoring:** preset card chuno, har toggle badlo; lab networks; "apne aap hone wale kaam" alag box me saaf
   (jaise "5 exits par submit"); candidate ko dikhne wali notice lines ka preview.
5. **Eligibility:** open / email domains (`@college.edu.in`) / email list (CSV) / class; registration kab khule/band;
   capacity; 18+.
6. **Publish** (`content:publish` + 2FA): checklist (problems checked, start ≥ 30 min aage, judge ka andaaza, notice)
   → `scheduled`, exam window bani, audit `contest.scheduled`.
7. **Start se pehle:** registrations (system check ka haal), announcement; lobby khulne ke baad problems lock.
8. **Live:** wall + scoreboard + submissions feed + judge; pause/extend/end; warning; announce.
9. **End:** samay par khud; "Abhi khatam karo" (`content:publish`, wajah).
10. **Review:** similarity (har problem ki jodiyan, side-by-side, faisla), integrity cases, appeals.
11. **Results:** "Results publish karo" (`content:publish`): freeze hat-ta, learners ko final.
12. **Exports:** Downloads center (§3.3 A9), sab `contest:export`.

### 2.3 Invigilator (role `invigilator`: `attempt:read`, `attempt:extend`, naya `contest:read`)

Live wall dekhta ("dhyan chahiye" upar), tile par click → candidate drawer (badi photos, live timeline, submissions).
Kar sakta: warning bhejna (preset ya apna text), ek candidate ya poore contest ko pause/resume, time badhana (wajah),
sabko announcement, "observation" case kholna (manual, `warn`). Void aur faisla nahi.

### 2.4 Reviewer (role `reviewer` + owner: `attempt:review`, `attempt:void`, naya `integrity:decide`)

Integrity queue → case: saboot (events, ±2 min ki webcam/screen/phone photos, similarity jodi side-by-side, playback,
IP/device) → "Clear" ya "Confirm" + wajah (≥ 20 akshar). Confirm par **doosra** reviewer countersign karta, tabhi
learner ko notice aur appeal window (`appeal_days`, default 7). Appeal ko teesra insaan (na decider, na countersigner)
dekhta: `upheld` ya `overturned`. Gambhir case par alag se attempt void (`attempt:void`).

### 2.5 Ek contest ki timeline (`exam_contests.state`)

| Kab | State | Kya hota |
|---|---|---|
| Banate waqt | `draft` | Wizard; exam (mode contest) bana, abhi koi window nahi |
| Publish | `scheduled` | Exam window: `opensAt = starts_at − lobby_minutes`, `closesAt = ends_at`, `hardClose = true`; registration khula |
| T − lobby | `scheduled` | Sweeper lobby kholta: `enter` chalu; problems lock |
| T | `live` | `revealAt` aa gaya: problems dikhte, Run/Submit chalu |
| T + lambai (+ pause/extend) | `ended` | Sab attempts band (`closeIfExpired`), similarity + integrity rules chalte |
| Turant | `reviewing` | Cases aur jodiyon par faisla |
| Admin | `published` | Final board; appeal windows chalu (countersigned cases par) |
| Kabhi bhi (start se pehle) | `cancelled` | Registrants ko notice |

## 3. Screens

Sab DS ke tokens se (`--page`, `--panel`, `--panel-2`, `--sunk`, `--raised`, `--overlay`, `--card-line`, `--sheen`,
`--line`, `--ink`…`--ink-4`, `--pen`, `--red`, `--tick`, `--coin`, `--marker`, `-soft`/`-text`/`-line` saathi),
koi hex nahi (`.stylelintrc.json`). Default kaala theme. Contest ka UI **sirf English** (owner faisla 5, 3 Dec; DS §9),
notice EN + हिंदी. Har mukhya screen ki 5 haalatein (DS §9: pehli baar, khaali, loading skeleton, error "aapka kuch
nahi gaya", offline patti). Jaanch 1440, 390, 320 px, dono theme, axe 0 serious/critical. Mock screenshots:
`docs/learn/mock-v3/screens/desktop/{contests,contest-brief,contest-live,contest-result,adm-contests}-1440-dark.jpg`.

### 3.1 Learner (web, `packages/web/src/contest/*`, route `/practice/<site>/contest/...`)

| # | Screen | File | Layout (1440) | 390 / 320 |
|---|---|---|---|---|
| L1 | List | `ContestList.tsx` | mock `ContestsBody`: page head, Seg tabs Upcoming / Live / Past, `.ct-row` card (date chip, naam, samay, lambai·problems, registered, level badge, Register/Rules) | card stack, date chip upar, buttons poori chaudai (40 px) |
| L2 | Brief + register | `ContestBrief.tsx` | mock `ContestBriefBody`: hero (eyebrow, title 43, samay, problems, registered; countdown boxes), 2 col: "Rules" (numbered, settings se bane) aur "Register" card; neeche "Kya dekha jaayega" (policy se icon rows: camera, screen, phone, full screen, paste band…) + "Poori notice" link | ek column: hero, Register, Rules, Kya dekha jaayega |
| L3 | System check | `SystemCheck.tsx` | mock "Before you start" `sys-row` list: icon, naam, haal (tick / laal cross / spinner), "Theek kaise karein"; daayein camera preview + screen preview ("Ye dikh raha hai") | phone par: "Contest computer par hota hai" card; list sirf padhne ke liye |
| L4 | Lobby | `Lobby.tsx` | FocusBar (title, center me "Shuru hone me 12:40"); baayein step rail (1 Sahmati, 2 Devices, 3 Pehchaan, 4 Phone [Maximum], 5 Niyam); daayein step ka panel | desktop-only block (contest computer par) |
| L5 | Sahmati | `Lobby.tsx` `ConsentStep` | notice card: kya, kitne din, kaun dekhega, adhikaar, public record wali line; "हिंदी में पढ़ें"; checkbox + "Main sahmat hoon" | — |
| L6 | Pehchaan | `Lobby.tsx` `IdentityStep` (andar `components/IdentityCapture.tsx`) | preview 4:3, "Selfie lo", "ID ki photo lo", chehra jaanch ka nateeja | — |
| L7 | Phone jodo | `Lobby.tsx` `EyeStep` | QR (server ke modules se SVG), 8 akshar ka code, "Intezaar…" → "Jud gaya ✓ (aakhri photo 4 s pehle)", kamra scan ka haal | — |
| L8 | Waiting room | `Lobby.tsx` `RulesStep` | niyam, bada "Full screen me jao" button, countdown; T par apne aap L9 | — |
| L9 | Live workspace | `ContestWorkspace.tsx` | mock `ContestLiveScreen`: `FocusBar` (back = "Contest chhodna?" dialog; title; sub "Rank 640 / 3,980 · 300 pts" ya "Board frozen"; center timer, `warn` < 15 min, `--red` < 5 min; right: PaneToggles, proctoring pill [camera · screen · phone · net dots], "Finish"). `Panes`: Problems 0.16 (min 210; letter, haal ac/wa/pending, points, galat ginti; "Abhi top" 3 + apni row), Statement 0.32 (min 280; samples, chuni bhasha ka time limit), Code 0.52 (min 360; lazy `CodeEditor`, bhasha select, file tab "B.cpp", statusbar me aakhri verdict "Test 23 par galat · −5" ya penalty; Run, Submit). Code ke neeche drawer tabs: Testcase / Result / Submissions / Board / Messages. Sahayak tab dikhta par taala ("Contest me band") | < 1024 px: "Ye contest computer par hi" (live block) |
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
| A4 | Registrations | `Contests.tsx` `Registrations` | table: naam, email, dikhne wala naam, eligibility, system check, state, device, IP (HMAC ke pehle 6), disqualify (`attempt:void`) |
| A5 | Live | `ContestLive.tsx` | `StatBar` (Live now, Submissions/s, Judge queue + p95, Errors, Open flags; mock jaisa); tabs Wall / Scoreboard / Submissions / Judge / Messages. **Wall**: 1440 par 4–6 tile ek row me, page me 24; tile = webcam thumb + screen thumb + chhota phone thumb, naam, abhi ki problem, solved, sanket chips ("No face 2", "Tab 5"), status dot (online `--tick`, away `--coin`, offline `--red`, paused dashed `--ink-3`), last seen; sort "dhyan chahiye" pehle; filters. Upar bar: Announce, Pause contest, Extend, End now |
| A6 | Candidate drawer | `ContestCandidate.tsx` | header (naam, email, attempt state, device, IP, phone); tabs Live (badi photos) / Timeline (events + photos ek saath, kind filter) / Submissions (code + har test ka verdict + samay; `PlaybackDrawer`) / Identity (`ProctoringReview`) / Integrity / Actions (Warn, Pause/Resume, Extend, Void, Open case); "Report PDF", "Is candidate ka ZIP" |
| A7 | Review | `ContestReview.tsx` | tabs Similarity (problem ke hisaab se jodiyan: pair, problem, similarity, bhasha, faisla; side-by-side drawer me shared fingerprints highlight; Clear / Void A / Void B / Void both / Open case) · Integrity (queue: state/kind/severity filter; case drawer: saboot, Clear/Confirm, Countersign) · Appeals |
| A8 | Results | `ContestResults.tsx` | staff ka unfrozen final board, "Results publish karo" (`content:publish`), ratings (baad me) |
| A9 | Downloads | `ContestDownloads.tsx` | har export: kya hai, andaazan size, permission; turant wale buttons; jobs table (kind, kisne, state, %, size, expiry, Download link) |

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
  registration_opens_at  timestamptz,
  registration_closes_at timestamptz,
  lobby_minutes          integer     NOT NULL DEFAULT 30 CHECK (lobby_minutes BETWEEN 10 AND 120),
  starts_at              timestamptz NOT NULL,
  ends_at                timestamptz NOT NULL,
  late_entry_minutes     integer     NOT NULL DEFAULT 30 CHECK (late_entry_minutes BETWEEN 0 AND 720),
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
  media_keep_days        integer     NOT NULL DEFAULT 90 CHECK (media_keep_days BETWEEN 7 AND 365),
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
  question_id       text    NOT NULL,      -- exam.questions[].id
  source_problem_id text,                  -- practice_problems.id; NULL = yahin likha
  source_stamp      text,                  -- copy ke waqt problem ka updated_at
  points            integer NOT NULL DEFAULT 100 CHECK (points BETWEEN 1 AND 10000),
  groups            jsonb   NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(groups) = 'array' AND pg_column_size(groups) <= 8192),
  checked_at        timestamptz,           -- reference sab tests par pass
  position          integer NOT NULL,
  PRIMARY KEY (org_id, contest_id, letter),
  UNIQUE (org_id, contest_id, question_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id) ON DELETE CASCADE
);
```

RLS: dono par staff. Learner: `exam_contests` par SELECT jab `parikshaa.actor = 'learner' AND state <> 'draft'
AND state <> 'cancelled'` (listing); `exam_contest_problems` par learner/candidate koi policy nahi (service letters +
points staff scope se deta). Grants: `SELECT, INSERT, UPDATE` (+ `DELETE` problems par).

**0092_contest_registrations.sql**

```sql
CREATE TABLE contest_registrations (
  org_id            text        NOT NULL,
  id                text        NOT NULL,
  contest_id        text        NOT NULL,
  learner_id        text        NOT NULL REFERENCES learners (id),
  state             text        NOT NULL DEFAULT 'registered' CHECK (state IN ('registered','withdrawn','disqualified')),
  display_name      text        NOT NULL CHECK (length(display_name) BETWEEN 2 AND 40),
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
  superseded_at timestamptz,
  PRIMARY KEY (org_id, attempt_id, device_hash),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id)
) WITH (fillfactor = 70);                 -- har 15 s ka update HOT rahe
CREATE UNIQUE INDEX contest_devices_one_active ON contest_devices (org_id, attempt_id) WHERE state = 'active';

-- Phone "third eye" ka jodna (§6.6): ek baar ka code, 5 min.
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
  state         text        NOT NULL DEFAULT 'waiting' CHECK (state IN ('waiting','paired','lost','revoked','expired')),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (expires_at <= created_at + interval '10 minutes')
);
CREATE UNIQUE INDEX contest_eye_links_one ON contest_eye_links (org_id, attempt_id) WHERE state IN ('paired','lost');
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
  'session_takeover','device_changed','network_changed','offline','online',
  'third_eye_paired','third_eye_lost','third_eye_back','auto_submit','warning_ack')) NOT VALID;
ALTER TABLE proctor_events VALIDATE CONSTRAINT proctor_events_kind_check;
ALTER TABLE proctor_events ADD COLUMN detail jsonb CHECK (detail IS NULL OR pg_column_size(detail) <= 1024);
ALTER TABLE proctor_events ADD COLUMN source text NOT NULL DEFAULT 'page' CHECK (source IN ('page','phone','server'));

ALTER TABLE proctor_media DROP CONSTRAINT IF EXISTS proctor_media_kind_check;
ALTER TABLE proctor_media ADD CONSTRAINT proctor_media_kind_check
  CHECK (kind IN ('selfie','id','snapshot','screen','phone','room')) NOT VALID;
ALTER TABLE proctor_media VALIDATE CONSTRAINT proctor_media_kind_check;
ALTER TABLE proctor_media ADD COLUMN trigger text CHECK (trigger IS NULL OR length(trigger) <= 40);  -- 'interval' | 'event:no_face' …
ALTER TABLE proctor_media ADD COLUMN bytes integer CHECK (bytes IS NULL OR bytes > 0);              -- export ka andaaza
CREATE INDEX proctor_media_latest_idx ON proctor_media (org_id, attempt_id, kind, taken_at DESC);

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
  judged_at    timestamptz,
  voided_at timestamptz, voided_by text, void_reason text CHECK (length(void_reason) <= 500),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id)
);
CREATE INDEX contest_submissions_board_idx ON contest_submissions (org_id, contest_id, attempt_id, letter, seq);
CREATE INDEX contest_submissions_feed_idx  ON contest_submissions (org_id, contest_id, seq DESC);
CREATE INDEX contest_submissions_pending_idx ON contest_submissions (org_id, at) WHERE verdict = 'pending';

-- Run/Submit ki ginti, har process me alag RAM Map ki jagah (service.ts #runs/#submits). Sab exams ke liye.
CREATE TABLE attempt_code_counters (
  org_id text NOT NULL, attempt_id text NOT NULL, question_id text NOT NULL,
  runs integer NOT NULL DEFAULT 0 CHECK (runs >= 0), submits integer NOT NULL DEFAULT 0 CHECK (submits >= 0),
  PRIMARY KEY (org_id, attempt_id, question_id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id)
);
```

RLS: staff sab. Candidate: `contest_warnings` SELECT apne attempt ki + `GRANT UPDATE (acked_at)`;
`contest_submissions` SELECT apne attempt ki (likhna service staff scope se); `attempt_code_counters` SELECT/INSERT/UPDATE
apne attempt ki. `proctor_events`, `proctor_media` ki purani candidate INSERT policy hi naye kinds par chalti (phone bhi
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
                    'no_face','many_faces','face_turned','camera','screen_share','second_screen','voice','sessions',
                    'third_eye','offline','identity','proxy','similarity','manual')),
  severity        text        NOT NULL CHECK (severity IN ('warn','high')),
  origin          text        NOT NULL CHECK (origin IN ('rule','similarity','person')),
  rule            text        CHECK (length(rule) <= 60),             -- jaise 'tab_switches>15'
  summary         text        NOT NULL CHECK (length(summary) BETWEEN 1 AND 300),
  evidence        jsonb       NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(evidence) = 'array' AND pg_column_size(evidence) <= 65536),
  state           text        NOT NULL DEFAULT 'open'
                  CHECK (state IN ('open','cleared','confirmed','appealed','upheld','overturned')),
  opened_at       timestamptz NOT NULL DEFAULT now(), opened_by text,   -- NULL = rule
  decided_at timestamptz, decided_by text, decision_reason text CHECK (length(decision_reason) <= 2000),
  countersigned_at timestamptz, countersigned_by text,
  appeal_deadline timestamptz, notified_at timestamptz, final_at timestamptz,
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, attempt_id, kind),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (countersigned_by IS NULL OR countersigned_by <> decided_by),
  CHECK ((state = 'open') = (decided_at IS NULL)),
  CHECK (state NOT IN ('appealed','upheld','overturned') OR countersigned_at IS NOT NULL)
);
CREATE INDEX integrity_cases_queue_idx ON integrity_cases (org_id, contest_id, state, severity);
CREATE INDEX integrity_cases_learner_idx ON integrity_cases (learner_id, state) WHERE learner_id IS NOT NULL;

CREATE TABLE integrity_appeals (
  org_id text NOT NULL, id text NOT NULL, case_id text NOT NULL, learner_id text NOT NULL REFERENCES learners (id),
  body text NOT NULL CHECK (length(body) BETWEEN 20 AND 4000),
  filed_at timestamptz NOT NULL DEFAULT now(),
  decided_at timestamptz, decided_by text, outcome text CHECK (outcome IN ('upheld','overturned')),
  reason text CHECK (length(reason) <= 2000),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, case_id),
  FOREIGN KEY (org_id, case_id) REFERENCES integrity_cases (org_id, id),
  CHECK ((outcome IS NULL) = (decided_at IS NULL))
);

CREATE TABLE contest_similarity (
  org_id text NOT NULL, contest_id text NOT NULL, letter text NOT NULL,
  a_submission text NOT NULL, b_submission text NOT NULL,       -- a < b
  similarity numeric(4,3) NOT NULL CHECK (similarity BETWEEN 0 AND 1), shared integer NOT NULL,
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
  part         integer     NOT NULL DEFAULT 1 CHECK (part >= 1),
  parts        integer     CHECK (parts IS NULL OR parts BETWEEN 1 AND 50),
  state        text        NOT NULL DEFAULT 'queued' CHECK (state IN ('queued','running','ready','failed','expired','revoked')),
  requested_by text        NOT NULL, requested_at timestamptz NOT NULL DEFAULT now(),
  started_at timestamptz, heartbeat_at timestamptz, finished_at timestamptz,
  progress     integer     NOT NULL DEFAULT 0 CHECK (progress BETWEEN 0 AND 100),
  object_key   text, bytes bigint CHECK (bytes >= 0), sha256 char(64),
  wrapped_key  text,                                   -- export ki apni data key, KEK se wrapped
  expires_at   timestamptz,
  downloads    integer     NOT NULL DEFAULT 0,
  error        text        CHECK (length(error) <= 500),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  CHECK ((kind = 'candidate') = (attempt_id IS NOT NULL))
);
CREATE INDEX contest_export_jobs_queue_idx ON contest_export_jobs (state, requested_at) WHERE state IN ('queued','running');
```

RLS: sirf staff. Grants `SELECT, INSERT, UPDATE`. Worker sab orgs ki queue `staffScope` ke bina ek
`SECURITY DEFINER` function `contest_export_next()` se uthata (`content_upload` worker jaisa; `FOR UPDATE SKIP LOCKED`).

### 4.2 Core types (C0 likhta)

`packages/core/src/domain.ts` (sirf optional fields; purane exams waise hi):

```ts
export interface ProctoringPolicy {
  // …purane: identity, snapshotEverySeconds, browserEvents, screenShare?, audio?
  readonly fullscreen?: { readonly enforce: boolean; readonly autoSubmitAfter: number | null };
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
  readonly mode?: "exam" | "contest";   // contest: JudgeQueue ka contest lane, ExamEditor se badal nahi sakte
  readonly revealAt?: Timestamp;        // isse pehle candidate ko questions nahi, Run/Submit 403 contest_not_started
}
```

Naye: `packages/core/src/contest.ts` — `ContestState`, `ContestScoring = "icpc" | "ioi"`, `ResultsVisibility`,
`FeedbackMode`, `ProctoringPreset = "standard" | "strict" | "maximum" | "custom"`, `PROCTORING_PRESETS`
(§6.1 ki table), `presetOf(policy)`, `ContestGroup { label; points; from; to }` (test ke 1-based kram ki range),
`EligibilityRule = { kind: "open" } | { kind: "domains"; domains } | { kind: "list"; emails } | { kind: "class"; classId }`,
`VerdictCode`, `verdictChar` (A/W/T/M/R/E). `packages/core/src/integrity.ts` — `IntegrityKind`, `CaseState`,
`INTEGRITY_RULES` (§5.10, ek hi jagah, tested), `nextCaseState(from, action)`, `publicEligible(case, now)`. Dono
`core/src/index.ts` aur (web ke kaam wale) `core/src/browser.ts` se export.

### 4.3 Store modules (`packages/store/src/*`, `store/src/index.ts` se export; har method org leta, `withScope`)

| Module | Methods |
|---|---|
| `contest-store.ts` `ContestStore` | `list(scope)`, `get(scope, id)`, `bySlug(scope, slug)`, `create(scope, draft)`, `update(scope, id, seen, patch)`, `move(scope, id, from, to, by)` (state, optimistic), `problems(scope, contestId)`, `putProblem`, `removeProblem`, `registrations(scope, contestId, page)`, `registration(scope, contestId, learnerId)`, `register(learnerScope, draft)`, `withdraw`, `saveCheck`, `linkAttempt(scope, registrationId, invitationId, attemptId)`, `disqualify`, `claimDevice(scope, attemptId, device, takeover) → "ok" \| "in_use" \| "took_over" \| "changed"`, `activeDevice(scope, attemptId)`, `touchDevice(scope, attemptId, device, status)`, `wall(scope, contestId, page)` (devices + latest media + counts ek query me), `createEyeLink`, `claimEyeLink(codeHash, phone)`, `eyeState`, `touchEye`, `addWarning`, `warnings(scope, attemptId)`, `ackWarning`, `startPause`, `endPause`, `pauses(scope, contestId)`, `addSubmission`, `setVerdict`, `pending(limit)`, `submissions(scope, contestId, filter)`, `boardRows(scope, contestId, until?)`, `voidSubmission`, `similarity(scope, contestId)`, `upsertPairs`, `decidePair` |
| `integrity-store.ts` `IntegrityStore` | `open(scope, draft)` (attempt + kind par upsert, saboot jodta), `cases(scope, filter)`, `get(scope, id)`, `decide`, `countersign`, `fileAppeal(learnerScope, …)`, `decideAppeal`, `forLearner(learnerScope)`, `finalise(now)` (deadline nikle cases `final_at`) |
| `code-counter-store.ts` `CodeCounterStore` | `bump(scope, attemptId, questionId, kind: "runs" \| "submits", max): Promise<number \| null>` (null = seema paar; `UPDATE … SET n = n + 1 WHERE n < max RETURNING n`) |
| `export-job-store.ts` `ExportJobStore` | `queue`, `next(now)` (`contest_export_next`), `heartbeat`, `finish`, `fail`, `list(scope, contestId)`, `get`, `countDownload`, `expire(now)`, `revokeForContest(scope, contestId)` |
| `proctor-store.ts` (badlav) | `ProctorEventKind` + naye kinds, `MediaKind` + `screen`/`phone`/`room`; `addEvent(scope, attemptId, kind, at, options?: { detail?, source? })`; `addMedia(…, options?: { trigger?, eventId? })` (bytes bhi likhe); `events()` me `id`, `detail`, `source`; naya `latest(scope, examId)` (har attempt + kind ki aakhri photo, `proctor_media_latest_idx`) |

## 5. API contract

### 5.1 Permissions (`staff-auth.ts`; sirf code, koi role migration nahi)

Naye: **`contest:read`** (owner, author, invigilator, reviewer, viewer, content_editor, content_reviewer),
**`contest:export`** (owner, reviewer, content_reviewer; `PERSON_ONLY` + `NEEDS_TWO_FACTOR` + `UNTIL_VERIFIED`),
**`integrity:decide`** (owner, reviewer; `PERSON_ONLY` + `NEEDS_TWO_FACTOR`). Purane jahan theek baithte:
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

**Staff (tag Contests, `staffAuth`), `packages/api/src/contest-routes.ts`**

| # | Method + path | Permission | Request → response | Audit |
|---|---|---|---|---|
| 1 | `GET /contests` | `contest:read` | query `state?` → `contestListResponse` | |
| 2 | `POST /contests` | `content:edit` | `contestDraftBody` → `contestResponse` | `contest.created` |
| 3 | `GET /contests/:contestId` | `contest:read` | → `contestResponse` (settings, problems: letter, title, points, groups, checkedAt; tests ki ginti, content nahi) | |
| 4 | `PUT /contests/:contestId` | `content:edit` (scheduled ke baad samay/scoring = `content:publish`) | `contestPatchBody` (`seen` stamp) → `contestResponse` | `contest.changed` (pehle/baad) |
| 5 | `POST /contests/:contestId/problems` | `content:edit` + `content:read` | `contestProblemsBody` `{ problems: [{ problemId?, letter, points, groups? }] }` → `contestResponse` | `contest.problems_changed` |
| 6 | `PUT /contests/:contestId/problems/:letter` | `content:edit` | `contestProblemPatchBody` → `contestResponse` | same |
| 7 | `DELETE /contests/:contestId/problems/:letter` | `content:edit` | → 204 | same |
| 8 | `POST /contests/:contestId/problems/:letter/check` | `content:read` | `problemCheckBody` `{ language, source }` → `problemCheckResponse` (har test: status, time) | |
| 9 | `POST /contests/:contestId/problems/:letter/rejudge` | `content:publish` | `reasonBody` → `{ queued }` | `contest.rejudged` |
| 10 | `POST /contests/:contestId/schedule` | `content:publish` | → `contestResponse` (409 `not_ready` + kami ki list) | `contest.scheduled` |
| 11 | `POST /contests/:contestId/unschedule` | `content:publish` | → `contestResponse` (sirf jab 0 registration) | `contest.unscheduled` |
| 12 | `POST /contests/:contestId/cancel` | `content:publish` | `reasonBody` → `contestResponse` | `contest.cancelled` |
| 13 | `GET /contests/:contestId/registrations` | `contest:read` | query `page`, `state` → `registrationsResponse` | |
| 14 | `POST /contests/:contestId/registrations/:registrationId/disqualify` | `attempt:void` | `reasonBody` → 204 | `contest.disqualified` |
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
| 25 | `POST /contests/:contestId/attempts/:attemptId/extend` | `attempt:extend` | `extendBody` → `{ expiresAt }` (`ExamService.extendTime`) | ledger `time_extended` |
| 26 | `POST /contests/:contestId/end` | `content:publish` | `reasonBody` → `contestResponse` | `contest.ended_early` |
| 27 | `POST /contests/:contestId/attempts/:attemptId/void` | `attempt:void` | `reasonBody` → 204 (`ExamService.voidAttempt`) | ledger `attempt_voided` + audit |
| 28 | `POST /contests/:contestId/submissions/:submissionId/void` | `attempt:void` | `reasonBody` → 204 | `contest.submission_voided` |
| 29 | `GET /contests/:contestId/similarity` | `attempt:review` | query `letter?`, `decision?` → `contestSimilarityResponse` | |
| 30 | `POST /contests/:contestId/similarity/run` | `attempt:review` | → `{ pairs }` | |
| 31 | `PUT /contests/:contestId/similarity/:letter/:a/:b` | `attempt:review` (`void_*` = `attempt:void`) | `similarityDecisionBody` → 204 | `contest.similarity_decided` |
| 32 | `GET /contests/:contestId/integrity` | `attempt:review` | query `state`, `kind`, `severity` → `integrityCasesResponse` | |
| 33 | `POST /contests/:contestId/integrity` | `attempt:extend` | `manualCaseBody` `{ attemptId, summary, evidence }` → `integrityCaseResponse` | `integrity.case_opened` |
| 34 | `GET /contests/:contestId/integrity/:caseId` | `attempt:review` | → `integrityCaseResponse` (saboot ke links + appeal) | |
| 35 | `POST /contests/:contestId/integrity/:caseId/decision` | `integrity:decide` | `caseDecisionBody` `{ outcome: clear \| confirm, reason }` → `integrityCaseResponse` | `integrity.case_decided` |
| 36 | `POST /contests/:contestId/integrity/:caseId/countersign` | `integrity:decide` (doosra insaan) | `reasonBody` → `integrityCaseResponse` | `integrity.case_countersigned` |
| 37 | `POST /contests/:contestId/integrity/:caseId/appeal-decision` | `integrity:decide` (teesra insaan) | `appealDecisionBody` → `integrityCaseResponse` | `integrity.appeal_decided` |
| 38 | `POST /contests/:contestId/results/publish` | `content:publish` | → `contestResponse` (pending similarity ho to 409 `pairs_pending`) | `contest.results_published` |
| 39 | `GET /contests/:contestId/candidates/:attemptId` | `attempt:review` | → `contestCandidateResponse` (identity, media list sab kinds, events, submissions, devices, eye, origins, cases, warnings, pauses) | |

Photos ke liye purana `GET /attempts/:attemptId/proctoring/photos/:mediaId` (`attempt:read`) hi naye kinds par;
response par `cache-control: private, max-age=300` (photo badalti nahi).

**Exports (tag Contests), `packages/api/src/contest-export-routes.ts`** — sab `contest:export`, sab audit
`contest.exported` `{ contestId, what, rows }`:

| # | Method + path | Response |
|---|---|---|
| 40 | `GET /contests/:contestId/board.csv`, `board.xlsx` | final unfrozen board (IST, har problem ka column) |
| 41 | `GET /contests/:contestId/registrations.csv` | registrations + system check |
| 42 | `GET /contests/:contestId/submissions.csv` | har submission (code ke bina) |
| 43 | `GET /contests/:contestId/similarity.csv` | jodiyan + faisle |
| 44 | `GET /contests/:contestId/events.csv` | ≤ 200,000 rows turant; zyada par 409 `use_export_job` |
| 45 | `GET /contests/:contestId/audit.csv` | `audit_log` jahan `detail->>'contestId'` ya target contest/exam/attempts |
| 46 | `GET /contests/:contestId/integrity.csv` | cases + appeals |
| 47 | `GET /contests/:contestId/candidates/:attemptId/report.pdf` | §5.12 ki PDF |
| 48 | `POST /contests/:contestId/exports` | `exportRequestBody` `{ kind, attemptId? }` → 202 `exportJobResponse` (`contest.export_requested`) |
| 49 | `GET /contests/:contestId/exports` | `exportJobsResponse` |
| 50 | `GET /contests/:contestId/exports/:jobId` | `exportJobResponse` |
| 51 | `POST /contests/:contestId/exports/:jobId/link` | `exportLinkResponse` `{ url, expiresAt }` (15 min; `contest.export_link`) |
| 52 | `GET /exports/:token` | open (token saboot): stream download, decrypt chalte-chalte (`contest.export_downloaded`) |
| 53 | `DELETE /contests/:contestId/exports/:jobId` | 204 (object delete, `revoked`) |

**Learner (tag Practice, `learnerAuth`), `packages/api/src/contest-learner-routes.ts`** — prefix
`/practice/:site/proctored-contests` (purane `/practice/:site/contests` practice contests ke rehte; 3B ki file nahi chhooti):

| # | Method + path | Request → response | Limit |
|---|---|---|---|
| 54 | `GET /practice/:site/proctored-contests` | (session optional) → `learnerContestListResponse` | 2/s |
| 55 | `GET /practice/:site/proctored-contests/:slug` | → `learnerContestBriefResponse` (letters + points, title start se pehle nahi; rules; signals; eligibility; meri registration) | 2/s |
| 56 | `POST …/:slug/registration` | `registrationBody` `{ displayName, adult, rulesVersion }` → `registrationResponse` | 0.2/s, burst 5 |
| 57 | `DELETE …/:slug/registration` | → 204 (lobby se pehle) | same |
| 58 | `POST …/:slug/check` | `systemCheckBody` → 204 | 0.2/s |
| 59 | `POST …/:slug/check/upload` | ≤ 512 KB bytes, phenk diye jaate → `{ ms }` | 1/min |
| 60 | `POST …/:slug/enter` | `enterBody` `{ deviceId, consent?, camera, takeover? }` → `enterResponse` `{ attemptToken, attemptId, resumed, revealAt, endsAt }`; 409 `consent_required` (notice), 409 `device_in_use`, 403 `not_registered` / `lobby_closed` / `late_entry_closed` / `disqualified` / `camera_required` | 0.2/s, burst 5 |
| 61 | `GET …/:slug/board` | query `page` → `publicBoardResponse` (freeze ke saath, apni row) | 1/s |
| 62 | `GET …/:slug/result` | → `learnerResultResponse` | 1/s |
| 63 | `GET /practice/:site/integrity` | → `learnerCasesResponse` (sirf countersigned, clear nahi) | 1/s |
| 64 | `GET /practice/:site/integrity/:caseId` | → `learnerCaseResponse` | 1/s |
| 65 | `GET /practice/:site/integrity/:caseId/evidence/:mediaId` | apni photo, `image/jpeg` (sirf jo case ke saboot me) | 2/s |
| 66 | `POST /practice/:site/integrity/:caseId/appeal` | `appealBody` `{ body }` → `learnerCaseResponse` | 0.05/s |

**Attempt (tag Candidate, `attemptToken`)**, same file: har request par header `x-parikshaa-device` (§5.9):

| # | Method + path | Request → response |
|---|---|---|
| 67 | `GET /attempts/me/contest` | → `contestAttemptResponse` (letters → questionId, points, groups ke label/points; revealAt, endsAt, frozen, feedback, meri standing, warnings, paused, eye, policy) |
| 68 | `POST /attempts/me/contest/beat` | `beatBody` (deviceId, visible, focus, fullscreen, screenShare, cameraOn, face, eye, online, queued) → `beatResponse` (state, now, endsAt, revealAt, paused, warnings, announcements, eye, boardVersion); andar `ExamService.heartbeat` |
| 69 | `POST /attempts/me/contest/run` | `contestRunBody` `{ letter, language, source, input? }` → `candidateRunResponse` (purana shape) |
| 70 | `POST /attempts/me/contest/submit` | `contestSubmitBody` → `contestVerdictResponse` (`verdict`, `passed?`, `total?`, `firstFailed?`, `score?`, `groups?`, `cases?` feedback ke hisaab se, `penaltyMinutes?`, `queued`) |
| 71 | `GET /attempts/me/contest/submissions` | query `letter?` → `ownSubmissionsResponse` |
| 72 | `GET /attempts/me/contest/board` | → `publicBoardResponse` |
| 73 | `POST /attempts/me/contest/warnings/:warningId/ack` | → 204 (+ event `warning_ack`) |
| 74 | `POST /attempts/me/screen-snapshots` | `screenSnapshotBody` `{ image, trigger, eventId? }` → 204 (≤ 300 KB, JPEG) |
| 75 | `POST /attempts/me/eye-link` | → `eyeLinkResponse` `{ code, url, expiresAt, qr: { size, modules } }` (`qrcode-generator` server par; web me nayi dependency nahi) |
| 76 | `GET /attempts/me/eye` | → `eyeStateResponse` |
| — | `POST /attempts/me/proctor-events` (purana, `proctoring-routes.ts`) | body me naye kinds + `detail?` + `at` (client ka samay, clamp hota) |
| — | `POST /attempts/me/snapshots`, `/identity`, `/submit`, `/code/:questionId/timeline`, `GET /attempts/me`, `/announcements` (purane) | waise hi; `revealAt` se pehle `GET /attempts/me` me `questions: []` |

**Phone (tag Proctoring)**:

| # | Method + path | Security | Request → response |
|---|---|---|---|
| 77 | `POST /eye/:code/claim` | open (code saboot) | `eyeClaimBody` `{ deviceId }` → `eyeClaimResponse` `{ eyeToken, everySeconds, endsAt, title }` |
| 78 | `POST /eye/me/photos` | `eyeToken` | `eyePhotoBody` `{ image, kind: "phone" \| "room" }` → 204 (≤ 250 KB / room ≤ 400 KB, max 8) |
| 79 | `POST /eye/me/events` | `eyeToken` | `eyeEventsBody` → 204 |

### 5.3 Rate limits aur seemaen

| Kya | Seema |
|---|---|
| Attempt ki har request | purana `rate-limit.ts` (10/s, burst 60) |
| Beat | 1 / 5 s, burst 3 (attempt) |
| Run | 0.5/s burst 10 + durable `MAX_RUNS_PER_QUESTION` 100 |
| Submit | 0.2/s burst 5 + `max_submits_per_problem` (default 50) durable |
| Webcam snapshots | `2 × lambai/interval + 10` + event wale 60 tak; ≤ 250 KB |
| Screen snapshots | `2 × lambai/interval + 10` + event wale 60; ≤ 300 KB |
| Phone photos | `2 × lambai/everySeconds + 10`; ≤ 250 KB; room ≤ 8 × 400 KB |
| Proctor events | batch ≤ 50, attempt me kul ≤ 5,000 (uske baad sirf ginti, ek `detail.capped`) |
| Export | ek contest par ek user 1/min; org me 3 jobs line me; ek API process me ek job chale |
| Wall | staff purana per-org limit (100/s); console 5 s par, page 24 |

### 5.4 Service (`packages/api/src/*`)

- **`contest.ts` `ContestService`**: `list`, `get`, `create`, `update`, `addProblems` (`PracticeStore.problemsByIds`
  se question copy, `storedTests` ke saath; doosri org ka problem ho to `TestSets.load` → `TestSets.keep(targetOrg)`),
  `setProblem`, `removeProblem`, `checkProblem` (`ExamService.checkReference` ka storedTests wala roop),
  `rejudge`, `schedule` (exam window: naya `InvitationService.setWindowSystem`; `revealAt = starts_at`; `durationMs =
  ends_at − (starts_at − lobby)`), `unschedule`, `cancel`, `registrations`, `disqualify`; learner: `learnerList`,
  `brief`, `register`, `withdraw`, `saveCheck`, `enter` (registration → `InvitationService.inviteSystem` agar
  invitation nahi → `InviteCodes.issue(orgId, invitationId)` se code → `InvitationService.redeem(code, consent, camera, ip, ua)`
  → `SessionLock.claim`);
  attempt: `attemptView`, `beat`, `run`, `submit`, `ownSubmissions`, `ackWarning`; boards: `publicBoard`,
  `staffBoard`, `result`; live: `live`, `submissions`, `submission`, `announce`, `warn`, `pause`, `resume`,
  `extend`, `end`, `voidAttempt`, `voidSubmission`, `candidate`, `publishResults`. Learner pehchaan:
  `PracticeService.learner(site, bearer)` (sirf call; `practice.ts` badalta nahi).
- **`contest-board.ts`**: `icpcBoard`, `ioiBoard`, `rank`, `BoardCache` (§5.8).
- **`contest-lock.ts` `SessionLock`**: `claim`, `check(claims, deviceHeader, ip)` (`requireAttempt` ka hook).
- **`contest-eye.ts` `EyeLinks`**: code (HMAC, `candidate-report.ts` `ReportLinks` jaisa), `EyeTokens` (JWT, audience
  `parikshaa-eye`), `claim`, `photo`, `events`.
- **`contest-similarity.ts`**: `contestPairs(submissions, starter)` (§5.11).
- **`integrity.ts` `IntegrityService`**: `evaluate(orgId, attemptId)` (rules), `openManual`, `cases`, `get`,
  `decide`, `countersign`, `decideAppeal`, `forLearner`, `appeal`, `evidenceImage`.
- **`contest-sweep.ts` `ContestSweep.tick()`** (har 15 s, `pg_try_advisory_lock` se ek hi process): lobby
  kholna; `scheduled → live` (T par); `live → ended` (end par, har attempt `closeIfExpired`); `ended → reviewing`
  (similarity + `IntegrityService.evaluate` sab attempts par); pending submissions ka rejudge; `third_eye_lost`
  (60 s bina phone photo) aur `camera_off` (3 interval bina webcam photo) server events; appeal deadlines →
  `IntegrityStore.finalise`; export expiry.
- **`service.ts` (ExamService) badlav**: options `{ judge?: JudgeQueue; tests?: TestSets; counters?: CodeCounterStore }`;
  `#run(question, answer, tests, ownInput, orgId, lane)`; `judgeSubmission(access, questionId, answer)` (andar ka,
  har test ka status/samay/memory deta; `submitCode` isi ko bula kar kaat-chhant karta); `revealAt` se pehle
  `candidateState` me `questions: []` aur `runCode`/`submitCode`/`submitAnswer`/`saveDraft` par
  `AttemptError("contest_not_started")`; pause me `AttemptError("contest_paused")` (423); `createContestExam(orgId,
  exam, by)` aur `updateContestExam` (system; `ContestService` apni permission pehle jaanchta); `createExam` aur
  `PUT /exams/:id` contest exam par 409 `managed_by_contest`; `listExams` me `mode` dikhe (console "Contest" chip).
- **`invitation-service.ts`**: naye `inviteSystem(orgId, examId, draft)` (actor ke bina; `candidateRef =
  "learner:<id>"`, email aur naam learner ke; koi message nahi jaata) aur `setWindowSystem(orgId, examId, window)`
  (purane `setWindow` ka logic, `exam:write` ke bina, invitations bhi khiskata; extend/pause isi se).
- **`proctoring.ts`**: `EVENT_NEEDS` naye kinds: `tab_visible`, `blur`, `focus`, `copy_blocked`, `paste_blocked`,
  `large_paste`, `drop_blocked` → `browserEvents`; `fullscreen_return`, `resize` → `browserEvents ||
  fullscreen?.enforce`; `right_click`, `print_screen`, `key_blocked`, `devtools_key` → `blockKeys`; `devtools` →
  `devtools`; `no_face`, `many_faces`, `face_turned`, `face_back`, `camera_blocked`, `face_check_unavailable` →
  `faceCheck`; `virtual_camera` → koi bhi camera (`identity` ya `snapshotEverySeconds`); `offline`, `online`,
  `warning_ack` → hamesha; `auto_submit` → `fullscreen?.autoSubmitAfter != null`. `SERVER_ONLY` set (page inhe nahi
  bhej sakta, 400): `session_takeover`, `device_changed`, `network_changed`, `third_eye_paired`, `third_eye_lost`,
  `third_eye_back`. Saath me `screenSnapshot`, media caps (§5.3), `detail` ki jaanch (flat object, ≤ 8 keys,
  string ≤ 80).
- **`privacy.ts`**: `noticeFor(settings, policy)` (§7.3), retention + erasure (§7.4–7.5).

### 5.5 Judge ka raasta

1. **Tests:** `submitCode` → `judgeSubmission` → `question.storedTests` ho to `TestSets.testsOf(orgId, question)`
   (sha256/bytes/count/hidden jaanch ke saath; `TestsUnavailable` = `judge_error`, rejudge line me), warna
   `question.tests`. Run sirf samples: `storedTests.samples` (row me hi, storage nahi padhta) ya apna input.
2. **Lane:** `exam.policy.mode === "contest"` → `JudgeQueue.run(request, "contest")` (har 4 contest par 1 practice,
   `CONTEST_SHARE`); baaki exams aaj ki tarah seedhe runner (hiring ka behaviour nahi badalta). `JudgeBusy` par
   answer pehle hi ledger me commit (time wahi gina jaata), row `verdict = 'pending'`, client ko `queued: true`
   ("Judge vyast: submission line me, samay abhi ka gina gaya"); sweeper 10 s me dobara.
3. **Time limit:** wave-3 seam ka helper `limitsFor(question, language)` (core; `timeMsByLanguage[language] ??
   timeMs`) `#run` me. Agar seam ne `service.ts` me pehle hi laga diya to C1 sirf test jodta. Runner ka zod
   (`runner/src/server.ts:36`) `timeMsByLanguage` hata deta, isliye ek hi `timeMs` bheja jaata.
4. **Counters:** `CodeCounterStore.bump` (DB) `#runs`/`#submits` Maps ki jagah; `counters` na ho (purane tests) to Map.
5. **Feedback:** `first_failure` → verdict + `firstFailed` (sirf number); `all_verdicts` → har test ka status, hidden
   ka content kabhi nahi (purana `submitCode` niyam); `samples_only` → sirf visible tests. Kabhi bhi hidden test ka
   input, output, stdout, stderr nahi.
6. **IOI groups:** `groups` me range (`from`–`to`) poori pass → group ke points; groups na hon → `points × weighted
   passed/total` (purana `scoreTests`).
7. **Row:** submit ke baad `contest_submissions` me `verdicts` (har test ka akshar), `times_ms`, `max_*`,
   `first_failed`, `score`; board cache ka version badhta.

### 5.6 Pause aur extend

Poora contest pause: `contest_pauses` row (attempt NULL), `exam_contests.paused_at`; run/submit 423
`contest_paused`, client `PausedOverlay`. Resume par ruka hua samay `d`: `ends_at += d`, exam window `closesAt += d`,
har khule attempt ko `ExamService.extendOpen(actor, examId, d, "Contest paused")` (ledger `time_extended`). Ek
candidate ka pause: wahi, sirf `extendTime` us attempt par. ICPC minute contest ke start se, poore-contest ke pause
ghata kar (`minutesAt(at) = (at − start − pausedBefore(at)) / 60_000`); ek candidate ka pause uske minute nahi
badalta (use sirf samay wapas milta). Extend (`+N`): wahi `ends_at`/window/`extendOpen`.

### 5.7 Lobby aur reveal

Window `opensAt = starts_at − lobby_minutes`: lobby me `enter` attempt banata (consent, camera, identity, phone pehle
ho jaate). `revealAt = starts_at`: isse pehle `GET /attempts/me` me `questions: []`, Run/Submit 403. Problems lobby
khulte hi lock (exam frozen jab koi attempt ho). Late entry: `starts_at + late_entry_minutes` ke baad naya `enter`
403 `late_entry_closed`; pehle se bana attempt resume ho sakta. End sabke liye ek: `hardClose` (`deadlineOf`).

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
  submissions `?` (ICPC: "+? (2)", IOI: purana score + "?"). Apni row hamesha live (USER-FLOWS F13). Staff board
  kabhi frozen nahi. `results = 'after_review'` me end ke baad bhi frozen rehta jab tak `publishResults`.
- **Cache:** har contest ke do view (public frozen, staff) process me; key = (contest, max seq, freeze/paused flag);
  5 s se zyada purana nahi (practice ke `BOARD_KEEP_MS` jaisa). 2,000 attempts × 26 problems < 50 ms (test).
  Public page 100 rows + apni row + ±5 padosi; `boardVersion` beat me, client tabhi refetch karta.
- **Naam:** registration ka `display_name` (public); staff ko asli naam + email bhi.

### 5.9 Session lock (`contest-lock.ts`)

1. Client har contest tab me `crypto.randomUUID()` banata, `sessionStorage` `parikshaa.contest.<slug>.device`.
   Server sirf `sha256` rakhta.
2. `enter`: `ContestStore.claimDevice(attempt, device, takeover)`. Koi aur `active` device jiska `last_seen_at`
   `LOCK_STALE_MS` (45 s = 3 beat) ke andar → 409 `device_in_use` `{ since, lastSeenAt, sameNetwork }`. Client
   pooche "Is device par laao?" → `takeover: true` → purana `superseded`, naya `active`, server event
   `session_takeover` `{ sameNetwork, uaChanged }`. Purana stale ho → chupchap badlav + `device_changed`.
3. Har `/attempts/me/*` request: `server.ts` `requireAttempt` me lab check ke baad naya hook
   `options.sessionLock?.check(claims, request.headers["x-parikshaa-device"], request.ip)`. Contest attempt na ho → turant
   theek (exam ids ka 60 s cache). Device active nahi → 409 `session_superseded` → client `SupersededScreen`.
   Active device ka cache har process me 5 s (DB sach): do process ke beech ≤ 5 s ki khidki, test me likhi.
4. Beat `ip_hmac` badla dekhe → `network_changed` (sirf sanket; mobile hotspot aam hai).
5. Exam jo contest nahi, unpar koi badlav nahi.

### 5.10 Integrity: rules aur case ka safar

**Rules** (`core/src/integrity.ts` `INTEGRITY_RULES`; HV §6 ki thresholds se mel), `ended` par aur har 5 min live:

| Kind | Rule (attempt me) | Severity |
|---|---|---|
| `tab_switches` | `tab_hidden` + 2 s se lambe `blur` > 5 / > 15 | warn / high |
| `fullscreen_exits` | > 3 / `autoSubmitAfter` tak pahunche | warn / high |
| `paste_outside` | `paste_blocked` ≥ 3, ya record mode me `large_paste` ≥ 1 | warn |
| `devtools` | `devtools` ≥ 1 ya `devtools_key` ≥ 3 | warn |
| `no_face` | kul > 60 s / > 5 min | warn / high |
| `many_faces` | ≥ 1 (photo ke saath) | high |
| `face_turned` | kul > 3 min | warn |
| `camera` | `virtual_camera` ≥ 1 / `camera_off` + `camera_blocked` kul > 2 min | high / warn |
| `screen_share` | `screen_share_off` ≥ 1 / kul > 2 min | warn / high |
| `second_screen` | ≥ 1 | high |
| `voice` | ≥ 3 | warn |
| `sessions` | `session_takeover` ≥ 2, ya `device_changed` + `network_changed` saath | warn |
| `third_eye` | `third_eye_lost` kul > 3 min | warn |
| `offline` | kul > 5 min | warn |
| `identity` | identity person ne `rejected` kiya, ya maanga tha aur nahi diya | high |
| `proxy` | `ProxyService` report: wahi photo doosre attempt me, ya wahi device doosri registration par | high |
| `similarity` | sirf reviewer ke "Open case" se (jodi par), dono taraf alag case | high |
| `manual` | invigilator ka observation | warn |

Case me `evidence` = `[{ type: "event" | "media" | "pair" | "submission" | "note", id, at }]`; rule ke kinds ke
events + unke aas-paas (±2 min) ki photos apne aap.

**Safar:** `open` → reviewer `clear` (band; learner ko kabhi nahi dikhta) ya `confirm` (wajah) → **doosra** reviewer
`countersign` (tabhi learner ko notice, `appeal_deadline = now + appeal_days`) → appeal na aaye to deadline par
`final_at` → appeal aaye to `appealed` → teesra insaan (na decider, na countersigner) `upheld` ya `overturned`
(`final_at`). `publicEligible = final_at IS NOT NULL AND state IN ('confirmed','upheld')`. Public score page baad ka
tukda isi ko padhega. Result page par open cases ki sirf ginti ("1 cheez review me"), detail nahi.

### 5.11 Contest-wide similarity (`contest-similarity.ts`)

Har letter, har bhasha: har attempt ka aakhri accepted (na ho to aakhri) submission + har `accepted` submission.
`fingerprintsOf` (core, K 5, W 4) − starter ke prints − **aam prints** (jo ≥ 5% submissions me hon: fast-IO templates,
`#include` blocks). Inverted index (print → submissions) se sirf wahi jodiyan jo kam se kam `MIN_FINGERPRINTS` share
karein; `similarity = shared / min(size)`; ≥ `REPORT_AT` (0.7) → `contest_similarity` (purane faisle bache rehte).
2,000 submissions/letter: O(n · k) ke paas, test me < 2 s. Side-by-side: dono code + shared token ranges highlight.
Faisle: `cleared`, `void_a`/`void_b`/`void_both` (`voidSubmission` + board dobara), `case` (dono ke `similarity`
case). Results publish se pehle har `pending` jodi par faisla zaroori. Bacha khatra: ek bhasha se doosri me anuvaad
(C++ → Java) nahi pakadta; "idea" share karna nahi pakadta.

### 5.12 Exports (`contest-export.ts`, `contest-report.ts`, `contest-csv.ts`)

- **Turant (stream):** CSV `results-routes.ts` jaisa (BOM, `csvCell` formula se bachav, IST), XLSX `xlsx()`.
- **Candidate report PDF** (`contest-report.ts`, `pdf.ts` me naya `Page.image(x, top, w, h, jpeg)` DCTDecode;
  PNG ID photo par "ZIP me dekho" box): page 1 pehchaan (selfie + ID, decision, device, IP HMAC, registration,
  system check), page 2 photos ki patti (webcam, screen, phone; har ek ke neeche IST samay; zyada ho to har 10 min ki
  ek + har event wali), page 3+ event timeline (samay, kind, source, detail), har submission (letter, samay, bhasha,
  verdict, har test ka akshar + samay, code monospace wrap), similarity jodiyan, integrity cases + faisle + appeal.
  Seema 10 MB; zyada ho to "Baaki ZIP me".
- **ZIP job:** `POST …/exports` → `contest_export_jobs` → worker: `fflate` `Zip` streaming (`ZipPassThrough` JPEG ke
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
  scoreboard.csv  scoreboard-frozen.csv  registrations.csv  submissions.csv  events.csv
  similarity.csv  integrity-cases.csv  appeals.csv  audit.csv  devices.csv  warnings.csv  pauses.csv
  candidates/<display-name>__<attemptId>/
    report.pdf  events.csv
    identity/selfie.jpg  identity/id.jpg
    webcam/<IST>.jpg  screen/<IST>.jpg  phone/<IST>.jpg  room/<n>.jpg
    code/<letter>/<n>-<verdict>-<IST>.<ext>
    playback/<letter>.json   (core `replay` se ops)
```

  Kinds: `everything`, `code` (code + submissions + playback + CSVs; chhota), `media` (sirf photos, parts), `data`
  (sirf CSVs), `candidate` (ek candidate ka sab).
- **Link:** `POST …/link` → token = base64url(payload `{ job, user, exp }`) + HMAC-SHA256 (`EXPORT_LINK_SECRET`),
  15 min; `GET /exports/:token` bucket se padh kar chunk-by-chunk decrypt karke stream; har download audit + `downloads`
  ginti. Range nahi (pehla roop).
- **Erasure:** kisi attempt ka erasure → us contest ki sab `ready` jobs `revoked` + object delete (unme uska data tha).

## 6. Web proctoring client

Detectors naye folder `packages/web/src/proctor/*` me (exam ke `proctoring.ts` ko nahi chhoote; baad me hiring exams
bhi le sakte). `useStrictProctoring(transport, policy, phase)` sab jodta; `transport` C0 ka interface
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

IP + device record hamesha (koi toggle nahi). Canvas/WebGL fingerprinting **nahi** (DPDP: kam se kam data).

### 6.2 Detectors

| Detector (file) | Kaise | Events (`detail`) | Threshold | Galat sanket se bachav |
|---|---|---|---|---|
| Full screen (`fullscreen.ts`) | Start button (gesture) par `requestFullscreen({ navigationUI: "hide" })`; Chromium me `navigator.keyboard.lock(["Escape"])` (ESC dabaye rakhna padta); `fullscreenchange` | `fullscreen_exit` `{ n }`, `fullscreen_return` `{ awayMs }`, `auto_submit` `{ reason: "fullscreen_exits", n }`, `resize` `{ w }` (full screen me split view) | har exit gina; `autoSubmitAfter` par submit | screen share ka picker / permission prompt full screen gira dete: `expectExit(reason, 5 s)` us khidki ko nahi ginta; iPhone par full screen API nahi = contest desktop-only |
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
| Device (`device.ts`) | `sessionStorage` id, header `x-parikshaa-device` | (server: `session_takeover`, `device_changed`, `network_changed`) | — | — |
| Beat + net (`beat.ts`, `event-queue.ts`) | §6.7 | `offline`/`online` `{ awayMs }` | 45 s bina beat = away (wall) | — |
| Phone (`EyeApp.tsx`, `eye.ts`) | §6.6 | `third_eye_paired`/`lost`/`back` (server) | 60 s bina photo = lost | iPhone background me camera rukta: guide me "mat chhuo" |

Events 50 ke batch me 5 s par (purana); `many_faces`, `devtools`, `screen_share_off`, `fullscreen_exit`,
`virtual_camera` turant. `pagehide` par `fetch(…, { keepalive: true })` (Authorization header ke saath;
`sendBeacon` header nahi bhej sakta).

### 6.3 Full screen overlay

Start (ya lobby ka "Full screen me jao") ek user gesture se. Bahar nikalte hi: event, `FullscreenOverlay` poore page
par, workspace `inert` + blur, statement ka DOM hata (screenshot me problem na aaye), timer chalta rehta. Ginti "2/5";
`autoSubmitAfter − 1` par laal "Agla exit = submit". Wapas button `requestFullscreen` (gesture). Nth exit par client
`POST /attempts/me/submit` + `auto_submit`; server bhi `fullscreen_exit` gin kar `≥ N` par attempt band karta (agar
client na bheje: client hi event na bheje to server nahi jaanta, ye §7 me likha). Har auto action audit (system).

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
  (`deploy/vercel/build-output.mjs` ka route).
- **Lazy:** `face-model.ts` sirf `faceCheck` par `import()` hota, aur **lobby me** load (start par kuch naya nahi
  aata). Chunk `face-*.js`. Agla sudhaar: `face-api.esm-nobundle.js` (23 KB) + `@tensorflow/tfjs-core` +
  `tfjs-backend-webgl` + `tfjs-converter` alag (tree-shake), ~200 KB ka andaaza.

### 6.5 Screen photo (getDisplayMedia stream se)

`screen.ts` ka `ScreenShare` naya `readonly stream: MediaStream` dikhata (aur doc comment badalta: ab Strict+ me
photo hoti). `screen-snapshots.ts`: `ImageCapture(track).grabFrame()` (Chromium), warna `<video>` → canvas; lambi
taraf max 1280 px, JPEG q0.5; 300 KB se bada to q0.35. Interval + blur > 2 s + `second_screen` + `devtools` par.
`frameRate: 1` (purana) CPU bachata. System check me preview "Ye dikhega" aur salaah "Niji cheezein band karo".
Tab hidden me timers throttle hote (≥ 1 s), stream chalta rehta: blur wali photo phir bhi.

### 6.6 Phone third eye

1. Lobby step 4: `POST /attempts/me/eye-link` → code (HMAC, 5 min, ek baar, sirf is attempt ka; DB me sha256) + QR
   (server ke `qrcode-generator` modules, web SVG banata) + 8 akshar ka code.
2. Phone `/eye/<code>` (`main.tsx` me naya `/eye/` branch → lazy `contest/EyeApp.tsx`) → `POST /eye/:code/claim`
   (phone ka device id). Code ke andar hi org + link id (HMAC, invitation ke `InviteCodes` jaisa), isliye claim
   us org ke scope me hota. Jawab: `eyeToken` (JWT `parikshaa-eye`, attempt ke end + 1 h tak; DB scope = us attempt
   ka candidate scope, isliye purani `proctor_media_candidate` INSERT policy chalti). Code `claimed_at` (dobara nahi).
3. Phone: piche ka camera, Wake Lock, guide, kamra scan (4 × `room`), phir har `everySeconds` (30) `phone` photo
   640 px q0.6.
4. Laptop beat me `eye: "paired" | "lost" | "none"`; sweeper 60 s bina photo → `third_eye_lost` (source `server`),
   wapas → `third_eye_back`. Laptop par `EyeLostBanner`, wall par chip.
5. Phone ka net gaya: aakhri 5 photo memory me, wapas aate hi asli samay ke saath.

### 6.7 Offline aur reconnect

Beat har 15 s (`POST /attempts/me/contest/beat`). Do beat fail ya `navigator.onLine = false` → `OfflineBanner`; code
har badlav par `localStorage` (`drafts.ts` jaisa) me; Run/Submit "Net aane par"; events `localStorage`
`parikshaa.contest.<attempt>.events` (max 500) me, wapas aate hi asli `at` ke saath. Server `at` ko
`[attempt start, abhi]` me clamp karta, aur 10 min se purane par `detail.late: true`. Webcam/screen photos offline me
aakhri 5 tak memory me. Samay chalta rehta (hard close); lamba net jaana invigilator ko wall par "offline" dikhta, woh
`extend` de sakta. `offline` events ka jod integrity rule me (> 5 min).

### 6.8 Budgets aur CSP

| Chunk (gzip KB) | Budget | Kab load |
|---|---|---|
| `ContestApp-*.js` / `.css` | 30 / 5 | `/practice/<site>/contest*` |
| `ContestWorkspace-*.js` / `.css` | 22 / 4 | lobby ke baad |
| `proctor-*.js` | 12 | lobby |
| `face-*.js` | 350 | sirf `faceCheck`, lobby me |
| `EyeApp-*.js` / `.css` | 10 / 2 | sirf phone |
| `CodeEditor-*.js` (purana) | 240 | workspace |
| Console `Contests-*.js` / `.css` | 30 / 5 | Contests section |
| Console `ContestLive-*.js`, `ContestReview-*.js`, `ContestWizard-*.js`, `ContestDownloads-*.js` | 16, 14, 16, 6 | apne tab par |
| Console `index-*.js` | 187 (purana; +≤ 1 KB: View, nav, `request`/`download`) | — |

USER-FLOWS §3 "workspace JS < 450 KB editor ke baad" Strict me `face-*.js` ke saath paar hota: chhoot (Faisla), kyunki
woh lobby me aata, start ke LCP raaste par nahi. Vite manifest test: `ContestWorkspace` me `face-*` ka static import
nahi. **CSP:** `script-src` waisa hi (upar). `permissions-policy` (`page-headers.ts` `baseHeaders`) me
`display-capture=(self), fullscreen=(self), screen-wake-lock=(self), keyboard-map=(self)` jodna (camera/microphone
pehle se `self`). Agar kabhi MediaPipe: `pagePolicy` me sirf `/practice/*/contest/*` par `'wasm-unsafe-eval'`.

## 7. Security aur privacy

### 7.1 Threat model

| Cheat ka tareeka | Rokna | Pakadna | Bacha khatra |
|---|---|---|---|
| Doosri tab/app me jawab dhoondhna | Full screen ki zid + overlay; Strict me screen share | `tab_hidden`/`blur` + us pal ki screen photo | Standard me screen nahi dikhti (sirf event) |
| AI/web se paste | `block_outside` | `paste_blocked`, `large_paste`, playback me typing ki raftaar, similarity | Doosre device se dekh kar type karna |
| Screen capture se chhupne wale AI overlay (Cluely jaise) | — | hotkey/blur kabhi-kabhi | **Bada**: browser se pakadne ka daava nahi (LV "Nahi banayenge"); SEB/live interview hi |
| Doosra insaan kamre me | — | webcam + `many_faces` + awaaz + phone photo | Camera ke bahar se fusfusana / parchi |
| Phone haath me | — | `face_turned`, phone photo (desk) | Chhupa doosra phone; neeche dekhna aam hai isliye pitch nahi |
| Doosra laptop/tablet desk par | — | phone photo, webcam ka kona | Camera aur phone ke bahar |
| Doosri monitor | Maximum me start band | `second_screen` (Chromium), poori screen share | Firefox/Safari; HDMI mirror/capture card |
| Nakli camera (OBS, recorded video) | Maximum me start band | `virtual_camera` label, chehra ka na badalna (reviewer) | Label badla hua virtual camera |
| Proxy (koi aur baithe) | — | selfie + ID + insaan ka faisla, `ProxyService` (wahi photo, wahi device), on-demand photo compare | Hamshakl; nakli ID |
| Ek insaan do accounts | Ek learner ek registration | wahi device/IP doosri registration par (`proxy` case) | Alag device + alag insaan |
| Do device par saath | Session lock | `session_takeover`, `device_changed` | — |
| Contest ke dauraan code share (collusion) | — | contest-wide similarity, samay ka mel | Idea share; bhasha badal kar likhna |
| Problem pehle leak | `revealAt` tak server kuch nahi deta; brief me sirf letter + points; private pool | staff ke problem kholne ka audit | Staff ke andar se leak |
| Hidden tests nikalna (program input print kare) | Hidden ka input/output/stdout kabhi nahi; max 50 submit | — | Verdict par binary search (ICPC penalty aur seema se mehnga) |
| Client badal kar detectors band | — | server: photo cadence (3 interval bina photo = `camera_off`), beat ka gayab hona, `fullscreen` claim vs screen photo | **Bada**: badla hua browser nakli events bhej sakta; live video/SEB hi |
| Devtools se page chhedna | keys band | size heuristic, `devtools_key` | Undocked devtools doosri screen par |
| Remote desktop (AnyDesk/TeamViewer) | — | screen photo me dikh sakta | Pakka nahi; SEB rokta |
| VM me browser | — | — | Nahi pakadta; SEB VM pakadta |
| Net kaat kar offline cheat | — | offline gaps + kul samay rule | Chhota gap |
| Client ki ghadi badalna | Server ka samay hi deadline | `at` clamp | — |
| Judge par hamla (fork bomb) | runner sandbox + queue (purana) | — | — |
| Staff ka photos ka galat istemal | role + 2FA exports | har export/download audit | Screen se photo khinchna |
| Galat flag public ho jaana | decide + countersign + appeal + alag insaan | — | Reviewers ka ek jaisa jhukav |

**Live video (row 106) kya jodta:** lagaataar camera + screen + mic, photo ke beech ka sab; insaan live dekhta, turant
baat; recording appeal me saboot. **Safe Exam Browser (row 108) kya jodta:** doosre apps, screen capture tools, remote
desktop, VM, OS clipboard band; overlay AI tool bhi zyaadatar band. Par sirf Windows/macOS/iPad; Linux, Chromebook,
Android par nahi: isliye lab/college ke liye.

### 7.2 Seedha: kya rukta, kya pakda jaata, kya bachta

- **Rukta (browser jitna rok sakta):** bahar ka paste, statement copy, right-click, drag-drop, print, devtools keys,
  doosre device par saath chalana, start se pehle problems, hidden tests, Maximum me doosri screen/nakli camera ke saath
  start.
- **Pakda jaata (sanket → case → insaan):** §6.2 ki saari list + similarity + proxy.
- **Bachta:** §7.1 ke "Bada" rows. Owner aur learners ko kabhi "cheating impossible" nahi kehna; kehna "har koshish
  record hoti hai aur insaan dekhta hai".

### 7.3 DPDP notice ke badlav (`privacy.ts`)

`COLLECTED` (sab exams ka, hash me) waisa hi. Naya `noticeFor(settings, policy)` = `noticeOf(settings)` + policy se
bani lines `PROCTOR_LINES` (+ Hindi `PROCTOR_LINES_HI`), `PROCTOR_NOTICE_VERSION = 2` hash me. Jo policy me chalu,
wahi line; isliye sahmati theek usi ko commit karti jo bataya gaya. Lines (English, jaisi dikhengi):

| Kab | English | हिंदी |
|---|---|---|
| `screenShare` + photos | "Your whole screen, shared for the whole contest. A picture of it is taken every few minutes and when you leave this page. Close anything personal before you start." | "पूरी प्रतियोगिता के दौरान आपकी पूरी स्क्रीन साझा होगी। हर कुछ मिनट में, और जब आप यह पेज छोड़ें, उसकी एक तस्वीर ली जाती है। शुरू करने से पहले निजी चीज़ें बंद कर दें।" |
| `faceCheck` | "Your camera's picture is checked on your own device for no face, more than one face, or a face turned away. The picture is not sent for this; only that it happened, and when." | "आपके कैमरे की तस्वीर आपके अपने डिवाइस पर जाँची जाती है: कोई चेहरा नहीं, एक से ज़्यादा चेहरे, या चेहरा दूसरी ओर। इसके लिए तस्वीर भेजी नहीं जाती; सिर्फ़ यह कि ऐसा हुआ, और कब।" |
| `thirdEye` | "A second camera: your phone, placed to see your desk, screen and hands. It takes a photo every half minute, and four photos of the room before you start." | "एक दूसरा कैमरा: आपका फ़ोन, जो आपकी मेज़, स्क्रीन और हाथ देख सके। यह हर आधे मिनट में एक फ़ोटो लेता है, और शुरू करने से पहले कमरे की चार फ़ोटो।" |
| `blockKeys` / `clipboard` / `devtools` | "Which keys and menus were blocked (copy, paste from outside, right-click, print, developer tools), and when." | "कौन-सी कुंजियाँ और मेनू रोके गए (कॉपी, बाहर से पेस्ट, राइट-क्लिक, प्रिंट, डेवलपर टूल), और कब।" |
| `singleDevice` | "The device you sit on and your network's address, kept as codes that cannot be read back, so the contest runs on one device at a time." | "आप जिस डिवाइस पर बैठे हैं और आपके नेटवर्क का पता, ऐसे कोड के रूप में जिन्हें वापस पढ़ा नहीं जा सकता, ताकि प्रतियोगिता एक समय में एक ही डिवाइस पर चले।" |
| hamesha (contest) | "If a reviewer confirms that a rule was broken, a second reviewer agrees, and it stands after your appeal, it is shown on your public Parikshaa integrity record: which contest, when, and what. Nothing is published before that." | "अगर कोई समीक्षक पुष्टि करे कि नियम टूटा, दूसरा समीक्षक सहमत हो, और आपकी अपील के बाद भी वह फ़ैसला बना रहे, तो वह आपके सार्वजनिक Parikshaa ईमानदारी रिकॉर्ड पर दिखेगा: कौन-सी प्रतियोगिता, कब, और क्या। उससे पहले कुछ भी प्रकाशित नहीं होता।" |
| hamesha (contest) | "Photos and screen pictures are deleted {N} days after the results are published; your scores and confirmed findings stay." | "फ़ोटो और स्क्रीन की तस्वीरें परिणाम प्रकाशित होने के {N} दिन बाद मिटा दी जाती हैं; आपके अंक और पुष्ट निष्कर्ष बने रहते हैं।" |

Purani baat "screen is never captured" (`proctoring.ts` header, `screen.ts` doc, `ProctoringPolicy.screenShare` ka
comment, F1 §6.2) Strict/Maximum par ab sach nahi: teeno comments badlenge aur T "Faisle" me entry (§9.3).
Standard/purane exams par screen ka kuch nahi liya jaata.

### 7.4 Retention

| Data | Kitne din | Kaise |
|---|---|---|
| Webcam/screen/phone/room photos | results publish + `media_keep_days` (default 90), ya org ka `retentionDays` jo pehle | `PrivacyService.sweep` me naya kadam: rows delete + `media_trash` (0066 ka raasta) |
| Kisi khule/appealed case ke saboot wali photos | case `final_at` + 30 din tak ruke | sweep case dekh kar chhodta |
| Events, submissions, devices, warnings, pauses | attempt ke saath (org retention) | crypto-shred + delete |
| Exports | 7 din | sweeper delete, `expired` |
| Pakka public case | text summary (kind, contest, kab, faisla) jab tak record public; photos nahi | — |
| Registrations | account delete tak | learner erase par naam/email jaisa `learners` (0013 comment) |

### 7.5 Erasure

Learner/candidate erasure → har contest attempt par `PrivacyService.erase` (data key shred: photos, events ke sealed
fields, code nahi padha ja sakta), `contest_devices` + `contest_eye_links` delete, us contest ke exports `revoked`.
Public integrity record ka sawaal (account delete par pakka case dikhe ya nahi) owner ke paas (§10). Tab tak: account
delete = public profile hi nahi, to record nahi dikhta; case row `learner_id` NULL karke org ke paas.

### 7.6 Kam umar (minors)

DPDP s.9: 18 se kam ke data par verifiable parental consent, aur bachchon ki "tracking ya behavioural monitoring" par
rok; proctoring yahi hai. Exemptions (rules) hum par lagte ya nahi, ye vakeel bataye. **Tab tak:** proctored contest
`adults_only = true` (registration par 18+ declaration; na ho to "Abhi sirf 18+"). Owner/vakeel ke faisle par guardian
consent ka flow (guardian email + OTP, alag notice) naya tukda.

## 8. Build plan: lanes

### 8.1 Kram aur niyam (SF §2 jaise)

- Owner ka kram: **wave 3 pehle**. Ye lanes file me wave 3 se takraati nahi (§8.3), par usage limit (ek account par
  4–5 workflows) ki wajah se: wave-3 seam → 3A–3D chalu → jagah milte hi **C0** (coordinator, chhota) →
  C1–C5 parallel → C6. Har lane apne worktree `/home/user/wt/<lane>`, branch `claude/contest-<lane>`, base = C0 ke baad
  ki `claude/learn-v2`.
- C0 ke baad `docs/openapi.json` final shape me (stubs 501 dete), isliye C3/C4 asli contract par UI bana sakte.
- Har lane: `npm run check` (flock), web/console par `npm run build:clients` + `npm run budget` + `npm run lint:css`,
  route/schema badla to coordinator merge ke baad `npm run openapi`. Saajhi files sirf C0 ya coordinator.
- Har lane ke PR me T ki rows (§9) ka status badalta.

### 8.2 Lanes

**C0 · Contract seam** · S (coordinator, sabse pehle)

- Owns (naye): `packages/store/migrations/0091_exam_contests.sql` … `0095_contest_exports.sql` (poora DDL, §4.1),
  `packages/store/src/migrate-0091.test.ts`, `packages/core/src/contest.ts`, `packages/core/src/integrity.ts`
  (+ unit tests), `packages/api/src/contest-schemas.ts` (sab zod, §5.2 ke naam), `packages/api/src/contest-routes.ts`,
  `contest-learner-routes.ts`, `contest-export-routes.ts` (poore schemas ke saath routes, handler 501 `not_built`),
  store skeletons `contest-store.ts`, `integrity-store.ts`, `code-counter-store.ts`, `export-job-store.ts`
  (class + method signatures, `throw`), `packages/web/src/contest/client.ts` (`ContestClient`: §5.2 ke har learner +
  attempt + phone route ka method, types), `packages/web/src/proctor/transport.ts` (`ProctorTransport`),
  `packages/console/src/contest-api.ts` (`ContestApi`), placeholders `packages/console/src/components/Contests.tsx`,
  `ContestDownloads.tsx` (ek line ke component, C4/C5 lete).
- Saajhi files (sirf jodna): `core/src/domain.ts` (§4.2), `core/src/index.ts`, `core/src/browser.ts`,
  `store/src/index.ts`, `store/src/proctor-store.ts` (sirf types), `api/src/staff-auth.ts` (§5.1),
  `api/src/server.ts` (ServerOptions `contests?`, `contestLearner?`, `integrity?`, `contestExports?`,
  `sessionLock?`; tag "Contests"; scheme `eyeToken`; teen `register…Routes`; `requireAttempt` me hook),
  `api/src/openapi.ts`, `api/src/openapi.test.ts` (`open` set + 2), `api/src/assemble.ts`,
  `api/src/testing/harness.ts` (stubs final constructor signature ke saath; ExamService ko `judge`, `tests`,
  `counters` de diye), `web/src/api.ts` (`ParikshaaClient` constructor me optional `extraHeaders`),
  `console/src/api.ts` (public `request<T>(path, init)` + `download(path)`), `console/src/App.tsx` (View `contests`,
  lazy, tabs `{ label: "Contests", permission: "contest:read", group: "assess", icon: Trophy }`, `SECTION_OF`,
  `pageTitle`, `PAGE_NOTE`), `bundle-budget.json` (§6.8 ki entries), `docs/openapi.json`, T rows (§9).
- Kaam: [ ] migrations + test [ ] core types + presets + rules [ ] zod [ ] route stubs + openapi [ ] permissions +
  tests [ ] server hook (no-op) [ ] clients ke signatures [ ] console nav [ ] budgets [ ] T me plan rows.
- Tests: migration (fresh + 0090 data par), RLS smoke (learner sirf apni registration, candidate sirf apna device),
  `staff-auth` grants, `PROCTORING_PRESETS`/`INTEGRITY_RULES` unit, openapi (forbidden names, tags, `open`).
- Done: `npm run check` hara; `docs/openapi.json` me §5.2 ke saare 82 naye operations; console index ≤ 187.

**C1 · API + store** · L

- Owns: `packages/store/src/contest-store.ts`, `integrity-store.ts`, `code-counter-store.ts` (+ `*.test.ts`);
  `packages/api/src/contest.ts`, `contest-board.ts`, `contest-lock.ts`, `contest-eye.ts`, `contest-similarity.ts`,
  `integrity.ts`, `contest-sweep.ts` (+ tests), `contest-routes.ts`, `contest-learner-routes.ts` (handlers),
  `contest-routes.test.ts`, `contest-learner-routes.test.ts`; badlav: `packages/api/src/service.ts` (§5.4),
  `proctoring.ts`, `proctoring-routes.ts` (events body, screen-snapshots), `invitation-service.ts` (`inviteSystem`),
  `privacy.ts` (§7.3–7.5), `packages/store/src/proctor-store.ts` (implementation).
- May-touch (coordinator ke saath): `contest-schemas.ts` (C0 ka; badlav PR note me), `assemble.ts` (agar asli deps
  ka order badle).
- Kaam: [ ] stores [ ] ExamService: storedTests, lane, `limitsFor`, counters, `revealAt`, pause, `judgeSubmission`,
  `managed_by_contest` [ ] ContestService setup + schedule + window [ ] learner register/check/enter bridge
  [ ] session lock + hook [ ] beat [ ] run/submit + `contest_submissions` + pending rejudge [ ] board ICPC/IOI/freeze
  + cache [ ] live wall query [ ] warnings, announcements, pause/resume/extend/end/void [ ] eye links + tokens +
  phone routes [ ] proctoring kinds + caps + server events [ ] similarity [ ] integrity rules + cases + appeals
  [ ] sweeper [ ] DPDP notice + retention + erasure.
- Tests: route matrix (har permission: owner/invigilator/reviewer/content_reviewer/viewer/api key; 2FA ke bina 403
  `two_factor_required`); storedTests problem 100+ tests par judge; cpp 1000 / python 3000 runner tak; do ExamService
  instances ek counter; `revealAt` se pehle 403 + `questions: []`; hidden test ka koi content kisi response me nahi;
  device lock (in_use, takeover, superseded, stale); pause ke baad time aur ICPC minute; board unit (tie, compile error,
  freeze `?`, apni row, void bahar; 2,000 × 26 < 50 ms); similarity (template filter, 2,000 < 2 s); case safar (decide →
  countersign alag insaan → appeal → teesra insaan; clear kabhi learner ko nahi); eye code (expiry, ek baar, doosra
  attempt mana); notice hash policy badalne par badle; erasure exports revoke karta.
- Done: sab stubs asli; `npm run check` hara; `npm run openapi` me shape nahi badla (badla to C0 se tay).

**C2 · Proctoring client + detectors** · L

- Owns (naye): `packages/web/src/proctor/fullscreen.ts`, `focus.ts`, `clipboard.ts`, `keys.ts`, `devtools.ts`,
  `face.ts`, `face-model.ts`, `virtual-camera.ts`, `screen-snapshots.ts`, `device.ts`, `beat.ts`, `event-queue.ts`,
  `useStrictProctoring.ts` (+ `*.test.ts`), `packages/web/src/contest/EyeApp.tsx`, `eye.css`,
  `packages/web/src/contest/eye.ts`, `scripts/copy-face-model.mjs`, `packages/web/public/proctor-model/**`
  (generated, `.gitignore` me ya commit: lane tay kare, PR note me); badlav: `packages/web/src/screen.ts` (`stream`,
  doc), `packages/web/src/main.tsx` (`/eye/` branch), `packages/api/src/page-headers.ts` (permissions-policy),
  `packages/web/package.json` (`@vladmandic/face-api` + `prebuild`; lockfile coordinator).
- Kaam: [ ] har detector + events + thresholds (§6.2) [ ] full screen overlay ka state machine (UI C3 ka, logic yahan)
  [ ] face model lazy + backend fallback + state machine [ ] screen photo [ ] virtual camera [ ] event queue +
  keepalive [ ] beat + offline [ ] phone app [ ] CSP/permissions [ ] model copy.
- Tests: fake timers + fake streams; face state machine nakli detector se (jsdom me WebGL nahi); clipboard registry
  (andar ka paste chale, bahar ka ruke); `expectExit` khidki; queue persist + flush; `page-headers.test.ts`; vite
  manifest (face lazy).
- Done: `useStrictProctoring` C3 ke liye taiyaar; budgets `proctor-*` ≤ 12, `face-*` ≤ 350, `EyeApp-*` ≤ 10.

**C3 · Learner contest UI** · L

- Owns (naye): `packages/web/src/contest/ContestApp.tsx`, `ContestList.tsx`, `ContestBrief.tsx`, `SystemCheck.tsx`,
  `Lobby.tsx`, `ContestWorkspace.tsx`, `ContestBoard.tsx`, `ContestResult.tsx`, `IntegrityCase.tsx`,
  `overlays.tsx`, `contest.css` (+ `*.test.tsx`); `packages/web/src/contest/client.ts` (C0 ke baad; methods ka
  andar); badlav: `packages/web/src/PracticeRoot.tsx` (`/practice/<site>/contest` branch, `LearnApp`/`PracticeApp`
  se pehle).
- Reuse bina badle: `@parikshaa/brand/kit` (`FocusBar`, `Panes`, `usePanes`, `PaneHead`, `Seg`, `Empty`, `Skeleton`,
  `ErrorState`, `OfflineBanner`, `FirstTime`), `components/CodeEditor.tsx` (lazy), `components/code-meta.ts`,
  `components/IdentityCapture.tsx`, `camera.ts`, `ParikshaaClient`.
- Kaam: [ ] L1–L12 (§3.1) [ ] overlays [ ] lobby steps + countdown + reveal [ ] workspace panes + Run/Submit +
  verdict views + drawer tabs [ ] board + result + case/appeal [ ] desktop-only block [ ] 5 haalatein har screen.
- Tests: har screen (loading, error, offline, khaali, pehli baar), register flow, lobby step kram, reveal par problems,
  overlays (`inert`), superseded, paused, axe 1440/390/320 dono theme.
- Done: mock `contest-brief`/`contest-live`/`contest-result` jaisa (screenshot compare); budgets.

**C4 · Console: admin, live, review** · L

- Owns (naye): `packages/console/src/components/Contests.tsx` (C0 placeholder ki jagah), `ContestWizard.tsx`,
  `ContestLive.tsx`, `ContestCandidate.tsx`, `ContestReview.tsx`, `ContestResults.tsx`, `Contests.css`
  (+ `*.test.tsx`); `packages/console/src/contest-api.ts` (C0 ke baad).
- Reuse bina badle: `kit.tsx`, `Proctoring.tsx` (`ProctoringReview`), `Playback.tsx` (`PlaybackDrawer`), brand `ui`.
- Kaam: [ ] A1–A8 (§3.3) [ ] wizard validation + preset cards + notice preview [ ] wall (pages, sort, thumbs lazy)
  [ ] candidate drawer [ ] similarity side-by-side [ ] case drawer + countersign [ ] Gate/2FA haalatein ("Needs
  two-step sign-in") [ ] `ContestDownloads` ko lazy jodna.
- Tests: fake client (`Library.test.tsx` jaisa), axe, permission gating (invigilator ko void nahi dikhta), wizard save.
- Done: mock `adm-contests` jaisa; budgets.

**C5 · Exports + reports** · M

- Owns (naye): `packages/api/src/contest-export.ts`, `contest-report.ts`, `contest-csv.ts` (+ tests),
  `contest-export-routes.ts` (handlers), `contest-export-routes.test.ts`, `packages/store/src/export-job-store.ts`
  (+ test), `packages/console/src/components/ContestDownloads.tsx` (+ test); badlav: `packages/api/src/pdf.ts`
  (`Page.image`), `packages/api/src/storage.ts` (`putStream`, `getStream`; `BlobStore` interface ke bahar, sirf
  `SupabaseStorage` + test ka memory roop).
- Kaam: [ ] CSV/XLSX sab [ ] candidate PDF photos ke saath [ ] ZIP job: stream, encrypt, parts, manifest, worker,
  expiry, revoke [ ] signed link + stream decrypt [ ] Downloads center UI.
- Tests: CSV formula injection, IST; PDF me JPEG (bytes parse); ZIP: manifest sha256 = andar ki files, part ≤ seema,
  at-rest ciphertext (plaintext JPEG magic nahi), link 15 min baad 401, har download audit, 2FA ke bina 403; erasure par
  revoke.
- Done: A9 se har export chalta; 2,000 candidate fixture par `code` job < 2 min.

**C6 · E2E + load** · M (C1–C5 ke baad; load harness C1 ke saath shuru ho sakta)

- Owns (naye): `packages/e2e/tests/contest-learner.spec.ts`, `contest-console.spec.ts`, `contest-eye.spec.ts`,
  `packages/e2e/fixtures/face.y4m` (ek public-domain/CC0 chehre se 320×240, 1 frame), `packages/e2e/src/contest-exam-load.ts`,
  `packages/e2e/contest-exam-2000.txt` (nateeja); badlav: `packages/e2e/package.json` (`contest-exam-load` script).
- Chromium: `test.use({ launchOptions: { args: ["--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
  "--use-file-for-fake-video-capture=fixtures/face.y4m"] }, permissions: ["camera", "microphone"] })`
  (`proctoring.spec.ts` jaisa); screen share ke liye `addInitScript` se `getDisplayMedia` ki jagah
  `canvas.captureStream()` (settings `displaySurface: "monitor"`), kyunki headless me asli screen nahi. Doosra page
  phone (`devices["Pixel 7"]`) QR code se.
- Kaam: [ ] learner: register → check → lobby (consent, identity, phone) → reveal → run/submit (WA phir AC) → full
  screen exit overlay → paste blocked → finish → result [ ] console: schedule (TOTP) → wall me tile + warning → void
  submission → case decide/countersign → appeal → publish → exports [ ] load: 2,000 nakli candidates exam raaste par
  (enter, beat 15 s, Strict cadence ki nakli photos 25/120 KB, runs/submits `contest-load.ts` ke pattern se).
- Done: Chromium par sab hare; load: 0 error, beat p95 < 300 ms, snapshot p95 < 800 ms, verdict p95 likha
  (`JUDGE_CONCURRENCY` 32 par lakshya < 10 s), ingest MB/s likha.

### 8.3 File ownership (koi do lane ek file nahi; wave 3 se koi takraav nahi)

| File | Contest lane | Wave 3 me |
|---|---|---|
| `store/migrations/0091`–`0095`, `migrate-0091.test.ts` | C0 | — |
| `core/src/contest.ts`, `core/src/integrity.ts` | C0 | — |
| `core/src/domain.ts`, `core/src/index.ts`, `core/src/browser.ts` | C0 (sirf jodna) | wave-3 seam (`content-markers` export, `limitsFor`): seam pehle, C0 baad me rebase |
| `store/src/index.ts` | C0 | — (wave 1/2 me 1F, 2H) |
| `store/src/proctor-store.ts` | C0 types → C1 implementation | — |
| `store/src/contest-store.ts`, `integrity-store.ts`, `code-counter-store.ts` | C0 skeleton → C1 | — |
| `store/src/export-job-store.ts` | C0 skeleton → C5 | — |
| `api/src/contest-schemas.ts` | C0 | — |
| `api/src/contest-routes.ts`, `contest-learner-routes.ts` | C0 stubs → C1 | — |
| `api/src/contest-export-routes.ts` | C0 stubs → C5 | — |
| `api/src/contest.ts`, `contest-board.ts`, `contest-lock.ts`, `contest-eye.ts`, `contest-similarity.ts`, `integrity.ts`, `contest-sweep.ts` | C1 | — |
| `api/src/service.ts` | C1 | wave-3 seam `limitsFor` (seam pehle; 3A–3D nahi chhoote) |
| `api/src/proctoring.ts`, `proctoring-routes.ts`, `invitation-service.ts`, `privacy.ts` | C1 | — |
| `api/src/contest-export.ts`, `contest-report.ts`, `contest-csv.ts`, `pdf.ts`, `storage.ts` | C5 | — |
| `api/src/staff-auth.ts`, `server.ts`, `openapi.ts`, `openapi.test.ts`, `assemble.ts`, `testing/harness.ts` | C0 | — |
| `api/src/page-headers.ts` | C2 | — |
| `api/src/schemas.ts` | **koi contest lane nahi** | wave-3 seam (`questionSchema` limits, `candidateQuestion` limits) |
| `api/src/practice.ts`, `practice-routes.ts`, `prep.ts`, `prep-routes.ts`, `content-view.ts`, `media-routes.ts` | **koi nahi** (sirf `PracticeService.learner()` ko call) | 3B |
| `api/src/content-publish.ts`, `content-uploads.ts`, `content-reproject.ts`, `store/src/content-store.ts` | **koi nahi** | 3A |
| `store/src/practice-store.ts` | **koi nahi** (sirf `problemsByIds` call) | — |
| `web/src/proctor/*` | C2 | — |
| `web/src/contest/EyeApp.tsx`, `eye.css`, `eye.ts`, `scripts/copy-face-model.mjs`, `web/public/proctor-model/**` | C2 | — |
| `web/src/screen.ts`, `web/src/main.tsx`, `web/package.json` | C2 | — |
| `web/src/contest/client.ts`, `web/src/proctor/transport.ts` | C0 → C3 (`transport.ts` C0 ke baad C2) | — |
| `web/src/contest/` baaki sab (`ContestApp`…`contest.css`) | C3 | — |
| `web/src/PracticeRoot.tsx` | C3 | — |
| `web/src/api.ts` | C0 (`extraHeaders`) | — |
| `web/src/learn/*` (LearnWorkspace, LearnApp, data, screens, launch, CodeRun…) | **koi nahi** | 3C (+ 3D sirf naye) |
| `web/src/practice/client.ts`, `web/public/sw.js` | **koi nahi** | 3C |
| `brand/src/markdown.tsx`, `brand/src/code-view.tsx` | **koi nahi** | 3D |
| `console/src/App.tsx`, `console/src/api.ts` | C0 | — |
| `console/src/contest-api.ts` | C0 → C4 | — |
| `console/src/components/Contests.tsx`, `ContestWizard.tsx`, `ContestLive.tsx`, `ContestCandidate.tsx`, `ContestReview.tsx`, `ContestResults.tsx`, `Contests.css` | C4 (Contests.tsx C0 placeholder ke baad) | — |
| `console/src/components/ContestDownloads.tsx` | C0 placeholder → C5 | — |
| `e2e/tests/contest-*.spec.ts`, `e2e/fixtures/face.y4m`, `e2e/src/contest-exam-load.ts`, `e2e/package.json` | C6 | — |
| `bundle-budget.json`, `docs/openapi.json`, `package-lock.json`, `docs/PREP-TRACKER.md`, LH, ye file | C0 / coordinator (lanes PR note me maangein) | wave 3 bhi: coordinator milata (sirf jodna) |

"C0 → C1" ka matlab: C0 merge ke baad file C1 ki; ek waqt me ek hi lane.

### 8.4 Wave 3 merge ke baad coordinator ka patch

1. `web/src/learn/LearnApp.tsx` `LAZY` me `contests` → lazy `../contest/ContestList.tsx` (prop `embedded`, Learn shell
   ke andar), placeholder hata.
2. `web/src/learn/launch.ts` `LAUNCH_SCREENS` me `"contests"` (owner ki haan par) + launch allow-list.
3. `web/src/learn/screens.ts` "contests" ka desc ("Proctored contests, rating").
4. Learn Aaj (home) ka contest card → agla registered contest (`data.tsx` me `useProctoredContests`).
5. `LearnWorkspace.tsx` ke `RunView`/`VerdictView`/statement ko `components/` me nikal kar `ContestWorkspace` ke saath
   saajha (dohraav hataana; optional).
6. `web/public/sw.js`: `/practice/<site>/contest*` ka shell live ke dauraan network-first (3C ke regex badlav ke baad
   jaanch); `proctored-contests` API pehle se `KEPT` me nahi.
7. Console `Practice.tsx` Contests tab par link "Proctored contests → Contests".
8. Agar wave-3 seam ne `limitsFor` exam raaste (`service.ts`) par nahi lagaya to C1 ka test pakka kare.
9. `e2e/tests/learn-shell.spec.ts` ka nav test jab contests screen dikhe.
10. Learn profile par integrity record ki jagah (public score ka tukda baad me).

## 9. Tracker ki rows aur acceptance

### 9.1 "Plan: aage kya banega" me (C0 ke PR me)

| # | Kaam | Blueprint | Kyun | Done kab | Status |
|---|---|---|---|---|---|
| 143 | **Proctored coding contest** ([learn/CONTEST.md](learn/CONTEST.md)): exam engine par contest mode, Learn learner ka bridge, Learn jaisa workspace, presets Standard/Strict/Maximum, live wall, ICPC/IOI + freeze, contest-wide similarity, integrity cases + appeal, sab downloads | F11, §9; owner 8 Dec | Owner ki maang: cheating-mukt contest, admin se sab, har detail download | 143a–143g ✅ aur §9.5 ke checks hare | ⬜ wave 3 ke baad |
| 143a | C0 contract seam (0091–0095, core types, zod, route stubs, clients, nav) | | | migration + openapi tests | ⬜ |
| 143b | C1 API + store (bridge, lock, judge storedTests + lane, board, similarity, integrity, sweeper, DPDP) | | | route matrix tests | ⬜ |
| 143c | C2 proctoring client (full screen, clipboard, keys, devtools, face-api, screen photos, virtual camera, offline, phone) | rows 105, 107 | | detector tests | ⬜ |
| 143d | C3 learner UI (L1–L12) | | | axe + screens | ⬜ |
| 143e | C4 console (wizard, live wall, review, results) | | | axe + tests | ⬜ |
| 143f | C5 exports (CSV/XLSX/PDF/ZIP job) | | | export tests | ⬜ |
| 143g | C6 e2e + 2,000 load (exam raasta) | | | Chromium e2e + load report | ⬜ |

Row 105 (G5 Strict) → 143c se 🟡/✅ (MediaPipe ki jagah face-api, Faisle). Row 107 (G7 third eye) → "lite" (photos)
143c me; LiveKit wala hissa row 106 ke saath. Rows 106, 108 ⬜ rehti, "Ruka hua kaam" me (§9.4).

### 9.2 §9 Contests table me nayi rows (shuru me ⬜; "Ek nazar me" Contests ki ginti badlegi)

| Feature | Status | Kahan | Note |
|---|---|---|---|
| Proctored contest (exam engine, contest mode) | ⬜ | `api/src/contest.ts`, `exam_contests` (0091) | Learn learner bridge, lobby, `revealAt` |
| Proctoring presets + strict detectors | ⬜ | `web/src/proctor/*`, `core/src/contest.ts` | Standard/Strict/Maximum, face-api apne origin se |
| Live wall + warning + pause | ⬜ | `console/.../ContestLive.tsx` | |
| ICPC/IOI scoreboard + freeze | ⬜ | `api/src/contest-board.ts` | practice ka ICPC alag rehta |
| Contest-wide similarity + faisla | ⬜ | `api/src/contest-similarity.ts` | |
| Integrity cases + appeal (public record ka aadhar) | ⬜ | `api/src/integrity.ts`, 0094 | public page baad me |
| Contest downloads (CSV/XLSX/PDF/ZIP) | ⬜ | `api/src/contest-export.ts` | |
| Phone third eye (photos) | ⬜ | `web/src/contest/EyeApp.tsx` | live video row 106 |
| Live video + recording | ⬜ | — | LiveKit account (Ruka hua kaam) |
| Safe Exam Browser | ⬜ | — | owner ki haan (Ruka hua kaam) |

### 9.3 "Faisle" me

| Sawaal | Faisla | Kab |
|---|---|---|
| Proctored contest kis par | Exam engine par contest mode + `exam_contests`; practice contests (0013) bina proctoring ke weekly ke liye rehte | 8 Dec 2026 (coordinator) |
| Chehra jaanch ka model | `@vladmandic/face-api` (MIT, weights npm me, WebGL, CSP nahi badalta) MediaPipe (F1 §6.1) ki jagah; adapter ke peeche | 8 Dec 2026 |
| Screen capture | Strict/Maximum me screen ki photos (pehle "screen kabhi capture nahi hoti"); nayi notice lines; Standard/purane exams me kuch nahi | 8 Dec 2026 |
| Integrity case | decide + countersign (doosra insaan) + appeal (teesra insaan); public sirf `final` | 8 Dec 2026 |
| Bundle chhoot | Strict workspace me `face-*.js` (~340 KB) 450 KB ki seema se bahar, lobby me load | 8 Dec 2026 |
| Kam umar | Proctored contest abhi sirf 18+ jab tak owner/vakeel na kahe | 8 Dec 2026 (owner ke jawab tak) |
| Fingerprint | Device id + UA hash + IP HMAC; canvas/WebGL fingerprinting nahi | 8 Dec 2026 |

### 9.4 "Ruka hua kaam" me (jab C0 shuru ho)

| Kaam | Kis cheez ka intezaar | Uske baad |
|---|---|---|
| Live video + recording (row 106) | LiveKit Cloud project; server env `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` (chat me nahi, seedha env); Egress ke liye Supabase Storage S3 keys; recording kitne din (salaah 30); mahine ka budget | `LiveVideo` interface, proctor wall par video, recording |
| Safe Exam Browser (row 108) | Owner ki haan; Windows + Mac test machine; labs SEB install karenge ya nahi | `.seb` config, Config Key hash jaanch |
| Kam umar ke learners | Vakeel se DPDP s.9 + rules par raay; guardian consent chahiye to kaisa | `adults_only` ka faisla, guardian flow |
| Contest din ka kharcha | Strict par 2,000 × 120 min ≈ 35 GB photos (Maximum ≈ 55–65 GB), ingest ≈ 60 Mbps peak; runner machines (`JUDGE_CONCURRENCY`) | Storage plan + runner size |

### 9.5 Acceptance checks

1. 0091–0095 fresh DB aur 0090 data wale DB par chalti; RLS: learner sirf apni registration/cases, candidate sirf apna
   device/eye/warnings.
2. Register → system check → lobby: `revealAt` se pehle `GET /attempts/me` me `questions: []`, Run/Submit 403
   `contest_not_started`; T par problems.
3. Kisi bhi Candidate/Practice response me hidden test ka input/output/stdout nahi; openapi forbidden names test hara.
4. 100+ `storedTests` wala problem poore set par judge; cpp 1000 ms / python 3000 ms runner tak.
5. Run/submit ginti do API process me ek (DB); 51va submit 429/403.
6. Doosra device 409 `device_in_use`; takeover ke baad purana 409 `session_superseded`; events.
7. Full screen exit par overlay + ginti; Maximum me 5 exit par attempt submitted, `auto_submit`, audit.
8. `block_outside`: bahar ka paste ruka, andar ka chala; record mode me 200+ char = `large_paste`.
9. Face fixture: chehra hata 12 s → `no_face` + ek webcam photo; do chehre → `many_faces`.
10. Screen share sirf poori screen; har N s `screen` media; share band → overlay + `screen_share_off`.
11. Phone: code ek baar, 5 min; `phone` photos; 60 s bina photo → `third_eye_lost` wall par.
12. 2 min offline: code local, events wapas asli samay ke saath, `offline`/`online`.
13. Wall: 200 candidates ka page API < 1 s; warning pahunchi + ack; pause par 423, resume par samay juda aur ICPC minute
    sahi.
14. Board: ICPC/IOI tie, compile error, freeze `?`, apni row, void bahar; 2,000 × 26 < 50 ms.
15. Similarity: template filter; void both → board badla; publish se pehle pending 409.
16. Integrity: rule se case; confirm bina countersign learner ko nahi; countersign alag insaan; appeal alag insaan;
    `publicEligible` sahi; clear kabhi learner ko nahi.
17. Exports: CSV formula-safe + IST; PDF me photos + timeline + code; ZIP manifest sha256 sahi, at-rest ciphertext,
    link 15 min, har download audit, 2FA ke bina 403; erasure par revoke.
18. DPDP: notice lines policy se, EN + HI; policy badle to hash badle; `enter` bina consent 409.
19. Budgets: §6.8; `face-*` lazy (manifest test); console index ≤ 187.
20. axe 0 serious/critical: L1–L12, E1, A1–A9 @ 1440/390/320, dono theme.
21. E2E Chromium (fake media flags): learner poora, console poora, phone.
22. Load 2,000 Strict: 0 error, beat p95 < 300 ms, snapshot p95 < 800 ms, verdict p95 report me.
23. Owner summary (§0) aur learner ke brief me "cheating impossible" kahin nahi; bacha khatra §7 me.

## 10. Owner ke sawaal

1. **Kam umar:** 18 se kam learners proctored contest de sakein? Haan ho to vakeel se DPDP s.9 par raay aur guardian
   consent ka tareeka. Tab tak sirf 18+.
2. **Public record aur account delete:** pakka case account delete ke baad bhi kahin dikhe ya nahi? (Salaah: nahi;
   org ke paas bina naam ke.)
3. **Photos kitne din:** results ke baad 90 din theek? (Kam = sasta aur DPDP me behtar; appeal ke liye kam se kam 30.)
4. **Four-eyes:** har confirm par doosra reviewer zaroori; jis org me ek hi reviewer ho (college) wahan kya? (Salaah:
   Parikshaa ke public contests me hamesha do; college ke liye baad me setting.)
5. **Maximum me 5 exit par apne aap submit** default rahe ya admin khud chalu kare?
6. **Live video (LiveKit) aur recording:** kab, kitna budget, recording kitne din?
7. **Safe Exam Browser:** colleges ke lab contests ke liye haan?
8. **Contest din:** 2,000 Strict par ~35 GB photos aur runner machines ka kharcha theek?
9. **Learn me kab dikhe:** wave 3 ke baad `LAUNCH_SCREENS` me "contests" jodein?
10. **Scoreboard par naam:** learner ka chuna hua naam (salaah) ya asli naam?
