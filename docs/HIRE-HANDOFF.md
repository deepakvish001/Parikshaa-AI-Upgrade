# Hire v2: kaam kahan tak pahuncha (handoff)

**Ye file kyun hai:** owner (12 Oct 2026): Claude ki limit khatam ho to doosre account ka Claude GitHub se judkar
**yahin se** kaam aage badhaye, poore context ke saath, aur koi kaam dobara na ho. Har account ka Claude isi file se
shuru karta hai aur isi ko update karta hai, isliye sab accounts sync me rehte hain. Owner hamesha ek hi prompt paste
karta hai ([RESUME-PROMPT.md](RESUME-PROMPT.md)). Wo [HANDOFF.md](HANDOFF.md) ke raaste yahan pahunchata hai.
Branch ya PR badle to pehle HANDOFF.md ki table update karo.

**Migration numbers (23 Dec 2026):** Learn ne 0097–0114 le liye (TUF-PARITY-PLAN §4); **Hire ki agli migration 0115 se**. Hire ki migration jab `staff_users_role_check` dobara likhe to `finance`, `moderator`, `support` roles rakhe (Learn 0101).

## 1. Naya session (kisi bhi account se): pehle ye, isi kram me

1. **Branch:** canonical branch aur PR [HANDOFF.md](HANDOFF.md) me likhe hain (abhi `claude/festive-maxwell-pb4k5v`,
   PR [#66](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/66); #65 merge ho chuka). Owner ne permission di hai ki har session
   usi branch par kaam aur push kare, chahe session ko koi aur branch mili ho.
   ```bash
   git fetch origin claude/festive-maxwell-pb4k5v && git checkout -B claude/festive-maxwell-pb4k5v origin/claude/festive-maxwell-pb4k5v
   ```
   Force-push kabhi nahi. Push se pehle `git pull --rebase origin claude/festive-maxwell-pb4k5v`.
2. **Doosra session to nahi chal raha?** Neeche §9 "Sessions" ki aakhri row dekho. Agar wo "chal raha" hai, aur branch
   ya `autosave/*` par 30 minute ke andar ka commit hai, to owner se poochho ki purana session band hai ya nahi. Ek
   waqt me ek hi session kaam kare.
3. **Adhoora kaam wapas lao:** §7 ka autosave restore chalao. Commit na hua kaam wahan hota hai. Saath me
   `.claude/live/state.md` padho: pichhle session ki task list, owner ka aakhri sandesh, aur Claude ke aakhri sandesh,
   jo ruke waqt chal rahe the. Uske hisaab se §3, §4, §5 theek karo agar wo purane hon.
4. **Apni entry:** §9 me nayi row jodo (tareekh, "chal raha"), commit + push.
5. **Padho:** `CLAUDE.md`, phir ye poori file, phir [HIRE-V2.md](HIRE-V2.md). HIRE-V2.md me **§10 "binding"** hai.
   Phir [hire/critique-security.md](hire/critique-security.md) aur [hire/critique-product.md](hire/critique-product.md)
   (S1–S24, P1–P22 ki detail). Jis slice par kaam ho, uske [hire/code-map/](hire/code-map/) bhi padho.
6. **Task list banao:** §3 ki tasks ko apne TaskCreate/todo me isi naam aur status se banao. Session ki task list
   GitHub par nahi jaati, isliye sach yahi table hai.
7. **Workflows:** §4 me koi workflow 🟡 ya ⬜ ho aur agla kaam usi par ruka ho, to use wahi se chalao (§4 ke niyam).
8. `npm ci`, phir §5 "Abhi chal raha" ka pehla `[~]` ya `[ ]` kadam uthao.
9. **Kaam karte waqt:** har kadam ke baad tests → `WIP(Hx): …` commit → push → §3, §4, §5 me status → push. Session
   khatam ho rahi lage (ya bada kaam poora ho), to §9 ki apni row me "kahan ruka" likho.

## 2. Owner ne kya maanga (12 Oct 2026)

Pehle sirf **Hire** poora banana aur launch karna:
- company job post kare, log apply karein;
- AI resume screen karke ek level tak shortlist kare;
- shortlisted ko OA/interview ka link email par jaaye. Test job ke hisaab se bane, company ke private question bank se,
  naye sawaal bhi;
- candidate test de, monitoring ho, cheating pakdi jaaye;
- sirf genuine aur achhe candidate aage badhein;
- aage ke rounds portal par hon, aur company aur candidate dono ek hi portal par final offer tak track karein.

Teen hisse: **candidate (user) ke pages, company ke pages, platform admin**. "Har level itna proper manage karo, itne
saare factor lagao ki final bachcha achha hi ho." Learn (user platform), college TPO aur scholarship **iske baad**.

## 3. Tasks (har session apni task list yahi se banaye)

| # | Task | Status | Note |
|---|---|---|---|
| T1 | Map existing Hire code against job→offer flow | ✅ | Workflow W1; output `docs/hire/code-map/` |
| T2 | Design the Hire pipeline (jobs, apply, AI screen, OA, integrity, rounds, offer, portals, admin) | ✅ | `docs/HIRE-V2.md` + §10 (critique ke faisle) |
| T2a | Design ka "fit" critique (design asli code se mel khata hai ya nahi) | ✅ | Workflow W3; W2 me ye hissa limit par ruka tha. H1 ke saath chalao |
| T3 | Build Hire slices with tests | 🟡 | H1, H2a, H2b, H2c ✅; H2d kadam 1 ✅, agla kadam 2 (§5). Build order H1 → H2 → H3 → H4 → H5 → H7 → H8 → H9 → H6 |
| T2b | Resume flow ki jaanch + fixes (W4) | ✅ | Zaroori fixes ho gaye; chhote baaki §5 me |
| T4 | Review, e2e, tracker, PR | ⬜ | H10 + poora review + PR #65 ko ready |

## 4. Workflows (multi-agent kaam): sthiti aur dobara chalane ke niyam

| # | Workflow | Script | Status | Output |
|---|---|---|---|---|
| W1 | Maujooda code ka naksha (6 agents) | [hire/workflows/w1-understand.js](hire/workflows/w1-understand.js) | ✅ | `docs/hire/code-map/*.md` |
| W2 | Design critique (security, product, fit) | [hire/workflows/w2-design-critique.js](hire/workflows/w2-design-critique.js) | ✅ security, product; fit → W3 (W2 dobara mat chalao) | `docs/hire/critique-*.md` |
| W3 | Sirf "fit" critique (W2 ka bacha hissa) | [hire/workflows/w3-fit-critique.js](hire/workflows/w3-fit-critique.js) | ✅ session 2 (Agent tool se; limit par ek baar ruka, wahin se poora). Dobara mat chalao | `docs/hire/critique-fit.md` + HIRE-V2.md §10 "Fit (F#)" |
| W4 | Resume flow ki jaanch (naya account ban kar, autosave test, kamiyan) | [hire/workflows/w4-handoff-verify.js](hire/workflows/w4-handoff-verify.js) | ✅ chal chuka (dobara mat chalao) | `docs/hire/handoff-verify.md`; zaroori fixes ho gaye, baaki §5 me |
| W5 | Autosave overwrite fix + H2c (pipeline) build, review, check | [hire/workflows/w5-h2c-pipeline.js](hire/workflows/w5-h2c-pipeline.js) | ✅ session 3 + 4 (Final check session 4 ne khud chalaya, token bachane ke liye; §4 ka niyam). Dobara mat chalao | H2c code + `docs/hire/h2c-review.md` |

**Niyam (sab sessions ke liye):**
- **Chalane se pehle:** workflow ki script `docs/hire/workflows/wN-<naam>.js` me save karo, upar table me row jodo
  (⬜), aur push karo.
- **Agents apna output khud repo ki file me likhein**, aur chalte-chalte likhein, aakhir me ek saath nahi. Kaam poora
  hone par file ke aakhir me `<!-- complete -->` likhein. Isse autosave beech ka kaam bhi bacha leta hai.
- **Script resumable ho:** har agent shuru me dekhe ki uski output file `<!-- complete -->` ke saath maujood hai ya
  nahi. Hai to wo kuch na kare. Isliye ruka hua workflow wahi script dobara chalane se wahi se aage badhta hai
  (W3 ko dekho).
- **Workflow ruk gaya to:** naya session wahi script dobara chalaye. Jo hisse poore hain wo apne aap chhoot jaate hain.
  Table me status 🟡 aur kaunsa hissa bacha, ye likho.
- **Workflow tool na ho, ya owner token bachana chahe:** script ke har agent ka prompt khud ek-ek karke chalao. Output
  wahi files me jaana chahiye.
- **Khatam hone par:** status ✅, output ka link, aur §3 me task ka status update karke push karo.

## 5. Abhi chal raha (adhoora kaam)

**29 Dec 2026, sabse pehle ye padho:** Hire ka code poora ban gaya: company, candidate aur super admin, job post se joining tak. Saat lanes
([hire/lanes/README.md](hire/lanes/README.md), har lane ka haal `hire/lanes/L1.md` se `L7.md`) `claude/hire-base` par judi hain. Teeno PR
`main` par hain aur staging par chal rahi hain:

1. [#222](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/222): backend. Merge ho gaya, staging par hai.
2. [#225](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/225): teeno taraf ke screens, strict test, video room. 29 Dec ko merge hui, staging par hai.
   Officer aur LiveKit ki settings bhi lag gayi, job pages chalu.
3. [#230](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/230): company settings, careers pata, company ko likhna, company ka sawaal, AI interview ke marks
   insaan ki haan se, pahunch aur mitaane ke tests. 29 Dec ko merge hui, staging par hai (`7c52447f80`). Migrations 0164 tak.

**31 Dec 2026, staging par owner ke saath poori bharti:** asli mail, asli AI aur super admin chal rahe hain. Ho chuka: job banana, company verify, apply, AI ka
resume padhna, AI interview (sirf ek chhota jawab). Baaki: live interview (LiveKit), final check, offer, joining. Isme mili kami: interview book hue bina "Move to
final check" bada button tha; theek (tracker row 216).

**Uske baad jo bacha hai wo code nahi, jaanch hai:** staging par ek poori bharti asli mail, asli AI aur asli LiveKit ke saath; asli phone; asli Safe Exam
Browser; ~30 resume par AI ka naap; owner ka 144 sawaal padhna. Owner ke hisse [PREP-TRACKER.md](PREP-TRACKER.md) ke "Ruka hua kaam" me. Production
sirf owner ke alag, saaf order par. **Neeche ka text purana hai, sandarbh ke liye.**

**AGLA KADAM (isi kram me, sirf ye):**
0. ✅ **(session 2, ho gaya)** **`main` merge karo** (`git merge origin/main`, merge commit; rebase/force nahi). 12 Oct ko `main` par G0–G9 aa gaye
   (PR #47): migrations **0066–0069** aur tracker rows **100–109** le liye, G1 operator panel aur G2 Library bhi bane. Isliye
   Hire ki migrations **0070+** se, tracker rows **110+** se: HIRE-V2.md §1/§9, ye file (§5, §6) aur PREP-TRACKER ki
   numbering badlo. H7 (operator) G1 ko, aur H6 G2 Library ko dobara use kare, naya na banaye. `npm run openapi`,
   `npm run check`, push.
1. ✅ **(session 2)** **W3** (fit critique): `docs/hire/critique-fit.md` (F1–F33, `<!-- complete -->`) aur HIRE-V2.md §10
   "Fit (F#)". Bade slices toot gaye (critique-fit.md "Splits"): H1a/H1b, H2a–d, H4a–c, H5a/b, H8a/b, H9a/b.
2. ✅ **(session 2)** F# faisle neeche H1a/H1b checklist me jud gaye. **H1a poora ✅**.
3. ✅ **(session 2)** H1b (resume).
4. ✅ **(session 2)** H2a (Jobs), neeche ki checklist.
5. ✅ **(session 2)** H2b (Apply + portal), neeche ki checklist. HIRE-V2 §10 me B6–B11.
6. ✅ **(session 3 + 4)** H2c (Pipeline), neeche ki checklist. HIRE-V2 §10 me B12–B17.
7. ✅ **(session 6, 29 Dec)** H2d, H3, H4, H5, H7 (backend). **AB AGLA: H8a** (company ke screens, mock-v1 ke hisaab se: `docs/hire/mock-v1`; operator ke screens bhi), phir H9 (candidate). Pehle rows 192 (ek login), 194 (strict proctoring company test me) ka backend dekh lo: screens unhi par tikte hain. Purana text: H2d kadam 2 (Privacy + import): checklist neeche (session 5, 18 Oct; kadam 1 ✅). Detail: H2d me:
   `HireErasure.eraseApplication(orgId, appId, reason)` (S3: PII columns NULL, files delete, screening `result` NULL,
   integrity reasons → codes, `hire_events.detail` blank (column grant ya SECURITY DEFINER), offer note NULL, links
   delete; har org ka apna transaction; full-DB text search me kuch na mile), candidate account delete ka hook (H1a
   ka `deleteAccount` har org ki application mitaaye; accepted offer company ke paas bina contact ke), `HireRetention.sweep()`
   (F4: `hire_keep_days ?? privacy retentionDays ?? 180`, privacy settings na ho tab bhi; withdrawn 30 din (S8);
   `main.ts` ka hourly loop + harness), P11 import (CSV, dry run) aur "Add one" → `invited` + `candidate_id NULL`, mail
   "Complete your application", sign-in par usi email se claim (consent + resume, `claimed` event), 14 din baad
   `not_claimed`. Pehle H2c ka purana text (neeche) sirf sandarbh ke liye: H2c me: pipeline
   table, move/reject/restore (override ke niyam ke saath; B9: Restore mana jab usi job par naya live application ho),
   notes, events, bulk (ginti ke saath), `reject_reason`, P14 message thread + note to candidates + rejection mail 24 h
   baad (Restore par cancel), reply-to/sender (F23: `EmailMessage.replyTo`, `fromName`), S21/S22 (viewer ko contact nahi).
   H2b me: `/hire/public/*` (F7), apply (account, consent S8, snapshot, ref F5, hashes, `candidate_links` S2,
   limits S17), suspension ka asar (F2), `hire-messages.ts` + outbox `{later}`, portal projection (S4), withdraw.
W2 aur W4 **dobara mat chalao** (unke nateeje `docs/hire/critique-*.md` aur `docs/hire/handoff-verify.md` me hain).
W4 ke baaki sudhaar jo abhi nahi hue (`handoff-verify.md` me): redaction, workflow journals snapshot me, bootstrap PR
to main. Ye chhote hain, kabhi bhi kar lena. (Session-wise autosave ref aur stale guard 13 Oct ko ho gaye, §7.)

**Limit kaise dekhein (pakka tareeka):** har kadam aur har workflow se pehle `get_session` (claude-code-remote) se session
id lo, phir `list_events(session_id, kinds:["rate_limit_event"], limit:100)`. **Session 2 me `list_events` tool tha hi nahi.** Tab
`get_session` (bina session_id) ka `external_metadata.rate_limit_info` dekho: `status` "allowed" ho to chalo; "allowed" ke
alawa kuch bhi (warning/rejected) ho, ya `isUsingOverage: true`, to wahi save-push-batao wala kaam karo. Isme utilization
ka number nahi aata, sirf status aur `resetsAt`. `unifiedWindows.five_hour.utilization` ya
`seven_day.utilization` 0.90 se upar ho, to naya kaam mat shuru karo: commit, push, handoff update, push, owner ko
batao. (Transcript wala `limit-watch.sh` session 1 me kabhi nahi chala. Ab ye statusline se padhta hai, par ye
cloud session me chalta hai ya nahi, pakka nahi.)

**H1a checklist (Accounts)** (har kadam: code + uske tests → `WIP(H1a)` commit → push → yahan `[x]`; aadha ho to `[~]` +
ek line ki kya baaki):

- [x] 1. Migration `0070_candidate_accounts.sql`: candidate_accounts (+ `warned_at`, resume `bytea` ya `resume_key`),
  candidate_sessions (`kept`), candidate_codes (S5: `email_hash`, `code_hash`, `ip_hash`, purpose sign_in/step_up),
  candidate_links (S2: applicant read/add; staff ke liye `candidate_unlink()` SECURITY DEFINER, kyunki bina SELECT
  policy ke DELETE kuch nahi hataata). Saath me 9 "kisi bhi actor" wali tables par RESTRICTIVE `not_applicant` (test ne
  pakda: applicant scope + org_id se `exams` dikh rahe the). `migrate.test.ts` list
- [x] 2. S24: `sql.ts` me nested transaction doosra scope maange to `ScopeConflict` (`pooler.test.ts`);
  `DataKeys.blind(purpose)` → `BlindIndex.of(scope, value)` (S20, F26; `sealing.test.ts`)
- [x] 3. `store/src/candidate-store.ts`: `HireScope` + `hireScoped()` (F24), codes (`spendAttempt` ek UPDATE me, S5),
  accounts (`signIn` upsert), sealed profile, sessions, links, `erase`, `sweep`/`unused`/`warnedUnused` (F4) +
  `candidate-store.test.ts` (15 tests)
- [x] 4. `api/src/candidates.ts` (`Candidates`): code mail seedha mailer se, 10 s timeout, mailer na ho to 503
  `email_not_configured` (F22); verify (dono haalat me ek jaisa jawab), sessions (12 h / kept 14 din sliding),
  profile, export, step-up code se delete, `sweep()` (3 saal unused → mail → 30 din baad erase; mail na jaaye to
  erase nahi) + `candidates.test.ts` (13 tests)
- [x] 5. `api/src/candidate-routes.ts`: `/candidate/code`, `verify`, `me`, `signout`, `signout-everywhere`,
  `profile` (GET/PUT, links sirf http/https), `export`, `step-up`, `DELETE /candidate/me`; `candidateAuth`, tag
  `Applicant` (F25); wiring `server.ts`, `assemble.ts`, `testing/harness.ts`, `openapi.ts`, `main.ts` (hourly sweep);
  `openapi.test.ts` (open list + Applicant sirf `/candidate/*`); `npm run openapi` + `candidate-routes.test.ts` (9)
- [x] 6. S6 = forged-XFF test (`candidate-routes.test.ts`); `TRUST_PROXY` boolean; staging jaanch tracker ke "Ruka hua
  kaam" me
- [x] 7. `npm run check` EXIT 0 (API 756 tests); tracker row 111 🟡; §6 table + §10 Log; push

**H1b checklist (Resume)** ✅ session 2:

- [x] `api/src/resume.ts` + `resume-worker.ts`: bytes se type, worker (256 MB, 10 s par kill), PDF `unpdf@1.8.1` (pehle
  10 pages, encrypted mana), DOCX stream me asli bytes gin kar; `resume.test.ts` (12: zip bomb, jhooth bolta header,
  5 000 page PDF, password PDF, `.docm`, `.exe`, timeout, scan)
- [x] Store: `saveResume`/`resumeFile`/`resumeText`/`deleteResume`, `BlobStore` ho to wahan (sealed), purani file
  delete; erase par bhi (HIRE-V2 §10 B5)
- [x] Routes: `PUT/GET/DELETE /candidate/resume` (bodyLimit 3 MB, 413 `resume_too_large`, 422 baaki); tests
- [x] `npm run check`; tracker row 111; push

**H2a checklist (Jobs)** (critique-fit.md "Splits" H2a; har kadam: code + tests → `WIP(H2a)` commit → push → `[x]`):

- [x] 1. Migration `0071_hire.sql` (F29: baad ke slices ke saare status ek saath): `organisations.verified_at/
  verified_by/verification` (F3); roles `recruiter`, `hiring_manager` ke CHECK (P3); `hire_jobs`, `hire_rounds`,
  `hire_applications` (status + `invited`, `not_claimed`, `joined`, `did_not_join`; `candidate_id` NULL + `email_hash`
  S2; `reject_reason` P20), `hire_round_results` (+ `expired`, `abandoned`; `invitation_id` F9), `hire_screenings`,
  `hire_integrity`, `hire_events` (append-only, `candidate_visible` CHECK S4), `hire_offers`; outbox kind `hire`;
  model route `screen` (F28); policies: tenant + staff, applicant SELECT sirf applications/events(visible)/offers (S4);
  `migrate.test.ts`
- [x] 2. `staff-auth.ts`: `hire:manage|review|decide|offer`; roles (owner/author sab; reviewer review+decide; viewer
  review; recruiter P3; hiring_manager sirf review+decide F6); S7 (decide/offer sirf insaan; manage/offer
  `UNTIL_VERIFIED`); `StaffRole` store + console labels; tests (role matrix, API key)
- [x] 3. `store/src/hire-store.ts` (`HireScope` candidate-store se): jobs CRUD, rounds config, publish/pause/close,
  duplicate (P20), list + counts; store tests (do org alag)
- [x] 4. `api/src/hire.ts`: validation (≤10 screening questions; S23 protected-topic knockout mana), S18 (unverified:
  ≤2 open jobs, fee/deposit wala JD operator ke liye hold, auto-screen band), P1 (`max_applicants`, `screen_daily_max`),
  pehli publish par `public_code`, managers (staff ids) + tests
- [x] 5. `api/src/hire-routes.ts` staff `/hire/jobs*` (F7: `/jobs` nahi), tag `Hiring`, wiring + openapi, audit ACTIONS
  ke shabd + route tests
- [x] 6. `npm run check` EXIT 0 (API 791), `build:clients` + `budget` theek; tracker row 112 🟡; push

**H2b checklist (Apply + portal)** (critique-fit.md "Splits" H2b; har kadam: code + tests → `WIP(H2b)` commit → push → `[x]`):

- [x] 1. Migration `0072_hire_apply.sql` (0071 `main` par hai, use mat badlo): ek job par ek insaan ki ek hi *chalti*
  application (rejected/withdrawn/did_not_join ke baad dobara apply ho sake, `reapply_after_days` service jaanche).
  Outbox: `OutboxItem.kind` me `hire`; handler ka teesra nateeja `{ later: Date }` + `OutboxStore.defer` (F2: attempts
  nahi gine jaate). `migrate.test.ts`, `outbox-store` aur `delivery` tests
- [x] 2. `hire-store.ts` + naya `hire-application-store.ts`: public job/careers padhna (draft/held kabhi nahi), application likhna (sealed snapshot "hire"
  key, AAD `hire/{org}/{app}/{field}`; hashes S20; ref F5; pehle round ka result; `applied` event; outbox ek hi
  transaction me), ginti (job ki, candidate ki 24 h), duplicate/reapply padhna, candidate ki apni application, withdraw.
  Tests: applicant RLS (sirf apni), do org alag
- [x] 3. `api/src/hire-apply.ts` (`HireApplications`): public job + careers (suspended org/draft/held → 404, F2),
  S8 notice (English + Hindi, `notice_hash`, retention `privacy ?? 180` (F4), do grievance contacts), apply (job open,
  `apply_by` 23:59 IST, `max_applicants` + unverified 100, S17 20/din, duplicate, reapply, sawaalon ki jaanch,
  knockout → rejected), `candidate_links` (S2), portal projection (S4: round ki haalat, koi score nahi; suspended →
  "paused"), withdraw. `hire-messages.ts`: applied / withdrawn mail, "never pay" line (S18), suspended org → `{later}`.
  Tests
- [x] 4. Routes: `/hire/public/jobs/{company}/{code}`, `/hire/public/careers/{company}` (tag `Jobs`, open list F25),
  `/candidate/applications` (GET, POST), `/candidate/applications/{id}` (GET), `/candidate/applications/{id}/withdraw`;
  wiring (server, assemble handler `hire`, harness, openapi); `npm run openapi`; route tests (suspended 404, apply_by
  ke baad mana, limits, duplicate)
- [x] 5. `npm run check` EXIT 0 (API 816 tests); tracker row 112; §6, §10; push

**H2c checklist (Pipeline)** (critique-fit.md "Splits" H2c; HIRE-V2 §5 Move/Reject/Restore + §10 S4, S7, S15, S18,
S21, S22, P14, P15, P20, F23, B9; har kadam: code + tests → `WIP(H2c)` commit → push → `[x]`; aadha ho to `[~]` + ek
line ki kya baaki). Pipeline ke saare kaam `hire:decide` maangte hain (padhna `hire:review`), API key ke liye decide
mana (S7), hiring manager sirf apni jobs (F6, `hire.ts` ka "sees" niyam). Audit `detail` me sirf ids aur ginti (S3).

- [x] 1. Migration `0073_hire_pipeline.sql` (0071/0072 mat chhedo; critique-fit "Splits" me H5b ke aage 0073 likha
  hai, wo ab 0074+ lega, HIRE-V2 §10 pehle se "next free numbers" kehta hai): `hire_jobs.rejection_line` (P14: har job ki ek editable line, `NOT NULL DEFAULT ''`, ≤500);
  `hire_applications.round_since timestamptz NOT NULL DEFAULT now()` (purani rows `created_at` se bharo; pipeline ka
  "is kadam me n din", P13/P15) aur H2b ka `apply()` ise `now` se likhe. `migrate.test.ts` me 0073. Outbox, events
  ke CHECK pehle se kaafi hain (`message`, `note`, `override`, `restored`; `candidate_visible` CHECK S4)
  → ✅ `e07a0bf` (session 3): 0073 + `apply()` me `round_since`; `migrate.test.ts` (purani row ka `round_since` = `created_at`), store tests 18/18
- [x] 2. Store `packages/store/src/hire-pipeline-store.ts` (`HirePipelineStore`, `hireScoped` + `hireStaff`, H2b jaisa
  sealing; `index.ts` export): `pipeline(orgId, jobId, filter)` ek hi query (P15: application + current round ka
  result + har round ka status/score + screening score/recommendation + integrity level, `null` → `not_checked`;
  round aur status ki ginti; filters round, status, naam search, recommendation, integrity, past SLA);
  `application(orgId, id)` (drawer: snapshot, round results, events + `by`); `move(orgId, ids, to | "next", by, now,
  {overrideReason})` har item ka nateeja (`moved` / `not_active` / `last_round` / `integrity_high` / `not_found`),
  row `FOR UPDATE`, purane round ka result `passed` (aage) aur naye ka `pending`, `round_since`, `moved` event
  (candidate_visible, detail me koi reason/score/staff naam nahi), override hua to alag `override` event (private),
  round config `sendOnMove` (P20) ho to outbox `mail_moved`; `reject(orgId, ids, rejectReason, by, now, {mail})`:
  `rejected` + `reject_reason` (P20 enum) + `decided_at`, current round `failed`, `rejected` event, mail ho to outbox
  `mail_rejected` `sendAfter = now + 24 h`, subject `{applicationId, decidedAt}` (sirf ids, P14); `restore(orgId, id,
  by, now)`: sirf `rejected` (withdrawn kabhi nahi, consent), B9: usi job par usi insaan (`email_canonical_hash`) ki
  nayi live application ho to `newer_application` (unique index ka 23505 bhi yahi), round result wapas `pending`,
  `reject_reason`/`decided_at` NULL, `restored` event, aur usi transaction me pending `mail_rejected` outbox row
  `skipped`; `note(...)` (event `note`, private) aur `message(...)` (event `message`, visible, outbox `mail_message`
  `{applicationId, eventId}`): text ≤2000, `detail` me sealed, AAD `hire/{org}/{app}/event:{eventId}`. Tests
  `hire-pipeline-store.test.ts`: do org alag, har move par event, override event, reject → outbox +24 h, restore par
  mail `skipped`, B9 refusal, applicant scope `message` dekhe par `note`/`override` nahi (RLS), 1 000 applications ka
  pipeline read < 1 s (P15)
  → ✅ `f1c062a` (session 3): `hire-pipeline-store.test.ts` 13 tests (1 000 rows ≈0.3–0.45 s PGlite me, best of 3); extra outcome `same_round`, `move` jawab `{roundFound, results}`; `resumeFile()`, `jobOf()` (`thread()` aur `messageText()` baad me `fa9251a`/`fa6e90f` me hata diye: portal `forCandidate` ke `message` events padhta hai, mail `mailFacts({messageId})`); `by` = staff user id (naam service dega); type `ScreenRecommendation` (`Recommendation` interview-store me pehle se)
- [x] 3. Service `packages/api/src/hire-pipeline.ts` (`HirePipeline`): permission + manager niyam (upar); S22
  projection: email, phone, answers, profile, resume text/download sirf `hire:decide` wale ko (manager apni job par),
  viewer ko naam, ref, round, status, scores bas; resume download attachment, saaf filename, sniffed type, audit
  `hire.resume_downloaded` (S21), unverified company ko mana (S18); override: integrity `high` aur verdict `genuine`
  nahi → bina `overrideReason` (≥10 akshar) ke refuse (`override_needs_reason`); `reject_reason` zaroori (P20); bulk
  ≤200 ids, jawab `{done, refused: [{id, reason}]}`; S15: bulk reject AI recommendation ke filter par ho to typed
  reason (≥10) zaroori, audit me filter + ginti; job/round input me `rejectionLine` aur round config `sendOnMove`
  (`roundProblems` jaanche). Portal (`hire-apply.ts`): application detail me message thread (khula text) aur job ka
  `noteToCandidates`; note/override kabhi nahi (S4). Audit shabd `hire.moved`, `hire.rejected`, `hire.restored`,
  `hire.override`, `hire.note_added`, `hire.messaged`, `hire.resume_downloaded` → console `Home.tsx` ACTIONS. Tests
  `hire-pipeline.test.ts`: role matrix (viewer ko contact nahi, manager doosri job par 404, API key decide par 403),
  override bina reason refuse + reason ke saath `override` event + audit, bulk ginti, B9, portal me message hai note nahi
  → ✅ `fa9251a` (session 3): `hire-pipeline.test.ts` 10 tests; bulk jawab `{done: ids[], refused: [{id, reason}]}`; S15 ka typed
  reason har rejected par private note (audit me sirf filter + ginti, S3); viewer ko timeline ka text bhi nahi; `rejectionLine`
  (JobFields, routes zod, openapi) aur `sendOnMove` boolean (`roundProblems`) yahi aa gaye; portal `MyApplication` me
  `messages` + `noteToCandidates` (route schema step 4 me); 0073 me `hire_events.seq` (same pal ke events ka kram; H2b ka
  flaky portal test bhi theek). ACTIONS ke 7 shabd console me
- [x] 4. Routes `packages/api/src/hire-pipeline-routes.ts` (tag `Hiring`, `/hire/*` F7, refusals H2a jaise):
  `GET /hire/jobs/{jobId}/applications` (filters), `POST /hire/jobs/{jobId}/applications/move` aur `.../reject`
  (bulk), `GET /hire/applications/{applicationId}`, `GET .../resume` (attachment), `POST .../restore`, `.../notes`,
  `.../messages`; `hire-routes.ts` job schema me `rejectionLine`; wiring `server.ts` (`hirePipeline?`), `assemble.ts`,
  `testing/harness.ts`, `openapi.ts`; `npm run openapi`; `hire-pipeline-routes.test.ts` (viewer ke jawab me
  email/phone nahi, resume download ke headers, doosri org 404, override 422, bulk ginti)
  → ✅ `dc354f0` (session 3): `hire-pipeline-routes.test.ts` 6 tests (viewer/API key 403, beta 404, override 422, S15 422,
  restore par mail `skipped`, portal me `messages` + `noteToCandidates`, resume headers + audit); `hireRefusals`/`hireStatus`
  `hire-routes.ts` se share; `openapi.json` naya
- [x] 5. Mails (F23, P14, S18): `delivery.ts` `EmailMessage.replyTo?` + `fromName?`; `SmtpMailer` naam `from` me daale
  (nodemailer address object, CR/LF hata kar) aur `replyTo` bheje, `fromName` ko `...rest` se bahar rakhe; `OutboxLog`
  dono rakhe; `delivery.test.ts`. `hire-messages.ts`: har Hire mail "<Company> via Parikshaa" + reply-to job ka
  `contact_email` (H2b ki applied/withdrawn mails bhi); naye purpose `mail_moved` (round ka naam + note to
  candidates), `mail_rejected` (vinamra, koi reason nahi, job ki `rejection_line`; bhejte waqt application `rejected`
  na ho ya `decided_at` subject se alag ho → skip), `mail_message` (verified company: text; unverified: sirf "aapke
  liye sandesh hai, /my par padhein", S18: unverified ki mail me staff ka koi free text nahi, note/rejection line bhi
  nahi); `mailFacts` me jo chahiye (`decidedAt`, verified, round, note, rejection line, message). Tests
  `hire-messages.test.ts`: restore ke baad mail skip, reply-to/sender, unverified me free text nahi, suspended → `{later}`
  → ✅ `fa6e90f` (session 3): `hire-messages.test.ts` 6 tests, `delivery.test.ts` +3 (`smtpOptions`); `mail_moved` bhi skip jab
  application us round se aage/peeche ja chuki ho; `mail_message` withdrawn par skip; `mailFacts(org, app, {messageId})`
  (pipeline store ka `messageText` hata diya). Agla: step 6 (poora check, tracker, §6, §10, B12+)
- [x] 5b. Review fixes (do reviewers, `docs/hire/h2c-review.md`): `254cf50` + `a487f72` (session 3): S18 round
  title (unverified ko kind ka naam, `asksForMoney` round titles bhi padhe), message mail me "Reply" sirf `contactEmail`
  ho to, S15 note reject ke transaction me, Restore purana round status wapas, move `from` → `stale`, `total` page ke
  paar, portal me company rejection 24 h tak "in progress" (HIRE-V2 §10 B12 likh diya; step 6 ke naye faisle B13+)
- [x] 6. `npm run check` EXIT 0 (API test ginti likho); `npm run openapi`; console badla (ACTIONS) to `build:clients` +
  `budget`; naye faisle HIRE-V2 §10 me B12+ (jaise rejection line per job, `round_since`, restore par mail cancel);
  tracker row 112 me H2c (kya bana, Kahan: 0073, `hire-pipeline-store.ts`, `hire-pipeline.ts`,
  `hire-pipeline-routes.ts`, `hire-messages.ts`; baaki H2d, H8, H9); §6 table; §10 Log; §5 me "AB AGLA: H2d"; push
  → [~] session 3 (13 Oct ~05:35 UTC, 5 ghante ki limit 91% par ruka): ho gaya: HIRE-V2 §10 B13–B17, tracker row 112 me
  H2c + Build log line (#66). Baaki: `npm run check` dobara chalao (typecheck EXIT 0 tha, API tests ka nateeja aane se
  pehle ruka; koi fail ho to theek karo), `npm run openapi` (badle to commit), `build:clients` + `budget` (ACTIONS badle
  the), §6 H2 row, §10 Log, §5 me "AB AGLA: H2d" (critique-fit "Splits" H2d: `HireErasure` S3, account delete hook,
  `HireRetention` F4, P11 import + "Add one" + sign-in par claim + `not_claimed`), phir commit "H2c: the pipeline (check passes)"
  → ✅ session 4 (13 Oct): `npm run check` EXIT 0 (API 843 tests; baaki packages bhi pass), `npm run openapi` (koi badlav nahi),
  `build:clients` + `budget` EXIT 0

**H2d checklist (Privacy + import)** (critique-fit.md "Splits" H2d; HIRE-V2 §10 S2, S3, S8, S9, S17, S18, F4, P11, B8;
har kadam: code + tests → `WIP(H2d)` commit → push → `[x]`; aadha ho to `[~]` + ek line):

- [x] 1. Migration `0074_hire_privacy.sql` (0071–0073 mat chhedo): `organisations.hire_keep_days` (NULL, 30–3650, F4);
  `hire_applications.erased_reason` (`account_deleted|retention|operator`); `hire_applications.claim_hash` (S2: global
  blind index `hire-claim` of the canonical email, sirf `invited`, `candidate_id NULL` ke liye; partial index);
  SECURITY DEFINER `hire_erase_events(org, app)` (events append-only hain: sirf staff, apni org, `detail` → `{}`,
  `search_path = ''`) aur `hire_claimable(claim_hash)` (sirf applicant actor; ids lautaye, koi PII nahi). `migrate.test.ts`
  → ✅ `b52ea00` session 5 (18 Oct): `migrate.test.ts` 9/9 (naya test: dono functions ke actor/org niyam, `claim_hash` aur
  `erased_reason` ke CHECK). **Agla session pehle** packages/store me `npx vitest run src/hire-*.test.ts` chalaye: naya CHECK
  `(erased_at IS NULL) = (erased_reason IS NULL)` kisi purane code ko tode to wahin theek karo. Poora `npm run check` abhi nahi chala
- [x] 2. Store `hire-privacy-store.ts`: `erase(org, app, {reason, keepRecord, now})` ek staff transaction me (S3): PII
  columns NULL/placeholder, hashes + ref → `erased:<id>` (duplicate/reapply se bahar), resume file (row ya bucket),
  screening `result`/`reason` NULL, integrity reasons → sirf codes, note NULL, offer note NULL, `hire_erase_events`,
  `candidate_unlink`; `keepRecord` (hired/joined, accepted offer): naam + offer rahe, contact/resume/answers jaayein.
  Retention ke liye `due(org, cutoffs)`. Test: erase ke baad poore DB ki text search me naam/email/phone/resume ka
  koi shabd nahi; do org alag; bucket ki file bhi gayi
- [x] 3. Service `hire-privacy.ts`: `HireErasure` (`eraseApplication`, `eraseCandidate`: account delete par har link,
  chalti application pehle withdrawn, hired/joined `keepRecord`), H1a ka `deleteAccount` iska hook chalaye (account
  mitne se pehle); `HireRetention.sweep()` (F4: `hire_keep_days ?? privacy retentionDays ?? 180`, privacy settings na
  ho tab bhi; withdrawn 30 din (S8); `not_claimed` bhi; jobs `apply_by + 90` din par auto-close); notice ka "kitne din"
  bhi isi niyam se (B8 ka 180 ab `hire_keep_days` padhe); `main.ts` hourly loop + harness. Audit me sirf ginti (S3).
  Tests
- [x] 4. P11 import + "Add one": `POST /hire/jobs/{jobId}/applications/import` (CSV name,email,phone; dry run; ginti
  aur galat rows) aur `POST /hire/jobs/{jobId}/applications` (ek): `invited`, `candidate_id NULL`, source
  `import|manual`, hashes + ref + `claim_hash`, duplicate (S17) aur unverified 100 (S18) ki jaanch; outbox
  `mail_invited` ("Complete your application", S18 wording). Routes + openapi + tests
- [x] 5. Claim: signed-in candidate ko `hire_claimable` se uske naam ki invitations (portal list me "Complete your
  application"); `POST /candidate/invitations/{applicationId}/claim` (notice hash, 18+, answers, resume: apply jaisi
  jaanch) → `candidate_id`, `active`, snapshot, link, `claimed` event, pehla round; 14 din baad sweep `not_claimed`.
  Tests: claim flow, doosre email se claim mana, `not_claimed`
- [x] 6. `npm run check` EXIT 0; `npm run openapi`; tracker row 112 (H2 ✅ jab sab ho), §6, §10, §5 "AB AGLA: H3"; push

  → ✅ 29 Dec (session 6): 2–6 ho gaye. Badla: claim ka alag route nahi (B18), `keep_days` har application par (B19), settings
  route, migration 0128 (`hire_erase_events` ab `candidate_id` bhi hataata hai).

**H3 ✅ (session 6, 29 Dec):** `hire-screening-store.ts`, `hire-screen.ts`, `hire-screen-routes.ts`; B21, B22. Baaki sirf P16 ka naap (owner).

**Lanes (29 Dec, owner: "sabki haa hai, multiple session and lanes"):** baaki sab kaam 7 lanes me: [hire/lanes/README.md](hire/lanes/README.md). Jodna, poora check aur PR sirf coordinator session karta hai.

**H7 backend ✅ (session 6, 29 Dec):** migration `0132`, `hire-operator-store.ts`, `hire-operator.ts`, `hire-operator-routes.ts` (+test); B40–B42. Env: `OPERATOR_ALLOW_CIDRS` (khaali = kahin se bhi). Console ke operator page H8 me.

**H5b ✅ (session 6, 29 Dec):** migration `0135` (pehle 0131; Learn ne wo number pehle liya), `hire-checks.ts` (apna 5 s loop, purposes `CHECK_PURPOSES`), `ProxyService.checkAsSystem`, `ResultsService.similarAttempts`, `hire-overall.ts`, `hire-insight.ts` + routes (compare, report, final-check), `hire-report-store.ts`; B37–B39. Notice ab `hire-2`. Baaki: H9 ka AI interview page `signals` bheje; identity queue ka page H8.

**H5a ✅ (session 6, 29 Dec):** `hire-integrity-store.ts`, `hire-integrity.ts` (`signsOf`, `levelOf` pure; `EVENT_REASONS` ek hi table), `hire-integrity-routes.ts` (+test); B34–B36. `HireIntegrity.heard` ko test, interview, AI reading aur apply batate hain (`settled` option); identity review aur viva ke baad "Refresh". Migration nahi lagi. Baaki: lab wale exam me ek hi network normal hai, ye H5b me dekhna.

**H4c ✅ (session 6, 29 Dec):** migration `0130`, `hire-offer-store.ts`, `hire-offers.ts`, `hire-letter.ts`, `hire-staff-mail.ts` (subah ka mail + team ko khabar), `hire-offer-routes.ts` (+test); B30–B33. `HireOffers.tick` aur `HireStaffMail.tick` 5 min wale loop me. Letter ka font sirf English aur Latin akshar likhta hai (`pdf.ts`): Hindi me likha naam "?" banega, ye baaki hai.

**H4b ✅ (session 6, 29 Dec):** migration `0129`, `hire-interview-store.ts`, `hire-interviews.ts`, `hire-interview-routes.ts` (+test); B25–B29. `InterviewService` aur `AiInterviewService` ke `listeners` se round ko khabar, `HireInterviews.tick` (5 min) chhooti hui khabar theek karta hai, `eraseLeft` mitaata hai. Console ke interview room me tay criteria, "test wala hi insaan hai?" aur "candidate nahi aaya". Baaki: screens H8/H9, final check me photo saath-saath aur apne code par sawaal (H5), apna video (row 106).

**H4a ✅ (session 6, 29 Dec):** `hire-test-store.ts`, `hire-tests.ts`, `hire-test-routes.ts`; B23, B24. `HireTests.listener` webhooks ke saath attempt ke events sunta hai.
Portal ka `test` khaana (kab tak, kitne minute) web (H9b) ke "Take the test" ke liye taiyaar hai; web ko `InviteGate` ka wahi flow candidate token se chalana hoga.

Agle slice (H2…) ki checklist usi slice ko shuru karte waqt yahan likho, isi shakal me:
migration → store + tests → service + tests → routes + wiring + openapi → UI + budget (agar ho) → check → tracker + handoff → push.

## 6. Slices (design: HIRE-V2.md §9 + §10; tracker rows 111–120)

| Slice | Kya | Status | Commit / note |
|---|---|---|---|
| H0 | Design, code map, critique, tracker rows 110–120 (pehle 100–110; main merge par badle), ye file, autosave | ✅ | `e387e4f` critique; §10 decisions; `4af00dd` autosave |
| H1 | Candidate accounts (email code sign-in S5, sessions S19, profile, resume PDF/DOCX → text worker me S1), blind index S20, `withScope` guard S24, trustProxy S6, `/candidate/*` | ✅ | H1a + H1b ✅ session 2 (H1 ka baaki: delete par company ki copy H2d me, web pages H9 me). W3 ke baad: H2a–d, H4a–c, H5a/b, H8a/b, H9a/b (critique-fit.md "Splits") |
| H2 | H2a ✅ (jobs, rounds, publish, roles, 0071), H2b ✅ (apply, job/careers page, portal, withdraw, 0072), H2c ✅ (pipeline, move/reject/restore, notes, messages, mails, 0073). H2d ✅ (29 Dec). Jobs + rounds config + publish + job/careers page + apply (consent S8, limits S17, unverified S18) + import/claim P11 + pipeline core + timeline + mails P14 + roles recruiter/hiring_manager P3 + erasure S3 + retention S9 | ✅ | |
| H3 | AI screening (evidence quotes server par jaanche, score server ka, knockouts, fairness S15, injection S16, eval script P16) | ✅ (naap baaki) | |
| H4 | Rounds: test (credits P4, reuse/retake P5, reminders P6), settle event-driven P15, AI interview, live interview (slots/reschedule P10), review, digest P13; offers S13, joined P17 | ✅ | |
| H5 | Integrity: reasons + `not_checked`/coverage P2, auto face check P7, AI interview signals P8, duplicates P9, high sirf S14 wale; overall score, compare, job report | ✅ (naap baaki) | |
| H6 | AI se naye sawaal: sirf MCQ/numeric v1 me (P21), draft → insaan manzoor kare, exposure count, pool depth warning. G2 Library (`library.ts`) aur reference run (`checkReference`) dobara use karo | ✅ (naap baaki) | Build order me H9 ke baad |
| H7 | Platform operator (admin): **G1 ko badhao**, naya login nahi (staff + `PARIKSHAA_OPERATORS` + 2FA, `operator.ts`, console `Operator.tsx` pehle se hain). Jodna: verify (P18), suspend ka Hire par asar S12, job reports S10, candidate erase. S11 ko W3 me G1 se milao | ✅ | |
| H8 | Console "Hiring" UI (jobs, editor, pipeline table, candidate drawer, compare, report, identity queue, HirePath) | ✅ | |
| H9 | Web: job page (device needs P12, SSR meta P19), careers, apply, candidate portal `/my` | ✅ (asli phone baaki) | |
| H10 | e2e = acceptance demo (critique-product item 22), screenshots, SECURITY.md/SPEC.md, tracker | 🟡 staging ka saboot baaki | |

## 7. Session beech me ruk jaaye: kuch na khoye

**a. Har kadam ke baad push.** §5 ki checklist me `[x]`, aur aadha kadam `[~]` + ek line. Commit `WIP(Hx): …`.

**b. Autosave (apne aap, owner ki manzoori se, 12 Oct 2026).** `.claude/settings.json` ke hooks `scripts/autosave.sh`
chalate hain: har edit/command ke baad (30 s me ek baar), aur har turn ya session ke aakhir me. Ye **commit na hua kaam
bhi** branch `autosave/<branch>--<session id ke pehle 8 akshar>` par push karta hai (har session ki apni ref, taaki do
session ek doosre ka snapshot na mitaayein), ek snapshot commit ke roop me jiska parent us waqt ka HEAD hai.
Asli branch aur history ko ye nahi chhoota. `.env*`, `*.pem`, `*.key` aur 5 MB se badi files bahar rehti hain.
Snapshot me `.claude/live/state.md` bhi hota hai (sirf snapshot me, git-ignored): us session ki task list, owner ka
aakhri sandesh, aur Claude ke aakhri 4 sandesh. Padhne ke liye neeche restore ke commands.

**Stale guard (13 Oct 2026):** push se pehle script `origin/<branch>` fetch karta hai (15 s ki seema). HEAD usse peeche
ho (purana container, jo doosre session ke push ke baad jaaga), to kuch push nahi hota. Aakhri koshish ka nateeja
`.git/autosave-status` me: `ok <epoch> <commit>`, `fail <epoch>` ya `stale <epoch>`. `stale` ya `fail` dikhe to
pehle `git pull --rebase origin <branch>` (ya remote theek karo); tab tak autosave tumhara kaam nahi bacha raha. Test:
`scripts/test/autosave.test.sh` (local bare remote par; asli origin ko nahi chhoota; CI me bhi). Purani shared ref
`autosave/<branch>` (bina `--`) ab koi nahi likhta: restore me use mat lo.

**Limit watch:** `scripts/limit-watch.sh` (PostToolUse hook) transcript me rate-limit ki entry dekhta hai. Status
"allowed" ke alawa kuch ho, ya 85% se zyada use ho chuka ho (aur reset ka samay abhi aage ho), to wo turant autosave
karta hai aur Claude ko kehta hai ki naya kaam rok kar handoff likhe, push kare, aur owner ko bataye. Ye best effort hai:
transcript me pehle se chetavni aaye tabhi kaam karta hai. Na aaye to bhi har 30 s ka autosave aur turn ke aakhir ka
save chalta rehta hai (limit par turn tootne se `StopFailure` hook bhi save karta hai).

Restore (har naye session ki shuruaat me; tested in W4):

```bash
B=<HANDOFF.md wali canonical branch>
git fetch origin '+refs/heads/autosave/*:refs/remotes/origin/autosave/*'
snaps() { git for-each-ref --sort=-committerdate --format='%(refname:short)' "refs/remotes/origin/autosave/$B--*"; }
git for-each-ref --sort=-committerdate --format='%(committerdate:iso) %(objectname:short) %(refname:short)' \
  "refs/remotes/origin/autosave/$B--*"                    # sirf canonical branch ke, naya upar; autosave/worktree-* kabhi nahi
A=$(for r in $(snaps); do [ "$(git rev-parse "$r^")" = "$(git rev-parse HEAD)" ] && { echo "$r"; break; }; done)
echo "A=$A"                                               # sabse naya snapshot jiska parent == HEAD; khaali = koi nahi
for r in $(snaps); do echo "== $r"; git show "$r":.claude/live/state.md; done           # sab: tasks + aakhri sandesh, sirf padho
[ -n "$A" ] && git diff --stat HEAD "$A" -- . ':(exclude).claude/live'   # khaali = sab commit ho chuka, kuch mat karo
```

- `A` mila (parent == HEAD): `git cherry-pick --no-commit "$A" && git reset -q`.
  `git reset -q` zaroori hai, warna `.claude/live/state.md` agle commit me chala jaata. Baaki snapshots se sirf unka
  `state.md` padho (kaunsa session kya kar raha tha), unka code mat lagao.
- `A` khaali (har snapshot ka parent HEAD ke peeche, branch aage badh chuki): cherry-pick MAT karo. Sabse naye
  snapshot `S` ke liye `git diff --stat "$S^" "$S" -- . ':(exclude).claude/live'` dekho, aur sirf wo files haath se
  lao jo baad ke kisi commit ne nahi chhui (`git diff --name-only "$S^" HEAD` me na hon).
- Conflict par `git checkout "$A" -- <file>` MAT karo, commit hua kaam mit jaata hai. Dono hisse milao.
- Snapshot beech-edit ka ho sakta hai. Pehle typecheck + tests chalao; fail ho to state.md se samjho kya adhoora tha aur
  poora karo. Restore se koi kadam `[x]` nahi hota, sirf tests pass hone par hota hai. Sessions row ke liye sirf
  `git add docs/HIRE-HANDOFF.md`; `git add -A` kabhi nahi.

**c. Handoff purana lage to git se khud pata lagao:**

1. `git log --oneline origin/claude/festive-maxwell-pb4k5v -20`. §10 Log ki aakhri entry ke baad ke commits, khaaskar
   `WIP(Hx):` wale, batate hain ki aakhri session ne kya kiya.
2. `git show --stat <commit>`: har naye commit me kaunsi files bani ya badli.
3. Checklist ke har kadam ke liye dekho ki file maujood hai ya nahi, aur uske tests chalao. Jo test pass ho, wo `[x]`.
   Jo file ho par test fail ho ya na ho, wo `[~]`.
4. Ye nateeja §5 me likho, commit + push karo, phir pehle `[~]` ya `[ ]` kadam se shuru karo.

## 8. Checks

- Har kadam: us package ke tests (`npx vitest run src/<file>.test.ts`, package folder se) + typecheck.
- Slice poora hone par poora `npm run check` (~12 min). Web/console badle to `npm run build:clients` aur `npm run budget`.
  Route/schema badle to `npm run openapi` (`docs/openapi.json` dobara banta hai; `openapi.test.ts` isse milata hai).
- Commit ke aakhir me repo ki attribution lines (pichhle commits dekho).

## 9. Sessions (har session shuru me ek row jode, aur jaate waqt "kahan ruka" bhare)

| # | Tareekh | Session | Kya kiya | Status / kahan ruka |
|---|---|---|---|---|
| 1 | 12 Oct 2026 | account 1, `session_01B56n3byNkp5ns8fAHpGtC6` | W1, design (HIRE-V2.md + §10), W2 (fit chhoota), tracker rows 100–110, handoff, autosave, reminder tests ki time bomb | Khatam: hafte ki limit 98%. Agla: main merge → W3 → H1 (§5) |
| 2 | 12 Oct 2026 | account 2 (jisne PR #47 G0–G4a banaya), `session_018vRviyFgDfdAVh2GzLcBn3` | Shuru 14:40 UTC: autosave restore (kuch adhoora nahi tha). §5 kadam 0 ✅ (`5536252`, check EXIT 0). W3 shuru (Agent tool) | Khatam (aakhri commit 22:21 UTC `12970ab` H2b; uska aakhri autosave `d58667d` me koi adhoora code nahi tha) |
| 3 | 13 Oct 2026 | account 1 (session 1 dobara, hafte ki limit reset ke baad), `session_01B56n3byNkp5ns8fAHpGtC6` | Shuru 04:21 UTC. Purane container ke HEAD (`63f9919`) se autosave hook ne session 2 ka snapshot overwrite kiya (reflog se `d58667d` mila; usme kuch adhoora nahi tha). W5 shuru: autosave fix, phir H2c | Khatam: 5 ghante ki limit 92% (owner ne bataya). Autosave fix ✅, H2c kadam 1–5 + review ✅. Agla: H2c kadam 6 (`npm run check`, `npm run openapi`, `build:clients` + `budget`, §6/§10, AB AGLA H2d), phir H2d |
| 4 | 13 Oct 2026 | account 2 (session 2 dobara), `session_018vRviyFgDfdAVh2GzLcBn3` | Shuru 12:35 UTC: branch `b295801` par fast-forward; autosave ke dono snapshots (`--4a0a2180`, `--9ae3c313`) me koi adhoora code nahi. Limit: 7 din ki window `allowed_warning` (utilization ka number nahi milta), isliye sirf H2c kadam 6 | Khatam: H2c ✅ (check EXIT 0, API 843). H2d shuru nahi kiya (7 din ki limit chetavni par). Agla: H2d (§5 kadam 7) |
| 5 | 18 Oct 2026 | account 2 (wahi `session_018vRviyFgDfdAVh2GzLcBn3`, naya container) | Owner ke kehne par Learn vs takeUforward ka plan (`docs/LEARN-TUF-GAP.md`, tracker row 121; build baad me). REA setup auto mode ne roka (self-modification); TUF par REA nahi chalega (copyright). Phir H2d shuru | Khatam (owner ne doosre account par jaane ko kaha): H2d checklist likhi, kadam 1 (0074) ✅. Baad me sirf docs: Learn ke aur plan (`LEARN-TUF-GAP.md` §3–§6, `LEARN-BUILD-LABS.md`, rows 121–122) aur poore platform ka roadmap + kharch (`ROADMAP-END-TO-END.md`, row 123). Hire code nahi badla. Agla: H2d kadam 2 (§5), pehle store ke hire tests |
| 6 | 29 Dec 2026 | `session_01MiRzQ99yWQ479zZLV4F8bQ` (coordinator) + saat lane sessions ([hire/lanes/README.md](hire/lanes/README.md)) | Mock, backend H2d–H7, phir lanes ko jodna | chal raha |

## 10. Log (naya upar)

- 29 Dec 2026 (session 6): #225 aur #230 merge, staging par; officer aur LiveKit ki settings lagi, `/jobs` khula. Agla: owner ek poori bharti staging par chala kar dekhe (email code, company verify, job, test, interview, offer).
- 29 Dec 2026 (session 6): saari lanes `claude/hire-base` par judi, SECURITY.md aur SPEC.md me candidate aur operator ke account; poori jaanch lanes me banti. CodeQL ke bache 17 alert owner ne galat alarm maan kar #225 ki haan di.
- 29 Dec 2026 (session 6): owner: "sabki haa hai, complete karo end to end, multiple session aur lanes me". Saat lanes khuli (L1–L7), sab `claude/hire-base` par judi. `/hire/home`, application ke har round me `attemptId`, interview ka sawaal room khulne tak server ke paas.
- 29 Dec 2026 (session 6, `session_01MiRzQ99yWQ479zZLV4F8bQ`): owner ne mock final kiya, backend shuru. Branch `deepakvish001/dreamy-hawking-mp87m2`, PR [#222](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/pull/222). H2d kadam 2–6, H3, H4, H5 aur H7 (backend) bane. Agla: H8a.
- 29 Dec 2026: owner ne Hire dobara shuru kiya, pehle design. Mock v1 bana ([hire/mock-v1](hire/mock-v1/README.md), tracker 191), v7 roop me. Mock HIRE-V2 se yahan alag hai, owner ki haan par HIRE-V2 me jodna: rounds me **AI interview** aur **final check** alag, ek login Learn aur Jobs ka (aaj `candidate_accounts` alag hai), har round aur sawaal par AI ka niyam, live interview ka video apne andar (LiveKit) third eye ke saath, desktop secure app (pehle Safe Exam Browser). Code nahi badla; agla code H2d kadam 2.

- 18 Oct 2026 (session 5): Owner ke kehne par Learn vs takeUforward ka plan (`docs/LEARN-TUF-GAP.md`, tracker row 121 +
  Faisle: features TUF jaise, code/content apna, TUF ka kuch copy ya reverse engineer nahi). H2d checklist likhi; kadam 1
  (`b52ea00`): migration 0074 (`hire_keep_days`, `erased_reason`, `claim_hash`, `hire_erase_events()`, `hire_claimable()`).
  Owner ne doosre account par jaane ko kaha: agla kadam H2d 2.

- 13 Oct 2026 (session 4): H2c poora. Session 3 ka kadam 6 yahan khatam: `npm run check` EXIT 0 (API 843), openapi me badlav
  nahi, `build:clients` + `budget` theek. W5 ✅. Limit: 7 din ki window `allowed_warning`, isliye H2d shuru nahi kiya; agla
  session H2d ki checklist likhe (§5 kadam 7).

- 13 Oct 2026 (session 3): W5: autosave ab har session ka apna ref (`autosave/<branch>--<id>`) aur purane HEAD par push nahi (STALE_GUARD). H2c kadam 1–5 + do reviewers ke sudhaar (`docs/hire/h2c-review.md`), faisle B12–B17. Kadam 6 (poora check) 5 ghante ki limit par ruka.
- 13 Oct 2026 (13, session 3): Autosave ka data-loss bug theek (W5 ka pehla hissa). 13 Oct ko purane container (HEAD
  bahut peeche) ke pehle tool call par hook ne `autosave/<branch>` force-push karke session 2 ka naya snapshot mita
  diya tha (sirf reflog se bacha). Ab: har session ki apni ref `autosave/<branch>--<session id ke 8 akshar>`
  (failure-modes #9), STALE_GUARD (HEAD `origin/<branch>` se peeche ho to push nahi, `stale`), aur
  `.git/autosave-status` (`ok`/`fail`/`stale`). §7 ke restore commands naye: saare `autosave/*` fetch, `$B--*` date se,
  parent == HEAD wala sabse naya lagao, baaki ka sirf `state.md` padho. Test `scripts/test/autosave.test.sh` (20 jaanch,
  local bare remote; purani script par 14 fail) CI me bhi.

- 12 Oct 2026 (12, session 2): CI ke saare jobs GitHub billing ki wajah se shuru hi nahi hue (PR #66 aur `main` dono);
  PR par comment aur tracker "Ruka hua kaam" me. H2b poora: 0072 (ek job par ek insaan ki ek live application),
  outbox `{later}` + `defer` (F2), `hire-application-store.ts` (sealed copy, blind index, job lock ke saath apply),
  `hire-apply.ts` (public job/careers, S8 notice English+Hindi, apply ki saari jaanch, portal projection, withdraw),
  `hire-messages.ts`, routes `/hire/public/*` + `/candidate/applications*`. Faisle B6–B11 HIRE-V2 §10 me. Naya env:
  `HIRE_GRIEVANCE_NAME`, `HIRE_GRIEVANCE_EMAIL` (owner se, tracker "Ruka hua kaam").

- 12 Oct 2026 (11, session 2): Owner ne PR #65 `main` me merge kiya (`a861b2b`), usse pehle GitHub par `main` ko is
  branch me merge kiya (`9cef709`); us merge ne `package-lock.json` ko kharab JSON bana diya, isliye `main` par `npm ci`
  fail hota tha. Is branch me `main` merge kiya (history nahi badli) aur lockfile npm se dobara banaya
  (`349949b` ka sahi lockfile + `npm install --package-lock-only`). H2a (`bbd86f8`) #65 ke baad ka hai: owner ki haan se PR #66 khuli.
  Dependabot ke jsdom 30.1.2 se console ka editor test toot gaya (click ke baad focus question box me nahi jaata, test
  galat field me type karta hai; browser par asar nahi): jsdom 30.1.1 par pin (console, web, root devDependency +
  `overrides`), aur `.github/dependabot.yml` me 30.1.2 ignore. Agla jsdom release aaye to dobara aazmao.
- 12 Oct 2026 (10, session 2): H2a: migration 0071 (saari Hire tables + statuses F29, `organisations.verified_*` F3,
  roles recruiter/hiring_manager P3/F6), `hire-store.ts`, `hire.ts` (S18 limits, S23 knockouts, fee wali JD hold),
  `/hire/jobs*` (409/422 me `problems`). Test ne pakda: ek transaction me fail hua INSERT poora transaction rollback
  karta hai (test theek kiya).
- 12 Oct 2026 (9, session 2): H1b poora (resume): `resume.ts` + `resume-worker.ts` (unpdf 1.8.1, fflate stream),
  store me file sealed (bucket ho to wahan), `PUT/GET/DELETE /candidate/resume`. HIRE-V2 §10 me "Build decisions"
  B1–B5. `npm run check` EXIT 0 (API 771). H2a ki checklist likhi.
- 12 Oct 2026 (8, session 2): H1a poora. Migration 0070 (accounts, sessions, codes, links + 9 tables par
  `not_applicant`), `candidate-store.ts`, `candidates.ts`, `candidate-routes.ts` (`/candidate/*`), S24 scope guard,
  S20 blind index, S6 forged-XFF test. Do kamiyan test se pakdi aur theek ki: applicant scope + org_id se `exams`
  dikhna; profile link me `javascript:` URL. Staging par XFF jaanch tracker "Ruka hua kaam" me.
- 12 Oct 2026 (7, session 2): W3 poora: `docs/hire/critique-fit.md` F1–F33, HIRE-V2.md §10 "Fit (F#)". Sabse bada:
  F1, H7 ka alag operator scope nahi, G1 ka staff-operator hi (sirf `hire_job_reports` operator-only). Slices toote
  (H1a/b, H2a–d, H4a–c, H5a/b, H8a/b, H9a/b). H1a shuru.
- 12 Oct 2026 (6, session 2, `5536252`): §5 kadam 0: `main` (G0–G4a, PR #47) is branch me merge (merge commit, force nahi).
  Hire ki migrations ab 0070+ se, tracker rows 110–120 (Faisle me "(plan 110…117)"). HIRE-V2.md §1/§7/§8/§9 me likha
  ki H7 G1 operator ko badhayega (naya login, `operators` table, `pko_` nahi) aur H6 G2 Library + `checkReference`
  dobara use karega. Fit prompt me G1/G2/G4/G5–G8 ka overlap joda. Limit ka tareeka: `list_events` nahi mila, to
  `get_session` ka `rate_limit_info` (§5).
- 12 Oct 2026 (5): W4 ke nateeje: autosave ke tested fixes (macOS timeout, staged secrets, CRLF, owner ka sandesh, worktrees nahi), statusline + limit-watch, sahi restore ka tareeka, `main` aage badh gaya (G0–G9) isliye pehle merge aur renumber. Limit `list_events` se dikhti hai.
- 12 Oct 2026 (4): Prompt ab generic hai (koi branch/PR nahi): [HANDOFF.md](HANDOFF.md) entry point, `git log --all`
  se dhoondha jaata hai. Autosave snapshot me `.claude/live/state.md` (tasks, owner aur Claude ke aakhri sandesh).
  `scripts/limit-watch.sh`: limit paas aaye to turant save aur Claude ko chetavni. Naya kaam ultracode par.
- 12 Oct 2026 (3): Sync ka dhaancha: tasks (§3), workflows ki sthiti aur scripts (§4, `docs/hire/workflows/`),
  sessions (§9), [RESUME-PROMPT.md](RESUME-PROMPT.md), autosave hooks (`4af00dd`).
- 12 Oct 2026 (2): Critique (security 24 items, product 22) aur unke faisle HIRE-V2.md §10 me.
- 12 Oct 2026 (1): H0. Design (`docs/HIRE-V2.md`), code map (`docs/hire/code-map/`), tracker rows 100–110, PR #65.
  Saath me ek purani "time bomb" theek ki: daily reminder ka email asli ghadi par queue hota tha, isliye 5 Oct ke baad
  4 tests (prep-engage, pwa) har baar fail hote (commit `dfe59fa`).
