# Staging acceptance: owner ke test se pehle Claude ki jaanch

[STAGING-FINISH.md](STAGING-FINISH.md) §9 ka suite (lane 1H, tracker row 142x). Deploy hua staging bahar se, ek learner ke
browser ki tarah, 6 tiers me jaancha jaata hai. Har wave ke deploy ke baad T0–T2 (+T4); wave 1 ke baad aur aakhir me T0–T4
poora. Pass hone par owner ko ek line + neeche ka "Owner test path".

## 1. Kab aur kaise chalta hai

- **Apne aap:** `main` par push → *Deploy API (VM)* + *Deploy pages (Vercel)* → dono hare hon tab
  `.github/workflows/staging-acceptance.yml` T0, T1, T2, T4, T5 chalata (us commit ka suite, us commit ke sha se milaan).
  Deploy fail ho to jaanch nahi chalti (wo deploy ka laal hai). Sirf docs/`.md` badle to dono deploy nahi chalte (ek hi
  paths filter), to jaanch bhi nahi; kisi commit ka ek hi deploy chale to staging do commit par hai: jaanch skip, notice ke saath.
- **Haath se:** Actions → *Staging acceptance* → Run: `tiers` (jaise `t0 t1`), `t3` (box, sirf raat IST me), `seed`,
  `expect_sha`, `t2_per_stage`.
- **Report:** artifact `staging-acceptance` (14 din): `staging-summary.md` (Record ki row, numbers, har fail aur finding),
  `staging-summary.json`, HTML report, T2 ke har page ka pehla screen (JPEG). Run ki summary me bhi wahi. Screenshots repo me nahi.
- **Laptop/sandbox se** (`packages/e2e` me):

  ```bash
  STAGING_CHROME=/opt/pw-browsers/chromium npx playwright test -c playwright.staging.config.ts --project t0 --project t1
  STAGING_T2_PER_STAGE=1 npx playwright test -c playwright.staging.config.ts --project t2 -g "S0 |S3 "   # thode pages
  node ../../scripts/staging-sweep.mjs --chrome /opt/pw-browsers/chromium --out sweep.json             # sirf T1, bina test runner
  ```

  Chromium Playwright ka (`npx playwright install chromium`) ya `STAGING_CHROME` wala. Requests browser ke page se jaati
  hain (`fetch`), Node se nahi: Vercel ka "Security Checkpoint" bare HTTP client ko rok sakta hai, browser ko nahi.

| Setting | Matlab | Default |
|---|---|---|
| `STAGING_URL` | site | `https://staging.parikshaa.org` (workflow: env `staging` ka `APP_URL`) |
| `STAGING_API_ORIGIN` | API ki VM (seedhe 403) | `https://api.<site ka host>` (workflow: `API_ORIGIN`) |
| `STAGING_SITE`, `STAGING_TRACK` | practice site, course | `demo`, `dsa-cp` |
| `STAGING_EXPECT_SHA` | staging par kaunsa commit hona chahiye | khaali: sirf pages = API; deploy ke baad: us run ka `head_sha` |
| `STAGING_SEED` | T2 ke pages, T3 ke problems, T4 ke sample | aaj ki tareekh (IST); wahi seed = wahi pages |
| `STAGING_T2_PER_STAGE` | T2 me har stage se kitne | 5 lessons + 5 problems + 1 hands-on (66 pages) |
| `STAGING_CONCURRENCY`, `STAGING_WORKERS` | API par ek saath requests, browser workers | 6, 2 (staging ek chhoti VM hai) |
| `STAGING_XFF_PROBE=1` | T0 ka sign-in probe chalao | band (workflow me on) |
| `STAGING_T3=1` | T3 chalao (likhta hai) | band |
| `STAGING_LEARNER_EMAIL` / `_PASSWORD` | pehle se bana (verified) learner: T3 usi se; T4 use sign in/out karke AI ke 403 `coming_soon` jaanchta | khaali: T3 naya learner banata, T4 ka wo check "waiting" |
| `STAGING_EXPECT_HINGLISH=1` | T1 me Hinglish zaroori, chahe API `?textLang=` na samjhe | band: har item `?textLang=hi-Latn` se maanga jaata; jawab me `textLanguage` ho (1B) to apne aap zaroori, na ho to "waiting" |
| `STAGING_EXPECT_VISUALS=1` | T1 me lesson visuals, T2 me player aur T3 me editorial ke dry runs zaroori, chahe API abhi visuals na de | band: koi lesson `visuals` me kuch de (3A) to apne aap zaroori; khaali `visuals: []` (2C ke baad, 3A se pehle) "waiting" |
| `STAGING_PACE_MS` | T5 ke do pages ke beech kitna ruke | 4000 (localhost par 0) |
| `STAGING_CHROME` | machine ka Chromium | Playwright ka |

