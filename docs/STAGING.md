# Staging: Supabase + Vercel + ek VM (G0)

[F1-GO-LIVE-PLAN.md](F1-GO-LIVE-PLAN.md) §8 ka runbook. Staging wo jagah hai jahan owner poora product khud chala kar dekhta hai, production se pehle. Production bilkul isi tareeke se banta hai, sirf naam aur secrets alag.

```
browser ──► Vercel  staging.<domain>          (web + console, static)
               │  /api/*  (+ X-Parikshaa-Edge header, Vercel ke env se)
               ▼
            VM  api.staging.<domain>          (Caddy → API + workers + runner/gVisor)
               │  Supavisor pooler (6543)          │  Storage REST
               ▼                                   ▼
            Supabase staging project (Mumbai): Postgres + proctor-media bucket
```

**Kyun aisa:** browser ko ek hi origin dikhta hai (`staging.<domain>`), isliye CSP `'self'`, cookies, purane links sab waise hi chalte hain, CORS ki zaroorat nahi. Vercel `/api` ko VM tak pahunchata hai; VM ka Caddy sirf wahi request maanta hai jisme Vercel ka lagaya **edge secret** ho. Isse client ka asli IP (Vercel `X-Forwarded-For` khud likhta hai) bharose layak rehta hai, aur login throttle sahi kaam karta hai. Seedha VM par aane wale ko 403.

Code me kya hai:

| Cheez | Kahan |
|---|---|
| Vercel ka build (web `/`, console `/console/`, `/api` proxy, security headers) | `packages/api/src/vercel-output.ts`, `npm run vercel-output -w @parikshaa/api` |
| Headers ek jagah (API aur Vercel dono) | `packages/api/src/page-headers.ts` |
| VM: Supabase DB ke saath sirf API + runner | `scripts/setup-server.sh` (`DATABASE_URL`, `APP_DOMAIN`), `deploy/vm/external-db.yml` |
| Photos Supabase Storage me | `packages/api/src/storage.ts`, migration 0066, `npm run media-move -w @parikshaa/api` |
| Bade tests (64 KiB se upar) Supabase Storage me, bucket `learn-tests` | `packages/api/src/test-sets.ts`, `content-tests-move.ts`, `npm run tests-move -w @parikshaa/api` (neeche 2a, "Tests storage me") |
| Deploy | `.github/workflows/deploy-web.yml` (Vercel), `deploy-api.yml` (migrate → VM → server check) |
| Tests | `vercel-output.test.ts`, `storage.test.ts`, `store/src/pooler.test.ts`, `proctor-store.test.ts`, `scripts/test/setup-server.test.sh` |
| Staging ki jaanch (deploy ke baad, owner ke test se pehle) | `.github/workflows/staging-acceptance.yml`, `packages/e2e/playwright.staging.config.ts` + `packages/e2e/staging/`, `scripts/staging-sweep.mjs`; kaise aur kya: [learn/launch/STAGING-ACCEPTANCE.md](learn/launch/STAGING-ACCEPTANCE.md) |

---

## 1. Owner: ek baar ke kaam

Har secret seedha us jagah daaliye jahan likha hai (Supabase, Vercel, GitHub, VM). **Chat me kabhi mat bhejiye.**

### 1.1 Domain

Do naam chahiye, jaise `staging.example.in` (pages, Vercel) aur `api.staging.example.in` (VM). Production ke liye baad me `example.in` aur `api.example.in`.

### 1.2 Supabase (staging project)

1. Supabase me naya project `parikshaa-staging`, region **ap-south-1 (Mumbai)**. Database password ek password manager me.
2. **Migrations:** GitHub → Settings → Environments → `staging` → secret `MIGRATE_DATABASE_URL` = Connect panel ka **session pooler** URL (user `postgres`). Pehli baar ek laptop/VM se, runtime role ka password set karne ke liye:
   ```bash
   DATABASE_URL='<session pooler URL>' PARIKSHAA_APP_PASSWORD='<naya lamba password>' \
     node packages/store/dist/migrate-cli.js
   ```
   (Uske baad har deploy `deploy-api.yml` se migrations khud chalata hai.)
3. **Runtime URL** (VM ke liye): **transaction pooler** (port 6543), user `parikshaa_app.<project-ref>`, password upar wala. Jaise:
   `postgresql://parikshaa_app.<ref>:<password>@aws-0-ap-south-1.pooler.supabase.com:6543/postgres`
   Transaction pooler theek hai: hamari RLS settings transaction ke andar hi lagti hain (`pooler.test.ts`).
4. **Storage:** Project Settings → API Keys → ek **naya secret key** (`sb_secret_…`) sirf is VM ke liye. Bucket `proctor-media` API pehli baar chalte hi khud banati hai, **private**; public bucket mile to API shuru hi nahi hoti.

### 1.3 VM (AWS Mumbai)

1. Ubuntu 24.04, `t3.large` ya bada, disk 40 GB. Security group: 80 aur 443 sabke liye, 22 sirf GitHub Actions/owner ke liye (ya SSM).
   4 se kam CPU wali machine bhi chalti hai: code runner ko 4 CPU milte, ya chhoti machine ke saare (`RUNNER_CPUS`, setup-server.sh har baar khud tay karta; Docker machine se zyada ki limit par kuch shuru hi nahi karta).
   **Staging abhi (9 Nov 2026):** Hostinger KVM 2 VPS (2 vCPU, Ubuntu 24.04), `api.staging.parikshaa.org`; pages `staging.parikshaa.org` (Vercel).
2. DNS: `api.staging.<domain>` → VM ka IP.
3. Machine par, repo clone karke (private repo ho to pehli baar ke liye ek read-only deploy key; uske baad har deploy `deploy-api.yml` job ke apne token se fetch karta hai, jo SSH ke input se git ke environment me jaata hai, kisi command line par nahi):
   ```bash
   git clone https://github.com/deepakvish001/Parikshaa-AI-Upgrade.git ~/parikshaa && cd ~/parikshaa
   sudo DOMAIN=api.staging.<domain> APP_DOMAIN=staging.<domain> \
        DATABASE_URL='<runtime URL, 1.2.3>' \
        SUPABASE_URL=https://<ref>.supabase.co SUPABASE_SECRET_KEY='<sb_secret_…>' \
        ./scripts/setup-server.sh
   ```
   Ye baaki sab poochh leta hai (admin email, Anthropic key, SMTP), `/etc/parikshaa.env` likhta hai (600), aur ek **edge secret** banata hai: `sudo grep PARIKSHAA_EDGE_SECRET /etc/parikshaa.env`. Isi file ki ek copy password manager me rakhiye: `PARIKSHAA_DATA_KEY` kho gaya to sealed jawab kabhi nahi khulenge.

### 1.4 Vercel

1. Naya project `parikshaa-staging` (Git se mat jodiye: deploy GitHub Actions karta hai, `--prebuilt`).
2. Project → Settings → Environment Variables: `PARIKSHAA_EDGE_SECRET` = VM wala value (Production aur Preview dono).
3. Domain `staging.<domain>` jodiye.
4. Account → Tokens → ek token (sirf is team ke liye).

### 1.5 GitHub (Settings → Environments → `staging`)

| Kya | Naam | Value |
|---|---|---|
| secret | `VERCEL_TOKEN` | 1.4.4 |
| variable | `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` | Vercel project → Settings → General |
| variable | `API_ORIGIN` | `https://api.staging.<domain>` |
| variable, optional | `ROOT_SITE` | the practice site (its slug; staging: `demo`) whose landing page, blog, pricing, hall of fame, Terms, Privacy and Refund pages open at the address itself. `deploy-web.yml` and `deploy-api.yml` both use it, so the VM needs no hand step (AWS: `put-secrets.sh`). Staging without it: `demo`. Production without it: `/` opens the exam app, and each site's pages are at `/site/<slug>/`. Even when set, `/` stays the exam app until that site's landing page is published and switched on: see 2c |
| variable | `APP_URL` | `https://staging.<domain>` |
| secret | `MIGRATE_DATABASE_URL` | 1.2.2 |
| secret | `VM_SSH_KEY` | deploy ke liye ek naya SSH key (private half) |
| variable | `VM_HOST`, `VM_USER` | VM ka naam/IP, jaise `ubuntu` |
| variable | `VM_KNOWN_HOSTS` | `ssh-keyscan api.staging.<domain>` ki line |