## 2. Tiers

| Tier | File | Kya jaanchta | Likhta? | Pass |
|---|---|---|---|---|
| **T0** infra | `staging/infra.staging.ts` | `/api/health` 200 + `sha` (commit; `STAGING_EXPECT_SHA` ho to wahi); pages ka `<meta name="parikshaa-build">` = API ka sha; VM seedha (aur galat edge header ke saath) 403; 4 pages par security headers (CSP, HSTS ≥ 1 saal, nosniff, DENY, no-referrer, COOP, permissions) aur `X-Robots-Tag: noindex`; API ke jawab par bhi noindex; XFF probe | probe: 11 galat sign-in (`xff-probe-<ts>@example.invalid`, har baar alag `X-Forwarded-For`), fail ho to 11 aur (ek hi pata) | 100% |
| **T1** catalogue | `staging/catalogue.staging.ts` → `scripts/staging-sweep.mjs` | course ke 24 modules, 1,990 items, 0 locked; repo (`content/launch/S0–S5`) se item-dar-item milaan; har item 200; har lesson ka body + quiz (841); har problem ka question + signed-out par editorial band; 0 `// viz:`; Hinglish: har item `?textLang=hi-Latn` par `textLanguage` = `hi-Latn`, `textLanguages` me `hi-Latn`, text English wale se alag, aur har 20va item `?textLang=en` par plain wala hi text (1A + 1B ke baad); visuals: har lesson ke section visuals utne hi jitne repo me (126 = 112 dry run + 14 table; editorials ke 1,672 band editorial ke saath, T3 dekhta; kul 1,798) (3A ke baad); har picture 200 (2H/3B ke baad). `long` editorial har bhasha me level ke target ke 85% se kam nahi (faisla 11: L0 3,000 · L1 5,500 · L2 9,500 · L3 11,000; gate ke hisaab se shabd, code ke bina); baaki level-war report. Sweep ek run me ek baar (fail ke baad naya worker bhi wahi report padhta) | nahi | 100% (jo lane abhi aayi nahi wo "waiting", fail nahi) |
| **T2** render | `staging/render.staging.ts` | seed se 66 pages (har stage 5 lessons, 5 problems, 1 hands-on) × 1440 dark, 390 dark, 320 dark + har stage ka ek lesson 1440 light Hinglish = 204 page-loads. Site ki hashed files (`/assets/`) ek worker me ek baar hi maangi jaati hain (`kept-assets.ts`); har stage ka har tarah ka pehla page 390 par bina iske khulta hai, naye visitor jaisa: uska samay `page.firstLoadMs`, baaki ka `page.loadMs`. Har page: 200; 0 console/page error; 0 4xx/5xx; 0 raw `\|…\|` line; har `<img>` load (`loading="lazy"` wali bhi, pehle eager karke); jis lesson me dry run hai wahan player (`figure.dry`, 1E/3C; API lesson ke visuals de tab, warna `page.playerWaiting`) aur koi player fallback nahi; axe 0 serious/critical; screen se chauda nahi (kaun sa element, wo bhi); heading < 4 s; UI ke apne shabd English (`[data-content]`, code, editor aur course ke apne titles ke bahar Hinglish shabd-suchi ke 0 hit); Sahayak button "Coming soon in paid plan" kholta; AI endpoints (`/tutor`, `/credits`) ko 0 request | nahi | 100% |
| **T3** signed in | `staging/signed-in.staging.ts`, `staging/judge.staging.ts`, `staging/lesson-run.staging.ts` | naya learner: signup → Aaj → lesson done → reload par done → padhne ki bhasha reload par yaad (2D ke baad) → AI har endpoint 403 `coming_soon`, hint 1 (author ka) free, credits wahi (1B; pehle `GET /tutor` padhta: hint 1 sirf tab maangta jab wahi agla ho, kyunki `STAGING_LEARNER_*` wala learner har run me wahi hai aur hint 1 pichhle run me khul chuka ho sakta; agla hint AI ka ho to wo bhi 403 maanga jata) → sign out/in. Judge: har stage ka 1 problem × reference C++/Java/Python AC + repo ka galat WA + endless loop TLE + syntax CE; 14 custom checker × (AC + near miss WA); 3 anti-hash × (AC + unordered_map TLE); `canteen-queue-rotation` (tests storage me) AC; har verdict me chhupe test ka input/output nahi; solve ke baad editorial khulta, uske dry runs repo jitne (3A ke baad); endless loop ka TLE turant (Submit pehle fail par rukta, wave 3; 8 Dec se pehle 39 tests × 3 s ka 502); sabse zyada tests wale 3 problems (53, 50, 49) ka Java aur Python reference AC, submission ke 45 s budget (`SUBMIT_WALL_MS`) ke andar; har submission ka samay metric `judge.ms.<problem>.<what>` (intezaar ke bina), aur in 6 me koi budget ke aadhe se upar to finding (budget sahi program ke kareeb). Lesson Run (3D, `lesson-run`, learner "lesson-run"): S1 ka ek lesson (seed se), C++ aur Java ka code API se `ran` + repo ka expected output; browser me "Run this C++ code" → side tab, input pehle se bhara (publish ka "Input:" block), Output repo jaisa. 83 submissions; submit limit (429 `too_many_runs`: 10 ek saath, phir 5 s me ek) aur busy judge (503, Retry-After) par wahi submission dobara, intezaar report me (`judge.waitedMs`); bana learner poore run me ek (fail ke baad naya worker naya account nahi banata) | **haan**: `STAGING_T3=1` hi, raat IST | 100% sahi verdict |
| **T4** negative | `staging/negative.staging.ts` | seed ke 60 problems: repo ke chhupe test ka input view me nahi (samples me poora sample bankar, ya baaki view me kahin bhi; jo chhupa test kisi sample ka hi doosra roop hai wo content note, leak nahi); S6–S12 ke 164 lessons 404; locked item nahi khulta (abhi 0 locked: launch free); editorial band dono bhasha me + band editorial ke saath dry runs nahi; `/plus` `ai: "soon"` (1B); AI endpoints signed-out ko kabhi jawab nahi; signed-in learner (`STAGING_LEARNER_*`) ko review, followups, doubt, notes (aur agla hint, agar author ka free wala nahi) 403 `coming_soon`, credits wahi | sirf us learner ka ek session (sign in, phir out) | 100% |
| **T5** Learn ke pages | `staging/learn-pages.staging.ts` (jaanch `staging/visit.ts`) | TP2–TP8 ke 24 pages (plan, plan/new, achievements + rewards + rewards/coins + leaderboard, aptitude, contests, companies, experiences, profile, core-cs, blog, ide, saved-code, lists, notes, posts, reports, account, help, hall-of-fame, pricing, referral), signed in learner se, har page **ek hi load**, 1440 phir 390 px: apne naam se khula + h1, 0 console/page error, 0 fail request, koi hissa "load nahi hua" ya atka hua nahi, GET ke siwa kuch bheja nahi, axe 0 serious/critical, screen se chauda nahi. Jis page ka screen/feature site par band hai wo "waiting". Ek ek karke, `STAGING_PACE_MS` (4 s) ke antar se | sirf us learner ka session (sign in); padhna hi | 100% |

"Waiting" (skip) tab, jab check jis lane par tika hai wo staging par nahi: Hinglish (1A + 1B), lesson visuals aur player
(3A, phir 1E/3C), pictures (2H + 3B), padhne ki bhasha ka switch (2D), lesson code run (3D), T4 ka signed-in AI check
(`STAGING_LEARNER_*` secrets, aur `/plus` `ai: "soon"`). Wo lane aate hi wahi test apne aap sakht ho jaata hai.

**Host ka firewall (T5):** tez automated visits par Vercel ka browser check (`x-vercel-mitigated: challenge`) aata hai.
T5 use page ka fault nahi kehta: "The host's firewall stopped this visit…" likh kar rukta, baaki pages us run me nahi
kholta, aur check ko na dobara maangta na bypass karta. Aisa ho to T5 akela, baad me, `STAGING_PACE_MS` bada karke.
T5 ko `STAGING_LEARNER_*` chahiye (warna sirf `STAGING_T3=1` par naya learner banata; dono na hon to poora tier waiting).

**Apni machine par T5** (`packages/e2e` me, build ke baad; staging ko chhue bina):

```bash
PORT=4173 E2E_RUNNER=local node dist/server.js &                 # e2e database, use khaali karke
node dist/learn-site-cli.js http://localhost:4173                # ek site + learner banata, STAGING_* values chhapta
STAGING_URL=… STAGING_SITE=… STAGING_LEARNER_EMAIL=… STAGING_LEARNER_PASSWORD=… \
  npx playwright test -c playwright.staging.config.ts --project t5
```