`production` environment me wahi naam, production ke values, aur **Required reviewers** (owner) on.

Jab tak ye set nahi, dono workflows kuch nahi karte aur "Not deployed: set …" likh dete hain.

---

## 2. Har roz

- `main` par merge → `deploy-web.yml` Vercel staging, `deploy-api.yml` migrations → VM update → server check. Kabhi-kabhi GitHub ki machine VM tak pahunch hi nahi paati (SSH timed out): tab `deploy-again.yml` wahi deploy nayi machine par khud dobara chalata hai, teen baar tak. PR par Vercel ka preview link (staging ki API se).
- Production: Actions → *Deploy API (VM)* → Run → `production`, phir *Deploy pages (Vercel)* → `production`. Pehle API, phir pages.
- Purane photos (Storage se pehle ke) ek baar: VM par `docker compose … exec api npm run media-move -w @parikshaa/api`. Dobara chalane par jahan ruka tha wahin se.
- Purane bade tests (database me rakhe hue) ek baar: `npm run tests-move -w @parikshaa/api`, pehle dry run, phir `-- --move`, phir `VACUUM FULL` (2a, "Tests storage me").

## 2c. Landing page aur bahar wale pages

- **Pata (canonical):** har page ka canonical, sitemap, JSON-LD aur social tags API ke `PUBLIC_URL` se bante hain, request
  ke Host se kabhi nahi. Staging: staging ka host. Production: `PUBLIC_URL=https://www.parikshaa.org`
  (`setup-server.sh` ka `APP_DOMAIN=www.parikshaa.org`), aur bina `www` wala domain usi par redirect.
- **Search engines:** staging ki VM par `ROBOTS=noindex` (`deploy-api.yml` har staging deploy par `ROOT_SITE` ke saath khud deta hai; production me khaali): har page par `noindex`
  aur `robots.txt` me `Disallow: /`. Vercel ka staging build ye apne aap bhi karta hai (`x-robots-tag` header aur apni
  `robots.txt`), API ki setting chhoot jaaye tab bhi.
- **Starter landing page lagana:** Actions → *Staging admin* → `command: landing-on`, `site: demo`. Pehle `dry_run` par
  tick rehne dein: log batata hai kya hoga. Phir tick hata kar dobara. Page save aur publish hota, sirf landing ka switch
  on hota, audit log me likha jaata. (`dry_run` jin commands me hai: `landing-on/off`, `open-for-review`, `close-for-review`, `streak-backfill`, `profile-page-on/off`. Baaki command tick rehne par chalte hi nahi, wajah likh dete hain.)
  Courses band ho to starter page khud nahi dikhta, Courses on hote hi wapas aata hai. Staff ka badla hua text kabhi nahi badalta; log me "LEFT AS IT IS" aata.
- **Wapas:** `command: landing-off` (sirf switch off; text console me rehta).
- **Saare naye pages dekhne ke liye kholna (sirf staging):** `command: open-for-review`, `site: demo`: pehle `dry_run` tick ke saath (list
  dikhegi), phir bina tick. Pricing, referral, Hall of Fame aur legal pages band hi rehte. Wapas: `close-for-review` har switch ko
  pehle jaisa karta; beech me kisi ne koi switch badla ho to use chhod deta aur bata deta. `PUBLIC_URL` ke host me `staging` na ho to
  command chalta hi nahi.
- **Public profile ka page (`/u/<username>`) aur share card:** `command: profile-page-on`, pehle `dry_run` ke saath. Profile ki screen,
  "Public profiles" aur "Profile page and share card" teeno switch ek saath on; har profile tab bhi private rehta jab tak learner khud na khole.
  Wapas: `profile-page-off` (sirf page ka switch band: `/u/...` turant 404). Vercel ka build bhi is commit ka ho, warna `/u/...` exam app kholta hai.
- **Projects (LEARN row 197):** pehle Actions → *Content import (VM)* → `stages: PROJECTS`, `gates: full` (asli judge har hal chala kar dekhta hai).
  Phir *Staging admin* → `command: projects-on`, pehle `dry_run` ke saath. Wapas: `projects-off` (learner ka kaam rehta hai). Page Projects ki screen `build` alag se on honi chahiye.
- **Labs (LEARN row 198):** pehle Actions → *Content import (VM)* → `stages: LABS`, `gates: full` (judge har hal aur har galat hal chala kar dekhta hai).
  Phir console → Learn settings → screens me "Labs" on. Ek lab hatana ho to console → Content → Labs (learner ka kaam rehta hai).
- **Purane learners ki streak (deploy ke baad ek baar):** `command: streak-backfill`, pehle `dry_run` ke saath.
- **Terms, Privacy, Refund:** draft console me (Content → Landing and blog). Jab tak kisi field me `[to fill]` hai, server
  publish nahi karta. Pehle vakeel padhe, phir publish, phir Learn settings → Features me us page ka switch.

## 2d. Hire ki settings (officer, LiveKit)

GitHub → **Settings → Environments → `staging` → Environment secrets → Add environment secret**. Value kabhi chat, commit ya PR me nahi. Agla
*Deploy API (VM)* inhe VM par laga deta hai (log me nahi dikhte, command line par nahi jaate); khaali chhoda naam VM ki purani value rehne deta hai.

| Secret | Kya |
|---|---|
| `HIRE_GRIEVANCE_NAME`, `HIRE_GRIEVANCE_EMAIL` | Shikayat officer. **Har public job page par dikhte hain.** Dono saath; inke bina job pages aur apply 503 |
| `LIVEKIT_URL`, `LIVEKIT_API_KEY`, `LIVEKIT_API_SECRET` | Interview ka apna video room. Teeno saath; aadhe hon to deploy ruk jaata hai, purana server chalta rehta hai. `LIVEKIT_URL`: `wss://naam.livekit.cloud`. Iske baad *Deploy pages (Vercel)* bhi, kyunki pages ki security policy me yahi pata aata hai |
| `LIVE_RECORDING_S3_ENDPOINT`, `_REGION`, `_BUCKET`, `_ACCESS_KEY`, `_SECRET` | Baad me: interview ki recording. Paancho saath, bucket private aur alag |

`HIRE_LEARN_SITE` (Learn aur Jobs ka ek login) staging par apne aap `demo`; production me environment ka variable.

## 2e. Email, AI ki key aur super admin

Wahi jagah, wahi tareeka (2d): `staging` environment ke **secrets**, phir *Deploy API (VM)*. Inke bina server apni purani value rakhta hai; 29 Dec 2026 tak
staging ka `SMTP_URL` khaali jagah ki taraf tha, isliye ek bhi mail nahi gaya aur candidate login ("Email me a code") nahi chalta tha.

| Secret | Kya |
|---|---|
| `SMTP_URL` | `smtps://EMAIL:PASSWORD@smtp.gmail.com:465`. Gmail par **App password** (Google Account → Security → 2-Step Verification → App passwords), 16 akshar bina space; apna asli password nahi. Hostinger mail ho to host `smtp.hostinger.com`. Production se pehle apne domain ka mail |
| `EMAIL_FROM` | `Parikshaa <EMAIL>`, wahi email jo upar hai |
| `ANTHROPIC_API_KEY` | Asli AI chahiye to; iska kharcha lagta hai. Console → Spend me mahine ki seema bhi lagayein |
| `PARIKSHAA_OPERATORS` | Super admin kaun: console me login wale email, comma se alag, sirf email. Us account par 2-step login on hona zaroori. Console ke menu me **Companies** tabhi dikhta hai. Kisi ko hatana ho to bache hue email likhein (khaali chhodne se purani list rehti hai) |

Galat shakal ka `SMTP_URL` ya `EMAIL_FROM` deploy ko shuru me hi rok deta hai. Password galat ho to deploy pass hota hai par mail nahi jaata: `outbox.last_error` dekhein.

## 2a. Content import (Learn ka course repo se staging par)

DSA + CP course ka content repo me hai: `content/launch/S0`, `S1`, `S2` (aage `S3`, `S4` … jab lanes ke branch merge
hon). Ise staging ki site par laane ke liye console me ZIP upload nahi karna padta (S1 me 5,849 files hain, ek ZIP me
2,000 tak hi jaati hain): **Actions → Content import (VM) → Run workflow**.