## 3. T0 ka XFF probe: fail ho to

Throttle (`LoginThrottle`) (IP, email) par ginta hai. Vercel → Caddy → API: Caddy (`trusted_proxies 0.0.0.0/0`) Vercel ka
bheja `X-Forwarded-For` aage badhata aur Vercel ka pata jodta; API (`TRUST_PROXY=true`, Fastify) **pehla** pata client maanta.
Agar Vercel client ka apna `X-Forwarded-For` aage bhej de, to har nakli pata naya client, aur throttle kabhi nahi lagta.

- **Theek:** client hamesha do hop peeche hai (Caddy, phir Vercel), chahe Vercel header badle ya jode: `TRUST_PROXY_HOPS=2`.
  `docker-compose.yml` use API tak deta; `main.ts` (lane 1B, `trustProxyFromEnv`) use padhta: `TRUST_PROXY_HOPS` ho to
  utne hop, warna `TRUST_PROXY === "true"`. Ginti Fastify ko seedhi number ban kar **nahi** jaati (Fastify 5.12 me
  `trustProxy: 2` jaisa saada number kisi hop ko nahi maanta, kyunki socket apna proxy hai ye wo nahi jaanta): `server.ts`
  use apne trust function `trustHops(2)` me badalta. Client = socket se 2 hop peeche wala pata, aur header tabhi maana
  jaata jab socket hamare apne network (localhost, private range) se ho; seedha API tak aaya client apne pate se gina jaata.
  Caddy ko sirf Vercel tak seemit karna nahi chalta: Vercel apne edge ke IP nahi chhaapta.
- **`setup-server.sh` ise khud nahi lagata** (khaali rehta), kyunki galat ginti ka koi bahari nishaan nahi. Ek baar, haath se:
  1. VM par ek asli request ka `X-Forwarded-For` dekho (Caddy ka access log, ya API ka `request.ips` log): Vercel ke docs
     kehte wo header khud likhta hai (client ka ek pata), to API tak `client, <Vercel ka pata>` pahunchta.
  2. Wahi dikhe to `sudo TRUST_PROXY_HOPS=2 ./scripts/setup-server.sh` (VM par, `~/parikshaa` me). Uske baad har deploy
     wahi ginti settings file se rakhta. Vercel apne andar ke pate bhi jode to ginti unke hisaab se.
  3. Probe dobara chalao (workflow by hand, `t0`).
- **Probe ki seema:** ginti **zyada** ho (jaise 2, jab Vercel ke peeche sirf 1 hop ho) to har learner ek hi pata ban jaata:
  ek ke 10 galat try sabko us email par rokte, aur sign-up jaise IP-war limits (20 ka burst) sab par ek saath lagte. Probe
  ek hi runner se chalta, isliye wo tab bhi 429 paata aur **pass** hota: zyada ginti probe nahi pakad sakta. Isliye ginti
  sirf upar wale kadam 1 ke baad.
- **Probe khud batata hai** kaunsa haal: 11 alag nakli pate sab 401 → 11 aur, sab ek hi nakli pata. Wo 429 = API client ka
  header maanta hai (upar wala theek chahiye). Wo bhi 401 = har request naye pate se pahunchi (kuch sandboxes ka proxy har
  request par pata badalta) ya throttle band: workflow ke runner (ek pata) se dobara chalao.

## 4. Abhi ka haal (3 Dec 2026, ~18:00 UTC, wave 1 se pehle; sandbox se; 21:05 UTC ka dobara run neeche Record me)

| Tier | Nateeja | Kyun |
|---|---|---|
| T0 | 1/8 pass, probe fail | `sha` aur build meta nahi (ye lane + 1B deploy nahi hue); noindex nahi (deploy-web ka `ROBOTS=noindex` deploy nahi hua); VM seedha 403 ✓. Headers baaki sab sahi. Probe: 11/11 → 401 (control ke bina, sandbox ka pata shayad badalta: workflow ke runner se dobara) |
| T1 | 7/7 pass, 2 waiting | 24 modules, 1,990 items (120 lessons, 1,870 problems = 1,672 DSA + 198 hands-on), repo se 0 kami, 0 locked, 1,990/1,990 → 200 (p50 340 ms, p95 436 ms, max 1.3 s), 841 quiz, lesson bodies me 369 tables, 0 `viz:`, editorial sab band. Waiting: Hinglish (API `?textLang=` nahi samajhta: 1A + 1B), pictures (0). 21:05 dobara: 8/8 pass, 3 waiting (Hinglish, visuals: repo me 1,798 = 126 lesson + 1,672 editorial, API 0 deta; pictures), p50 330 ms, p95 408 ms; `long` editorial 0 (sab 1,672 `standard`) |
| T2 | 0/20 pass (6 pages: S0 + S3, `STAGING_T2_PER_STAGE=1`) | Har page: UI ke Hinglish shabd ("Sign in karo", "Aur vikalp", "Khojo", "Nateeja", …: lane 1C); Sahayak "Coming soon" nahi (1C). 0 console error, 0 4xx/5xx, 0 axe serious, 0 raw pipe, heading median 1.1 s (max 2.9 s). **Naya bug (ek lesson ka nahi, aam):** 320 px par 120 me se ~34 lessons screen se chaude (review ne sab 120 naape; 33 me wajah lesson ke neeche "pichhla/agla" link ka `lucide-arrow-right`, chaudai agle title ki lambai par: S4 `two-pointers` +110 px, `hash-set-tricks` +103, `array-in-place-tricks` +89, `binary-search-basics` +76, `how-to-learn-coding` bhi +18; maine 5 dobara naape, wahi). Link ko `min-width: 0` + ellipsis chahiye, ya icon ko wrap hone do (1C/2E). T2 320 par zyaadatar S4 lessons fail karega jab tak ye nahi |
| T4 | 3/4 pass, 1 waiting | 46 problems ke chhupe test view me nahi ✓; S6–S12 ke 164 lessons 404 ✓; 60 problems × 2 bhasha editorial band ✓; locked: 0 (waiting). Fail: `/plus` me `ai` field nahi (1B). Purana hidden-test check 7 problems (8 inputs) me jhootha leak deta (sample ke andar ka hissa, ya sample hi chhupe group me dobara): ab samples alag se jaanche jaate; seed 2026-12-06 par 52 problems ✓, un 7 par 0 leak |
| T3 | nahi chala | likhta hai: raat IST me, wave 1 ke deploy ke baad |

## 5. Record

Har run ki ek row (`staging-summary.md` ki pehli table wahi deti). Fail = nayi 142* row ya "Ruka hua kaam" (tracker).