| Input | Default | Matlab |
|---|---|---|
| `stages` | `S0 S1 S2` | `content/launch` ke stage folders, isi kram me; ML ke 15 hisse `M0` se `M14` (`M0 M1 M2`) |
| `publish` | on | jo item paas hua, wo seedha Learn par live. Off: sirf jaanch, draft rakhe jaate hain |
| `gates` | `produce` | `produce`: runner sirf tests aur expected outputs banata hai (generators + Python reference). Baaki references, brute, wrong solutions, starters aur validator dobara nahi chalte: lane ka validator unhe chala chuka hai. `full`: har gate (VM ke 2 CPU par bahut der lagti hai) |
| `concurrency` | `settings` | ek saath kitne item runner par jaanchein. `settings`: VM ki apni setting (learners wale runner par 1, apne runner par `CONTENT_GATE_CONCURRENCY` ya 2; neeche 10). `1`-`4`: sirf is run ke liye, dono runner par. **2 ya zyada sirf shaant samay par**: import learners ka hi runner leta hai, unke slot ke saath (neeche 10, "Concurrency") |
| `target` | `staging` | `staging` ya `production`. Production tabhi chalta hai jab yehi commit **Staging acceptance** pass kar chuka ho aur `confirm` me jagah dobara likhi ho; uske apne secrets aur approval GitHub ke `production` environment se |
| `confirm` | khaali | sirf production: `org/site` dobara, jaise `parikshaa/learn` |
| `org`, `site` | `parikshaa`, `demo` | kis organisation ki kis practice site me |

Kya hota hai:

**Kai stage ho to ek hi run me** (`stages` me sab ek saath, jaise `F8 F9 F12 F5`), alag-alag run nahi (29 Dec 2026): har run shuru me live rows
dobara likhta hai aur har stage par poori site ka text padhta hai. Us din lagataar runs se Supabase ki disk ka burst kota khatam hua: import
`statement timeout` aur `Storage answered 544` par gira, aur site kareeb 40 minute dheemi ya band rahi. Aisa dikhe to import rokiye, pages ki raftaar
wapas aane dijiye, tab chalaiye. Database us din Nano se **Micro** kiya gaya.