| Date | Web | API | T0 | T1 | T2 | T3 | T4 | T5 | Run |
|---|---|---|---|---|---|---|---|---|---|
| 2026-12-03 18:00 UTC | missing | missing | FAIL 1/8 (probe FAIL) | pass 7/7 (+2 waiting) | FAIL 0/20 (6 pages) | not run | FAIL 3/4 (+1 waiting) | – | local (sandbox, lane 1H) |
| 2026-12-03 21:05 UTC | missing | missing | FAIL 1/8 (+1 waiting: probe nahi dobara) | pass 8/8 (+3 waiting) | FAIL 0/16 (S0 ke 5 lessons; 1C ke UI shabd + Sahayak, 3 par 320 px chaudai) | not run | FAIL 3/4 (+2 waiting; seed 2026-12-06) | – | local (sandbox, lane 1H, review fixes) |
| 2026-12-04 07:31 UTC | b6882003 | b6882003 | FAIL 8/9 (probe: dono daur 401) | pass 9/9 (+2 waiting) | FAIL 192/204 (12 lesson pages 320/390: Previous/Next ka lamba title) | not run | pass 4/4 (+2 waiting) | – | [47289770332](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/47289770332) |
| 2026-12-04 13:44 UTC | a475d8cb | a475d8cb | FAIL 8/9 (probe: tracker "Ruka hua kaam", VM logs) | pass 9/9 (+2 waiting) | pass 204/204 (#138) | not run (raat IST) | pass 4/4 (+2 waiting) | – | [47346643276](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/47346643276) |
| 2026-12-04 17:02 UTC | a475d8cb | a475d8cb | not run | not run | not run | pass 76/76 (+2 waiting; pehli baar, raat IST) | not run | – | [47382273361](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/47382273361) |
| 2026-12-08 06:40 UTC | bb39e27b | bb39e27b | FAIL 8/9 (XFF probe, owner ke VM logs) | pass 9/9 (+2 waiting) | pass 204/204 (wave 2) | not run (raat IST) | pass 4/4 (+2 waiting) | – | [48004036826](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48004036826) |
| 2026-12-08 17:02 UTC | bb39e27b | bb39e27b | not run | not run | not run | FAIL 75/76 (S3 `passbook-commands` endless loop cpp: 502) | not run | – | [48113220890](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48113220890) |
| 2026-12-08 17:33 UTC | bb39e27b | bb39e27b | not run | not run | not run | FAIL 76/77 (wahi 502, dohraya) | not run | – | [48118403399](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48118403399) |
| 2026-12-09 04:06 UTC | 5180772a | 5180772a | FAIL 8/9 (XFF probe, wahi) | pass 9/9 (+2 waiting: visuals, pictures) | pass 204/204 | not run | pass 4/4 (+2 waiting) | – | [48225724260](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48225724260) (wave 3 deploy ke baad apne aap, visuals se pehle) |
| 2026-12-09 05:17 UTC | 5180772a | 5180772a | FAIL 8/9 (XFF probe, wahi) | pass 10/10 (+1 waiting: pictures); visuals 112/112 | pass 204/204 (87 dry runs served = 87 players) | not run (raat IST) | pass 4/4 (+2 waiting) | – | [48234676772](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48234676772) (visuals write + reproject ke baad) |
| 2026-12-28 04:30 UTC | e9c9b708 | e9c9b708 | pass 9/9 (doosre runner se [52224669331](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/52224669331)) | pass | pass (design v7, lesson ka har hissa) | not run | pass (+2 waiting) | pass 28/28 (+5 band; [52212014965](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/52212014965)) | [52221658094](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/52221658094) |
| 2026-12-28 17:33 UTC | e677135e | e677135e | pass 9/9 | pass 10/10 (+1 waiting) | pass 324/324 | not run | pass 5/5 (+2 waiting) | 33 waiting (learner nahi) | [52348370916](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/52348370916) (#211) |
| 2026-12-28 18:47 UTC | d70b9570 | d70b9570 | not run | not run | not run | not run | not run | pass 39/39 (+3 band; Work with AI ke 8 page, drill aur lab judge par) | [52361357698](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/52361357698) (#212) |

**9 Dec, wave 3 ka staging kram** (`content-import.yml` `main` `5180772a` par; Deploy API [48225298910](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48225298910) ne 0096 lagaya):
visuals dry-run [48227282316](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48227282316) 1,672 items, 1,644 built, 28 FAIL (CONTENT-TODO Kaam 3; run "failure" isi wajah se) →
write [48230099907](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48230099907) 1,644 built and stored, wahi 28 fail →
write dobara [48233301699](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48233301699) 0 built, 1,644 kept →
reproject dry-run [48233628817](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48233628817) editorials 1,644 of 1,672, lessons 116 of 120 (112 dry runs), 1,756 drawn, 0 edited/unfit/failed →
only [48233903828](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48233903828) 1,760 of 1,760 rows likhe, 1,756 drawn →
dry-run dobara [48234416241](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/48234416241) 0 likhe jaayenge, 1,644 + 112 drawn.
Sandbox se `STAGING_EXPECT_VISUALS=1` sweep (T1): 8/8 pass (+1 waiting: pictures), visuals 112/112. Workflow me
`STAGING_EXPECT_VISUALS` ka input nahi; T1/T2 me har lesson visuals deta (koi `page.playerWaiting` nahi), to jaanch wahi sakht.
T3 baaki (raat IST).

## 6. Owner test path (~20 min)

T0–T4 hare hon tab owner ko ek line + ye raasta (laptop, phir phone par wahi):

1. `https://staging.parikshaa.org/practice/demo` kholo → Courses → "DSA + competitive programming".
2. Ek lesson padho (jaise S2 "Arrays: one name, many boxes"): headings, tables, callouts, code tabs, dry-run player,
   pictures. Padhne ki bhasha Hinglish karo, reload karo: Hinglish hi rahe. UI (menu, buttons) English hi rahe.
3. Lesson ke neeche quick-check sawaal; "done" karo.
4. Us module ka ek problem kholo → Code me apna hal → Run → Submit. Galat bhi ek baar bhejo: verdict, pehla fail test.
5. Editorial page: solve ke baad (ya 3 galat ke baad) khulta; approaches, code tabs, player.
6. Har Sahayak button: "Coming soon in paid plan", koi credit/khareed link nahi.
7. Phone par wahi 1–6 (390 px): kuch side me scroll na ho, sab padhne layak.
8. Jo achha na lage: screen ka naam + kya chahiye, ek list me. Har list ek feedback PR (wave 4).