1. Sirf `main` se chalta hai (staging main ka code chalata hai): content pehle merge, phir import. Merge ke baad us
   commit ka *Deploy API (VM)* poora hone dijiye, phir import chalaiye: koi deploy chal raha ho ya line me ho to pehla
   job (`machine-free`, `scripts/content-import-precheck.sh`) import rok deta hai ("a deploy of the API … is running
   or waiting"). Wajah: import aur deploy ek hi concurrency group (`deploy-api-staging`) me hain, taaki VM par dono
   saath na chalein, aur GitHub us group me pehle se line me khade run ko cancel kar deta hai: bina is jaanch ke import
   line me khade deploy ko cancel kar deta (wo commit agle push tak VM par na pahunchta), ya import ke intezaar me aaya
   push import ko chupchaap cancel kar deta. Import chalte hue push hua to deploy import ke baad chalta hai (import ke
   timeout tak, lagbhag 6 ghante, ruk sakta hai).
2. Migrations (jaise `deploy-api.yml`), phir SSH se VM: `~/parikshaa` isi commit par, API ki image isi commit par
   build (sirf content badla ho to Docker cache se jaldi; image me `content/` nahi hota), aur
   `packages/api/dist/content-import-cli.js` ek alag container me chalta hai: `content/launch` read-only, database aur
   runner VM ki apni settings (`/etc/parikshaa.env`) se. Chalti API restart nahi hoti, isliye wo stored tests padh
   sake tabhi import chalta hai (neeche "Tests storage me", "Pehle deploy, phir import"). Koi naya secret nahi: wahi
   `VM_SSH_KEY`, `VM_HOST`, `VM_USER`, `VM_KNOWN_HOSTS`, `MIGRATE_DATABASE_URL`.
3. Har stage ek upload hai, bilkul console ke bulk upload jaisa: schema, rules, duplicate check (bundle aur site dono se),
   version rule, phir runner. Console → Content me har upload dikhta hai, `source: repo` aur gates ke saath; audit log
   me `practice.content_imported` aur `practice.content_published` (gates aur commit ke saath).
4. Report Actions ke log me: har item `PASS` / `SKIP` (yahi version aur content pehle se hai) / `FAIL` (wajah ke saath).
   Ek bhi FAIL ho to job laal hota hai, par jo paas hue wo rakhe (aur publish) ho chuke hote hain.
   Pehli baar S0-S2 (675 items, `produce`) me VM par kai ghante lag sakte hain (har item ke Python tests runner par
   banate hain): S2 akela (334 items, ek-ek karke) 3 ghante se upar chala (run 46619167377). Log me har minute "x of y
   checked" aata hai. Import job ka timeout 350 minute hai (GitHub ke hosted runner ki seema 360): jo stage timeout se
   kat jaaye uska is run me kuch publish nahi hota (neeche 7). Isliye bada stage alag run me chalaiye, aur shaant
   samay par `concurrency` 2 se.
5. Dobara chalaiye to sirf naya ya badla hua aata hai. Live item ka content badla par version wahi hai to FAIL: "Raise
   the version" (item.json me `version` badhaiye). Pichhli baar `publish` off tha to is baar wo drafts publish ho jaate hain.
6. `dsa-cp` ek hi track banta hai: har stage apne modules laata hai, aur modules curriculum (`dsa-cp.json`) ke kram me
   lagte hain, kisi aur stage ke modules hate nahi. Module ke andar items `placement.position` ke kram me, isliye module me har item ki apni position (chapter ka index × 100 + n; do item ek position par hon to doosra FAIL). Track ka
   title aur description pehle publish hue stage ke manifest se aate hain: isliye har stage ke manifest me ye poore
   course ki baat karein, stage ya bundle ki nahi (`content-tracks.test.ts` jaanchta hai).
7. Pichhla import beech me kat gaya (timeout, SSH toota, cancel) to uske jo items runner ka intezaar kar rahe the, wo
   agle import me us bundle ke naye upload ke ho jaate hain: purane upload me wo `FAIL` "Superseded by upload …" dikhte
   hain, aur runner har item ko ek hi baar chalata hai.
8. Ek stage ke saare items runner se nikal jaayein, tabhi agla stage padha jaata hai. Runner der tak band ya bhara
   rahe (worker har item ko dhai minute me 6 baar koshish karta hai, claim rakhte hue, phir ek minute tak check
   program; aise 4 daur, lagbhag 15 minute, me ek bhi item aage na badhe) to import wahin rukta hai: wo stage `the runner did
   not take N items`, aur baaki stage `not imported: the runner did not finish S…` (job laal). Dobara chalaiye: wahi
   stage aage se, phir baaki. Isliye import ka ek hi stage ek waqt par runner ka intezaar karta hai.
   Jab tak koi doosra worker (jaise API ka, jo Console → Content me us upload ka page khulne par, ya har 5 minute ke
   sweep par, jaagta hai) stage ka koi item chala raha ho, wo look nahi gini jaati: import uska intezaar karta hai,
   chahe API ki lane me wo der tak ruke. Log me `another server's worker is checking N of them` dikhta hai. Par aisi
   look ginti ko phir se shuru bhi nahi karti (run 46619167377 me runner kuch nahi le raha tha, API ka worker har doosri
   look par ek item pakad leta, aur har baar ginti zero hone se import 4 ghante tak rukta raha). Wo worker 5 minute
   chup rahe (API beech me restart hua) to import khud wo item le leta hai.
   **Ek item jo runner nahi leta** (har koshish par 500 jaisa jawab, ya connection toot jaana, par runner baaki kaam
   le raha hai): worker 6 koshish ke baad ek chhota check program (`print(1)`) bhejta hai, ek minute tak 5 baar (0,
   5, 15, 35, 75 s): jo item apni request se runner gira de, uske baad runner restart hote waqt pehla check bhi girta,
   aur item phir sabse aage aa jaata. Check ek baar bhi na chale to runner hi band hai: item bina gine wapas, loop
   rukta hai, aur log me `the import's worker stopped: The runner did not take <slug> … (last: <runner ka jawab>); nor
   a short check program, 5 tries (last: …)`. Sirf aisi look hi 4 me gini jaati hai. Check chal jaye to galti item ki
   hai: item 1 minute (phir 2) ke liye taala jaata hai (`put off`, migration 0089), log me har baar `the import's
   worker: The runner did not take <slug> … (last: …), though it took a short check program: put off 1 min (look 1 of
   3)`, aur worker uske peeche wale items leta rehta hai (pehle ek item par poora stage ruk jaata tha: head-of-line).
   Ye looks nahi gini jaatin; jab bache saare items taale hue hon to import ki line `put off` kehti hai aur pehle
   item ke samay tak rukti hai. Teesri look par bhi na le to item `FAIL`, gate `runner`, runner ke apne shabdon ke
   saath; stage poora hota hai aur report aati hai. Runner ne 503/busy kaha to check nahi bhejta (wo runner ka jawab
   hai, item ka nahi): log me `no check program was sent`, jaise `no_clean_slot` par (runner restart kijiye).
   Runner ka 400/413 (request jaisi hai waisi nahi lega: bahut tests, bahut bada) item ko turant `FAIL` karta hai.
   **Runner ka slot (1 Dec 2026 ki jad):** runner apne container me process 1 hai, jo orphan process ko reap nahi
   karta. Time limit par roka gaya run apne PID namespace ka pehla process zombie chhod deta tha (slot ke uid ka), aur
   us slot ki har agli run `Processes of uid … survived cleanup` (500) deti; free slot list LIFO thi, to ek-ek karke
   aane wali requests (import ki) hamesha usi kharab slot par jaatin. Ab run ko uske namespace ke pehle process se
   roka jaata hai (unshare use reap karta hai), slot baari-baari milte hain, aur jo slot saaf na ho wo seva se bahar
   (`/health` me `unclean`; sab bahar hon to 503, runner restart kijiye).
9. Console ki seemaayein (Learn PLAN P16: ek org ke 3,000 item intezaar me, ghante me 60 upload, usse upar 429 `busy`)
   import par nahi lagtin: ye route nahi, operator ka command hai, aur upar ke 7-8 ki wajah se khud ek stage ek baar
   me chalta hai. Saare stage (S0-S12, 3,600+ item, 13 upload) ek run me aa sakte hain. Import ke upload console ke
   ghante wale 60 me nahi gine jaate; par uske intezaar wale item console ke 3,000 me gine jaate hain (runner wahi
   hai), to bade import ke beech console ka bada upload 429 pa sakta hai.
10. Runner: wahi jo API ki content lane leti hai. `CONTENT_RUNNER_URL` (+ `CONTENT_RUNNER_TOKEN`, warna
    `RUNNER_TOKEN`) `/etc/parikshaa.env` me ho to content ka apna runner, warna API ka in-house runner
    (`http://runner:4000`); Judge0 kabhi nahi (D26). Apne runner par `CONTENT_GATE_CONCURRENCY` (default 2) ek saath
    kitne item. Learners wale runner par import 1 item ek saath chalata hai, `CONTENT_GATE_CONCURRENCY` kuch bhi ho
    (run ka `concurrency` input alag hai, neeche): wo API ki queue ke peeche nahi rukta (alag process hai), seedha
    learners ke slot leta hai. Abhi staging par teeno khaali hain, isliye bade import shaant samay par chalaiye. Log ki
    pehli line batati hai kaunsa runner aur kitne ek saath.
    `/etc/parikshaa.env` me `JUDGE_CONCURRENCY` VM ke CPU jitna rakhiye (runner ke utne hi slot hain; 2 CPU wale
    VM par `JUDGE_CONCURRENCY=2`). Khaali chhodne par API ki queue 8 maanti hai, aur jo program runner ke 2 slot
    se zyada hon wo runner ke andar line me lagte hain, jahan learner ko content check se pehle jagah nahi milti.
    `RUNNER_APART=on` (wahi file, phir runner dobara shuru): har test ka apna sandbox, jaisa 30 Dec 2026 se pehle tha. Kaafi
    dheema; sirf tab jab shak ho ki ek sandbox me saare tests chalane se nateeja alag aa raha hai.
    **Concurrency (`concurrency` input):** `settings` par upar wala hi. `1`-`4` chuna to sirf us run ke liye utne item
    ek saath, dono runner par (`content-import.sh` use `--concurrency N` banakar VM ko deta hai,
    `content-import-vm.sh` container ko `IMPORT_CONCURRENCY=N`; CLI ka `importRunner` ise setting se upar rakhta
    hai). Staging ke 2 CPU wale runner ke 2 hi slot hain: `2` un dono ko bhar deta hai, is beech learners ke program
    runner ke andar line me rukte hain. Isliye 2 ya zyada sirf shaant samay par (raat, koi contest ya class nahi), aur
    3-4 tabhi jab runner ke slot zyada hon (bada VM ya content ka apna runner); 2 slot par wo bas runner ke andar line
    lambi karte hain. Kaise: **Actions → Content import (VM) → Run workflow** → `stages` `S2`, `concurrency` `2`.
    Log ki pehli line me `2 items at once` dikhna chahiye.

### Sirf shabd badle (P4, 29 Dec 2026)

Kisi item ka naya version (`version` badha hua) jisme **sirf shabd** badle hon, runner par nahi jaata: pichhle version ke tests,
storage ka pointer, samples ke expected output aur dry run wahi rehte hain. Baaki har gate chalta hai (schema, rules, bhasha,
maths, duplicate, version, doosri bhasha ke text, tasveer). Report me aisi line: `PASS (words only) dsa-problem <slug> v2, live`.

- **Shabd kya hain** (`content-uploads.ts` `WORDS`): title, statement/stem, input/output ka text, constraints ka text,
  `statement_rules`, hints, approaches, editorial, `translations`, `seo`, `revision_card`, glossary, check, doubts, follow_ups,
  facts, video; aur dikhne wale sample ki `explanation`. Sample ka input ya expected **shabd nahi**, na chhupe test ka kuch bhi.
  Kahan aur kaise dikhta hai (`STANDING`: tags, placement, related, difficulty, level, tier…) badle to bhi runner nahi chalta.
- **Baaki har cheez** (tests, solutions, generators, validator, starters, limits, checker, languages, `constraints_structured`,
  SQL ke datasets aur queries, web ki files aur checks, check ka title bhi) dono version me hash se bilkul barabar honi chahiye.
  Ek byte ka farak, schema ka koi naya field, ya rakhe hue tests ki ginti, id ya sample input plan se na mile: poora purana raasta.
- Dry run ke apne shabd (caption, alt, uska Hinglish) badle to sirf wo dry run runner par dobara banta hai (tests nahi); report me
  `(its dry run's words too: drawn again on the runner)`. Bahut saare captions badalne wala import isliye dheema hoga.
- `produce` se live hua version sirf `produce` import ke liye chalta hai; console ka upload (har gate) use nahi maanta.
- Publish: live problem jis stored set ko pehle se padh raha hai, wo download nahi hota, bas storage se poocha jaata hai ki
  object hai (HEAD). Jawab "haan" na ho to purani jaanch: poora set laakar sha256 milana.
- Import ek saath 6 item dekhta aur publish karta hai (`LANES`, `content-import-cli.ts`), par runner par ek saath utne hi item
  jaate hain jitne `concurrency` kehta hai. Database ke connection: zyada se zyada 7 (pehle 2).

**Naap (local, asli Postgres 16, 2 CPU par import, database tak 3 ms aur storage 40 ms ka banaya hua der, site par 8,668 problems):**
S10 ke 300 DSA problems ka naya version, publish ke saath: **lagbhag 21 second (0.35 minute)** (pehle ke code se 69 s, wo bhi 633 problem wali chhoti site par
aur bina explanation badle). Runner ki 0 request. Memory 835 MB se 330 MB. Isse andaaz: poore 8,668 (lagbhag 50 stage) lagbhag 10-20 minute; staging par
napa nahi gaya, aur import ke shuru ka `reproject` + tests move isme nahi hai.

### Tests storage me (2 Dec 2026 se)

**Kyun:** staging ka database 1,438 MB tak pahuncha aur Supabase ke free plan ne use read-only kar diya (import aur
deploy dono ruke). `content_items` 1,343 MB tha: uske `built` me 922 items ke tests 1,271 MB (539 drafts 1,208 MB, 383
published 63 MB), sabse bada 9.8 MB (canteen-queue-rotation). Launch ke 3,617 problems par yahi 15 GB ek copy hota
(draft + practice row: do copy). Owner ka faisla (2 Dec): tests Postgres se bahar, Supabase Storage me gzip karke, aur
publish ke baad `built` se bytes hata do.

Ab kya hota hai:

- Jis item ke tests ka JSON 64 KiB se bada hai (S2 se aage lagbhag sab), uske saare tests gzip karke **private bucket
  `learn-tests`** (`LEARN_TESTS_BUCKET`) me ek object: `<org>/tests/<sha256>.json.gz`. Row me sirf `storedTests`
  (sha256, ginti, hidden ginti, size, aur dikhne wale samples), 1-2 KB. Chhote sets (S0, S1: 2-3 KB) row me hi rehte hain.
- Worker item paas hote hi set storage me rakhta hai, draft likhne se **pehle** (3 koshish). Storage na le to item `FAIL`,
  gate `storage`, kuch nahi rakha jaata: dobara upload/import kijiye.
- `NODE_ENV=production` (VM ki API image, import ka container bhi) me storage set na ho to 64 KiB se bade tests wala
  item `FAIL` (gate `storage`): bade tests database me kabhi nahi jaate. Bina production (local, e2e) pehle jaisa row me.
  Content import isi haalat me shuru hi nahi hota ("Not imported: no test storage …", exit 2): warna S2 se har item
  ghanton ke gates ke baad hi gate `storage` par `FAIL` hota.
- Publish par practice problem me wahi reference jaata hai (draft aur problem ka ek hi object), aur publish ke baad item
  ke `built` me sirf reference bachta hai. Jis draft ko purane worker ne tests ke saath rakha tha, wo publish hote waqt
  storage me jaata hai (storage na le to publish us item ko mana karta hai: "publish it again in a while").
- Publish se pehle set ek baar storage se padha jaata hai aur sha256 se milaya jaata hai. Na padh paaye (is server par
  storage set nahi, object gayab, doosra `LEARN_TESTS_BUCKET`, storage band) to wo item mana: "Its tests cannot be read
  from storage". Warna problem live hota aur har submission 503 paata. Storage band tha to thodi der me dobara publish;
  object hi gayab hai to naya version upload kijiye.
- Submit par judge set ek baar laata hai, API ke andar cache me rakhta hai (`TESTS_CACHE_MB`, default 256), aur sha256,
  size aur ginti milata hai. Storage band, object gayab ya kharab: learner ko **503 `tests_unavailable`**, submission
  record nahi hota, API log me error ("A problem's stored tests could not be read"). Judge ki queue bhari ho
  (`judge_busy`) to submission set laane se **pehle** lauta di jaati hai. Run, problem ka page aur Sahayak sirf samples
  lete hain: unhe storage nahi chahiye.
- Cache ka size aur egress: cache sirf API ke process me hai, har deploy par khaali. Ek set lagbhag 1.9 MB gzip (23
  objects 44.2 MB, napa), JSON me average ~2 MB, sabse bada 13 MB: 256 MiB me ~100 sets. Har cache miss = ek download,
  Supabase Storage egress (Pro me 250 GB/mahina shaamil). Ek learner submit limit par (0.2/s) har baar naya bada problem
  le to din ka ~33 GB tak ho sakta hai. VM ki RAM dekh kar `TESTS_CACHE_MB` badhaiye (jitne problems learners sach me
  khol rahe hain, utne sets); Supabase → Usage me Storage egress dekhte rahiye. Disk par cache abhi nahi (agla slice).
- Settings: wahi `SUPABASE_URL` + `SUPABASE_SECRET_KEY` (photos wale, 1.2.4). Bucket API (aur import) pehli baar chalte
  hi khud banati hai, private; public mile to shuru nahi hoti. `LEARN_TESTS_BUCKET` kabhi photos ka bucket nahi ho sakta
  (API mana karti hai). Koi migration nahi: sab jsonb me hai, purani API bhi chalti rehti hai, par stored problem ko jaanch
  nahi sakti: Submit par "no tests" (`not_practicable`), Run aur problem page par koi example nahi. Kabhi sirf samples par
  nahi jaanchti.

**Pehle deploy, phir import (version skew):** import naye image ke ek one-off container me chalta hai, chalti API
restart nahi hoti. Isliye `content-import-vm.sh` shuru me hi poochhta hai ki chalti API stored tests padh sakti hai
(uske container me `packages/api/dist/test-sets.js`, aur 142o se `dist/content-publish.js` me `storeHandsOn`: lesson ke
source item me hands-on ke tests ab pointer ho sakte hain, jise 142o se purani API publish nahi kar sakti). API band ho, ya purani ho (deploy beech me ruka, jaise 2 Dec ko
database read-only hone par, ya rollback), to import kuch bhi badle bina ruk jaata hai: "Not imported: the running API is
older than this import … Deploy this commit first". Tab **Actions → Deploy API (VM) → Run workflow**, phir import.

**Rollback ka niyam:** ek baar tests storage me gaye (import chala, ya `tests-move --move`), API ko is commit se peeche
**mat** le jaaiye: purani API un problems ko jaanch nahi sakti, aur tests wapas row me laane ka koi command nahi (wo
database ko phir bhar dega). 142o ke baad (lesson ke `content_items.item` me hands-on tests ki jagah `storedTests`) API ko
142o se peeche bhi mat le jaaiye: purani API aise lesson draft ko publish karte waqt ruk jaati hai. Gadbad ho to aage ka fix
deploy kijiye (roll forward).

**Live text dobara project karna (142p, 142r, H3; 3 Dec 2026):** publish ab dry run (frames@1) numbered captions ki list
(loop ki state pehle, inline code me: 142r), solution tabs bina `// viz:` / `# viz:`, 14 table visuals asli GFM table, lesson
ke summary/misconception/interview sections `> [!SUMMARY]` / `> [!WARNING]` / `> [!INTERVIEW]` callout me, aur har row ka
Hinglish (`translations`) ek hi write me likhta hai (lane 1A). Pehle se live rows (wahi version + hash, re-import `SKIP` karta)
`reproject` se badalte hain: `practice_problems.editorial` + `translations`, `prep_lessons.body` + `translations`, har lesson ke
quiz aur hands-on problems ke `translations`, aur manifest wale tracks/modules ke `translations`; sirf wo row jo abhi bhi
bilkul kisi purane publish jaisi hai (142p se pehle, 142p wala, ya ab ka). Staff ka console edit "edited" gina jaata aur chhoda
jaata (naam log me); jis row ka question ab uske overlays nahi leta (console me MCQ ke options ya test badle) wo "unfit"
gina jaata aur chhoda jaata, run nahi rukta. Content import ise har run me move ke baad, stages se pehle chalata (kabhi
`--force` nahi), aur chalti API me `stripVizMarkers` + `overlaysOf` (H3) maangta.

**Kaise chalayein (Actions → Content import (VM), input `reproject`):**

1. **Deploy pehle:** `main` par is code ka Deploy API (VM) hara ho (0081 migration bhi wahi lagata).
2. `reproject = dry-run` (`stages` me kuch bhi, jaise `S0`: workflow maangta hai, par import nahi hota): VM par naye image
   me sirf `content-reproject-cli.js` bina `--write`. Kuch nahi badalta (migration bhi nahi chalti, chalti API ka version
   nahi poochha jaata). Log me ginti padhiye. S0–S5 par ummeed:
   **2,711 problem rows** (1,672 DSA + 841 quiz + 198 hands-on), **120 lessons**, dsa-cp track (6 stage manifests) aur
   **24 modules**; "edited" / "unfit" wale naam log me.
3. Ginti sahi ho to `reproject = only`: wahi `--write` ke saath, koi stage import nahi. Summary "Wrote N of N rows' text
   again"; "changed meanwhile" aaye to dobara chalaiye (likhi row chhod di jaati hai).
4. Phir dobara `reproject = dry-run`: ab 0 "would be written again" aana chahiye (sirf edited/unfit bache).
5. `reproject = import` (default) aage ke har import ke liye: stages se pehle yahi re-projection, phir import. Agle lesson
   import se **pehle** reproject zaroori: language rule live `prep_lessons.body` se milata hai.

Haath se (VM par): `docker compose … run --rm --no-deps -T api node packages/api/dist/content-reproject-cli.js --org parikshaa`
(dry run), phir wahi `--write`. `--force` sirf naam wale rows dekh kar: wo staff edit mita deta hai. Deploy ke baad aur
reproject se pehle console se aaya lesson purane body se milaya jaata hai: S0–S5 par nuksaan nahi (112 me sabse kam milaan
0.9717, niyam 0.8).

**Problems ka level + extras (TP1 lane L4a, migration 0100; 17 Dec 2026):** publish ab har DSA/SQL problem ka `level` aur
`extras` likhta hai (`content-extras.ts`, `extrasOf`). 0100 se pehle publish hui live problems me ye khaali hain (`level`
null, `extras` `{}`), aur re-import unchanged version `SKIP` karta, isliye inhe `reproject` ke extras options bharte hain
(`content-reproject-cli.js --extras`, `content-reproject-extras.ts`). Kram (Actions → Content import (VM), `stages` me kuch
bhi jaise `S0`, import nahi hota):

1. **Deploy pehle:** `main` par 0100 wala Deploy API (VM) hara ho.
2. `reproject = extras-dry-run`: sirf ginti ("whose level or extras differ"), kuch nahi badalta, migration nahi, chalti API
   nahi poochhi jaati.
3. `reproject = extras-only`: wahi `--extras --write`. Chalti API me `extrasOf` maanga jaata (warna "older than this
   import", kuch nahi badla). "changed while … written" aaye to dobara chalaiye.
4. Phir `reproject = extras-dry-run`: ab 0 differ aana chahiye.
5. Phir `reproject = only` (upar wala text reproject; pehle `dry-run` se ginti dekh lijiye): extras ka Hinglish rows ke
   `translations` (har overlay me `extras`) me rehta, jo sirf text reproject likhta.

Haath se (VM par): `docker compose … run --rm --no-deps -T api node packages/api/dist/content-reproject-cli.js --org parikshaa --extras`
(ginti), phir wahi `--write` ke saath.

**Wave 3: dry runs aur pictures publish aur reproject me (lane 3A, 8 Dec 2026; plan 142y):** publish ab har dry run jo
Learn bana sakta hai (DSA editorial ka traced dry run jiska built doc item se milta hai, lesson ka haath se likha
`frames@1`) ki `content_visuals` row likhta hai, aur `[[visual:id]]` marker text me sirf wahin rakhta hai jahan row hai;
row aur marked text ek transaction me (pehle row bina markers ke likhi jaati; doosri write fail ho to version alt text ke
saath live rehta, log kehta hai "re-projecting writes them"). Console upload ka worker bhi traced dry runs wahi banata
jaise visuals command; jo na bane wo warning, item pass, alt dikhta. Pictures (P18, P20b) intake par header se padhe
jaate, worker library me encode karta (migration `0096_content_upload_files`: upload ki files encode tak), publish
uses likhta. **Production me `learn-media` bucket (O28) tak picture wala item intake par mana** ("this server keeps no
pictures yet"); S0–S5 me 0 pictures. Publish us item ko mana karta jiska picture check ke baad hataya/block hua. Repo
import aur validator picture limits har chapter folder par lagate (300 pictures / 18 MB / 600 MP; chapter alag fail), ek
import me naye picture files 128 MiB tak (upar ho to poora import mana: chapters console se). Lesson ke code ka `stdin`
ab body me "Input:" block (caption ke baad, "Output:" se pehle), lane 3D ke Run ke liye.

Reproject (wave 3): har ginti line me "N pictures" bhi; "dry runs drawn" ke baad "(N kept as they are …)": jis dry run ka
doc naye trace harness ne purana kar diya, uski row aur marker visuals command ke dobara banane tak rehte (`--force` bhi
marker rakhta). Publish par picture links ki write fail ho to reproject likhta; lesson ke quiz/hands-on problems ke bache
picture links (lesson me ab koi picture nahi) reproject hatata. Live rows sab `before-3a` format me hain (markers nahi,
"Input:" nahi): reproject unhe publish ka maanta aur markers + rows + input ek guarded write me likhta.

**Kram (wave-3 PR `main` me, Deploy API hara, 0096 laga: `\dt content_upload_files`):** `content-import.yml` ke inputs se
(har run ka conclusion khud dekhiye):
1. `visuals=dry-run`: 1,672 items, ~1,644 bante, ~28 fail (CONTENT-TODO Kaam 3 + `fibonacci-at-huge-n`); run "failure"
   dikhata kyunki items fail, FAIL lines padhiye.
2. `visuals=write` (chahein to `visuals_limit=600`, dobara chalane par wahin se): ~1,644 "built and stored"; doosri baar
   ~1,644 "kept", 0 built.
3. `reproject=dry-run`: editorials ~1,644 likhe jaayenge (text, Hinglish, dry runs; 0 time limits, 0 search fields,
   0 pictures), ~1,644 dry runs drawn; lessons: 116 likhe jaayenge (112 dry run wale, 72 "Input:" wale; dono milakar 116
   of 120: text, translations, 112 dry runs), 112 drawn; 0 edited, 0 unfit, 0 failed.
4. `reproject=only`, phir `reproject=dry-run`: 0 likhe jaayenge, ~1,644 + 112 drawn, 0 kept. Read-only SQL
   `SELECT locked_with, source, count(*) FROM content_visuals GROUP BY 1,2`: editorial/trace ~1,644, lesson/authored 112,
   table koi nahi; `SELECT count(*) FROM content_media_uses` = 0.
5. Jaanch: `STAGING_EXPECT_VISUALS=1 node scripts/staging-sweep.mjs --base <staging>` (visuals 112/112); T2
   `STAGING_EXPECT_VISUALS=1` (har dry run ki jagah scroll karke `figure.dry`, idle/failed/fallback fault); raat IST me
   T3 `STAGING_T3=1 STAGING_EXPECT_VISUALS=1` (judge ka endless loop ab TLE, 502 nahi; `lesson-run`: S1 lesson ka C++ aur
   Java Run, input pehle se bhara).

**Migration 0079 (142q H2, 3 Dec 2026):** chaar learner tables (`practice_problems`, `prep_lessons`, `prep_tracks`,
`prep_modules`) par ek saath ACCESS EXCLUSIVE lock, `lock_timeout = 5s`; table rewrite nahi, sirf chhote CHECK scans. Deploy ka
Migrate kadam "canceling statement due to lock timeout" se ruke to poori file rollback hoti: thodi der baad deploy dobara.
Rollback: `content_items.languages` trigger se hamesha sahi; par H3 ke baad API ko H2 se peeche le jaane par naye publish ke
overlays purane reh jaate, re-project tak.

**Migration 0107 (Learn speed, 23 Dec 2026):** `practice_problems` aur `prep_lessons` me STORED generated columns (kind,
languages, titles, title ke words), isliye dono tables ek baar **rewrite** hote hain: itni der (staging ke aakaar par local
0.9 s, wahan shayad 5-10 s) learners ke problem aur lesson reads rukte hain. `lock_timeout = 5s`, ek statement 60 s se
zyada nahi: ruke to poori file rollback, thodi der baad deploy dobara. Naap: `scripts/learn-speed-bench.mjs` (sirf local
Postgres). Rollback: purani API in columns ke saath bhi chalti hai (0100 ke do title index gaye, unhe koi query nahi leti thi).

**Haath se SQL (0107 ke baad):** API published problems, lessons aur tracks apne paas rakhta hai aur `updated_at` dekh kar dobara
padhta hai. Problems, lessons ya tracks ko SQL se badlein to usi waqt `updated_at = now()` bhi set karein; modules ya items badlein to
unke track ki row par. Warna badlav dikhne me 10 minute tak lag sakte hain.

**Purane rows ek baar (operator, VM par), deploy ke baad:**

1. Dry run, kuch nahi badalta, storage nahi chahiye; rows 4-4 karke, har page ke tests Postgres hi naapta hai aur sirf
   ginti aur MB VM tak aate hain (built ya question nahi). WHERE me koi jsonb operator nahi, sirf `pg_column_size`
   (`packages/store/src/inline-tests.ts`); har statement apni 60 s ki seema me (staging role ki apni ~2 min). Samay
   local ginti hai, staging ki nahi: staging jitni local table par (950 items, 1.7 GB built; 650 practice problems,
   660 MB) poora dry run ~14 s, sabse dheema page ~0.15 s. Staging ka disk aur CPU kai guna dheema hai, wahan minute
   ya zyada lag sakte hain, par har statement ek page (4 rows) hi padhta hai:
   `docker compose … exec api npm run tests-move -w @parikshaa/api`
2. Asli: `docker compose … exec api npm run tests-move -w @parikshaa/api -- --move` (ek org: `-- --move --org parikshaa`).
   Har item (draft ya published) aur har practice problem jiske tests row me 64 KiB se bade hain: set storage me, row me
   reference. 142o se teesri qism bhi: lesson ke source item (`content_items.item.hands_on[].tests`) me 64 KiB se bade
   hands-on tests, item me `storedTests` (wahi naam jo task ki problem row rakhti hai). Content row version + hash se, practice row `updated_at` se guarded: beech me naya upload ya staff edit
   aaye to wo row chhod deta hai ("changed while it was being moved"), dobara chalaiye. Kat jaaye to dobara chalaiye:
   jahan ruka wahin se. Rolling deploy ke beech purani API ne koi problem bina tests ke publish kiya ho to use bhi theek
   karta hai ("given their reference back"). Agar us item ka naya version tab tak draft ban chuka ho, to purane version
   ka reference ja chuka hai: report me "N need their newer draft published", aur log me har problem ka naam aur
   version ("publish v2 to give it tests"). Wo draft publish kijiye.
3. Content import bhi har run ke shuru me yahi karta hai (storage ho to, aur sirf nayi API ke saath: upar "Pehle deploy,
   phir import"). Sirf re-import se purane drafts chhote nahi hote: wahi version aur hash `SKIP` hota hai.
4. Jagah disk ko wapas, owner role (`postgres`) se, shaant samay par. `VACUUM FULL` table ko lock karta hai (us beech
   import, publish aur practice ki padhai ruk jaati hai) aur table ke naye size jitni khaali disk chahiye. Pehle dekh
   lijiye ki koi content import (Actions → Content import (VM)) ya deploy nahi chal raha.
   **Har `VACUUM` alag command:** ek hi run me kai statements Postgres ek transaction me chalata hai, aur `VACUUM` wahan
   chalta hi nahi ("VACUUM cannot run inside a transaction block", local PG 16 par napa). psql se (session pooler, wahi
   URL jo `MIGRATE_DATABASE_URL` hai), har statement apna `-c`, ek hi session me:
   ```bash
   psql "$MIGRATE_DATABASE_URL" -v ON_ERROR_STOP=1 \
     -c "SET lock_timeout = '5s'" \
     -c "VACUUM (FULL, ANALYZE) content_items" \
     -c "VACUUM (FULL, ANALYZE) practice_problems" \
     -c "SELECT pg_size_pretty(pg_total_relation_size('content_items')) AS content, pg_size_pretty(pg_total_relation_size('practice_problems')) AS practice, pg_size_pretty(pg_database_size(current_database())) AS db"
   ```
   `lock_timeout` isliye: koi lambi query table pakde ho to `VACUUM FULL` ka lock intezaar karte hue uske baad ki har
   learner ki padhai rok deta; 5 s me "canceling statement due to lock timeout" aaye to thodi der baad wahi command
   dobara. Supabase SQL editor se karna ho to **ek run me ek hi statement** (sirf wo line select karke Run): pehle
   `VACUUM (FULL, ANALYZE) content_items`, phir `VACUUM (FULL, ANALYZE) practice_problems`, phir upar wala `SELECT`.
   Editor me `lock_timeout` nahi lagta (har run alag), isliye wahan sirf bilkul shaant samay par.
   Sirf `VACUUM` (bina FULL) files chhoti nahi karta: jagah andar dobara kaam aati hai, disk par wapas nahi.

**Napa (2 Dec 2026, local Postgres 16, 26 asli launch items S0-S5, runner ke produce gates se bane tests):** pehle har
item ke dono rows (draft + practice problem) milakar 5.5 MB average (64 KiB se bade 23 items: 6.2 MB; canteen-queue-rotation
akela 9.9 MB + 9.9 MB). Move aur `VACUUM FULL` ke baad 42 KB average: `built` 0.6-0.9 KB, baaki item ka apna JSON aur
editorial. Tables: `content_items` 73.1 MB se 0.9 MB, `practice_problems` 72.7 MB se 0.4 MB; storage me 44.2 MB (23
objects). Move 26 s me; judge ka pehla load (spiral-cell-value-query, 42 tests, 13 MB JSON) 131 ms, uske baad cache se.
Launch ke 3,617 problems par database me lagbhag 150 MB (pehle 31 GB ka andaza), storage me lagbhag 5 GB (Pro me 100 GB).

Abhi nahi (agla slice): bucket ki safai. Draft ka naya version aaye to purana object bucket me reh jaata hai (bucket ki
list bannam rows ke reference, 7 din ki chhoot ke baad). Console ka staff problem view stored tests nahi dikhata.

Abhi ki seema: Learn English base dikhata hai (Hinglish P19 me), dry run ki jagah alt text, pictures baad me.

Repo me bina VM ke (database aur runner ke saath): `DATABASE_URL=… RUNNER_URL=… RUNNER_TOKEN=… node
packages/api/dist/content-import-cli.js --org parikshaa --site demo --gates produce --publish content/launch/S0`
(ek saath 2 item: aage `IMPORT_CONCURRENCY=2`).
Pehle offline jaanch: `npm run build && node scripts/content-validate.mjs content/launch/S0 --no-run`.

## 2b. Code runner

Har run apne network, IPC, UTS aur PID namespace me chalta hai (`unshare`, `packages/runner/src/execute.ts`), phir
apne slot uid par bina kisi capability ke, `no_new_privs` ke saath (`setpriv`). gVisor ka apna kernel namespace sirf
CAP_SYS_ADMIN wale process ko deta hai, aur Docker default me ye capability nahi deta. Isliye runner ke container ko,
aur sirf use, ye milti hai: `docker-compose.yml` me `cap_add: [SYS_ADMIN]`, AWS par `parikshaa-start` me
`--cap-add SYS_ADMIN`, dono `runsc` ke saath. gVisor ke andar ye gVisor ke kernel ki capability hai, host ki nahi;
candidate ka code use kabhi nahi paata. **runc wale container ko kabhi nahi**: wahan ye host ki hoti.

Iska ek daam hai. Docker ka seccomp profile container ki capabilities se banta hai: CAP_SYS_ADMIN ke saath wo poore
container ko, candidate ke code ko bhi, `unshare`, `setns`, namespace wala `clone`, `clone3`, `mount` aur naya mount
API, `bpf`, `perf_event_open`, `syslog` deta hai, aur naya runsc ye profile sandbox ke andar lagata hai (`--oci-seccomp`,
default on). gVisor me koi bhi process apna user namespace bana sakta hai, aur usme mount aur network namespace bhi.
Isliye har run `setpriv` ke baad apna seccomp filter lagata hai (`NO_NAMESPACES`, `execute.ts`, python3 se) jo ye
calls phir se mana karta hai, jaise bina CAP_SYS_ADMIN wala Docker profile (`clone3` par ENOSYS, taaki threads
`clone` par laut aayein).

Runner ka `/tmp` tmpfs `exec` ke saath mount hota hai (`nosuid`, `nodev` rehte hain): compiled C/C++ program run ki
apni directory (`/tmp/parikshaa-runs/run-…`) se `./main` chalta hai, aur Docker har tmpfs ko, bina `exec` kahe,
noexec mount karta hai.

Runner shuru hote hi ek chhota program usi wrapper se, slot ki apni directory se (jaise `./main`), chalata hai
(`packages/runner/src/selftest.ts`). Wo wahan se chale hi nahi, ya slot uid par bina extra group ke, naye PID namespace
ka process 1, bina capability ke, `no_new_privs` ke saath na chale, ya user namespace bana le, to runner shuru hi nahi
hota, aur log me likhta hai kis kadam par ruka (`unshare`, `prlimit`, `setpriv`, `seccomp`, `workdir`), kyun, aur
probe ko haath se chalane ki command. `/proc` capability ki line na dikhaye to bhi ruk jaata hai: bina dekhe "theek"
nahi. `setup-server.sh` (aur isliye *Deploy API (VM)*) API ke baad runner ka intezaar karta hai, API ke container se,
jaise API use bulati hai; runner na aaye to deploy laal.

**Deploy purane runner ko tabhi hataata hai jab naya chal kar dikha de:** `setup-server.sh` naya image banakar use ek alag container me,
bilkul service wali settings ke saath, `--self-test` se chalata hai. Wahan fail ho to deploy laal, aur API aur purana runner jaise the
waise chalte rehte hain. Haath se: `sudo ./scripts/setup-server.sh --try-runner`.

Ruke to *Deploy API (VM)* ke log me, isi kram me: `Trying the new code runner before it replaces the one that runs`; phir
`The sandbox self-test failed at <kadam>: …` aur `Likely cause: …` (kadam: `unshare`, `room`, `prlimit`, `setpriv`, `seccomp`, `workdir`,
`probe`, `timeout`); aakhir me `The new code runner cannot run a program (above), so nothing was replaced: the API and the runner from
before still serve.` Site chalti rehti hai, `/api/health` me purana commit dikhta hai. Migrations lag chuki hoti hain (sirf jodti hain, purani API
unke saath chalti hai). Kya karein: wajah wali line theek karke dobara deploy, ya wo commit revert. Jab tak deploy laal hai, content import na
chalaiye: wo naye code ki image se chalta hai.

**gVisor ka version:** runner ko 31 August 2026 (`20260831`) ya uske baad ka `runsc` chahiye; usse purane `/proc` me `NoNewPrivs` nahi
dikhate, aur self-test mana kar deta hai. `setup-server.sh` `runsc` sirf pehli baar install karta hai, khud upgrade nahi karta. VM par
upgrade: `sudo apt-get install --only-upgrade runsc`, phir deploy.

**Har code run (aur har content item jiska code chalta hai) RE, stderr `unshare: unshare failed: Operation not permitted`** (staging, 1 Dec
2026: S0-S5 ke 888 me se 888 dsa-problems): runner ke container me CAP_SYS_ADMIN nahi. Upar wali line
(`docker-compose.yml` ya `parikshaa-start` me) hai ya nahi dekhiye, phir deploy dobara. Naya runner is haal me shuru hi nahi hota; log me
`The sandbox self-test failed at unshare … CAP_SYS_ADMIN`.

**Python chale par har C/C++ run RE, stderr `[Errno 13] Permission denied`**: runner ka `/tmp` noexec hai. `docker-compose.yml`
me `- /tmp:size=512m,mode=1777,exec`, `parikshaa-start` me `--tmpfs /tmp:exec,size=512m,mode=1777` dekhiye. Naya runner is
haal me bhi shuru nahi hota; log me `The sandbox self-test failed at workdir … noexec`.

Deploy ke baad jaanch, VM par:

```bash
cd ~/parikshaa
C="docker compose --env-file /etc/parikshaa.env -f docker-compose.yml -f deploy/vm/external-db.yml"
```

1. `sudo ./scripts/setup-server.sh --check-runner`: "The code runner answers" (deploy bhi yahi jaanchta hai).
2. `sudo $C logs runner | head`: `sandbox self-test passed: a program ran from uid 61000's own directory under
   /tmp/parikshaa-runs, in fresh namespaces, with no capabilities, no_new_privs, no way to make a user namespace, and nowhere to write but its own places`.
3. Ek asli run, API ke container se:
   ```bash
   sudo $C exec -T api node -e 'fetch(process.env.RUNNER_URL + "/run", { method: "POST", headers: { authorization: "Bearer " + process.env.RUNNER_TOKEN, "content-type": "application/json" }, body: JSON.stringify({ language: "python", source: "print(input())", tests: [{ id: "t", input: "hi\n", expected: "hi" }] }) }).then((r) => r.json()).then((j) => console.log(JSON.stringify(j)))'
   ```
   `"status":"passed"` aana chahiye, stderr me `unshare:` nahi. Phir `language: "cpp"` aur source
   `"#include <iostream>\nint main(){std::string s;std::cin>>s;std::cout<<s;}"` se bhi `"status":"passed"`: compiled
   program `/tmp` se chalta hai, to ye `exec` wali line ki jaanch hai.
4. Capability: `sudo $C exec -T runner grep -E '^Cap(Eff|Bnd)' /proc/1/status`: bit 21 (`0x200000`) on. `runsc
   --version` bhi note kar lijiye: gVisor ka naya release ye vyavhaar badal sakta hai.
5. *Content import (VM)* dobara: log me `grep -c '^unshare: '` 0, aur `grep -c 'Permission denied'` 0.

**Runner shuru na ho to haath se jaanch.** Compose me runner ki restart policy nahi, to fail hone ke baad wo ruka rehta
hai aur `$C exec runner` kaam nahi karta. Uski jagah:

1. `sudo $C run --rm --no-deps runner`: runner ko saamne chalata hai, wahi runtime, capability aur `/tmp` ke saath; wahi
   self-test aur poora sandesh. Pass ho to `runner listening` aata hai; Ctrl-C se band.
2. Gehrai me: `sudo $C run --rm --no-deps --entrypoint sh runner` (runner ke container me root shell), phir self-test ke
   sandesh ka aakhri hissa, `mkdir -p /tmp/parikshaa-runs/by-hand && …` wali line se ant tak, paste kijiye. Pehli line
   probe ki directory banati hai; baaki probe ko theek usi wrapper se chalata hai jisse har run chalta hai (har argument
   shell ke liye quote kiya hua; filter ka Python kai line me hai, isliye ant tak). Uska stderr bataata hai kaunsi parat
   (`unshare:`, `prlimit:`, `setpriv:`, `seccomp:`) ruki.

## 3. Jaanch (owner, staging par)

**Pehle Claude ki jaanch:** `main` ke har deploy ke baad (dono deploy hare hon tab) Actions → *Staging acceptance* khud
chalta: T0 infra, T1 poora course API se, T2 66 pages browser me, T4 jo band rehna chahiye. T3 (naya learner + ~76 judge
submissions) sirf haath se, raat IST me. Report artifact `staging-acceptance` (14 din) aur run ki summary; har run ki ek row
[learn/launch/STAGING-ACCEPTANCE.md](learn/launch/STAGING-ACCEPTANCE.md) "Record" me. Neeche ke 1, 2 aur 4 ab T0 karta hai.

1. `https://staging.<domain>/console/` khule; `https://staging.<domain>/api/health` → `{"ok":true,"sha":"<commit>"}`
   (`sha` = jo commit VM par chal raha: deploy `GIT_SHA` deta, `setup-server.sh` use `/etc/parikshaa.env` me likhta;
   pages ka commit `index.html` ke `<meta name="parikshaa-build">` me). Har response par `X-Robots-Tag: noindex`
   (staging search engines se bahar; production par nahi).
2. `https://api.staging.<domain>/api/health` seedha kholiye → **403** aana chahiye.
3. Ek proctored exam do: photos Supabase → Storage → `proctor-media` me `org/attempt/photo` naam se dikhen, file kholne par kuch padha na jaaye (sealed).
4. Galat password 10 baar → sirf aapka email/IP ruke, baaki log nahi. Nakli `X-Forwarded-For` bhej kar bhi 11va try 429
   (T0 ka probe). Probe fail ho to hop count: Vercel ke baad Caddy, isliye asli client do hop peeche. `setup-server.sh`
   ise khud nahi lagata: pehle VM par ek request ka `X-Forwarded-For` dekho, phir ek baar
   `sudo TRUST_PROXY_HOPS=2 ./scripts/setup-server.sh` (uske baad har deploy wahi rakhta). Poora tareeka:
   [STAGING-ACCEPTANCE.md](learn/launch/STAGING-ACCEPTANCE.md) §3.

## 4. Abhi kya baaki hai (G0)

- Alert ab server khud bhejta hai (30 Dec 2026, [OPERATIONS.md](OPERATIONS.md) "Alerts"). Server aur browser ki galtiyan Sentry me: secret `SENTRY_DSN` (wahi file, "Sentry"). Baaki: bahar ka uptime monitor (owner ka account).
- Question images aur community logos abhi bhi Postgres me (chhote hain, 100 KB tak); sirf proctoring photos Storage me gaye.
- Load balancer ke saath 2+ API VM: production me jab zaroorat ho (stateless hai, judge queue per-process).
