# Production banana (www.parikshaa.org)

Staging jaisa hi, par sab kuch alag: apni machine, apna Supabase project, apna Vercel project, apni keys. Staging ka data
production me nahi jaata. Peeche ka poora hisaab: [STAGING.md](STAGING.md).

**Koi bhi password ya key chat me nahi.** Har cheez seedha wahin jaati hai jahan likhi hai.

| Naam | Kya |
|---|---|
| `www.parikshaa.org` | pages, Vercel par |
| `parikshaa.org` | `www` par bhej deta hai (Vercel) |
| `api.parikshaa.org` | API aur code judge, nayi VM par |
| `parikshaa/learn` | organisation / practice site: learner ka pata `www.parikshaa.org/practice/learn` |

## 1. Owner: accounts (1 aur 2 saath me ho sakte hain)

### 1.1 Machine

1. Hostinger par ek **nayi** VPS: India (Mumbai), **Ubuntu 24.04**, 4 CPU aur 16 GB (KVM 4). Staging ki VM (KVM 2) alag rehti hai; script us par chalne se mana kar deti hai.
   Kyun 4 CPU: staging ke 2 CPU par ek saath 20 submit 36.5 s me nikle, 40 me se 9 laut gaye ([BATTLES.md](learn/BATTLES.md)).
2. DNS (Hostinger → Domains → `parikshaa.org` → DNS): **A** record, naam `api`, value nayi VM ka IP.

### 1.2 Supabase

1. "Parikshaa AI" me naya project `parikshaa-production`, region **Mumbai (ap-south-1)**. Database password password manager me.
   Pro plan me naya project alag se paisa leta hai (compute): banate waqt Supabase khud rakam dikhata hai.
2. **Connect → Session pooler** ka address, aur **Project Settings → API Keys** se ek naya secret key (`sb_secret_…`): dono agle kadam me chahiye.
3. Backup: Pro me roz ka backup hota hai. Point-in-time recovery (har minute tak wapas) alag paisa hai; public launch se pehle tay karein.

### 1.3 Machine par ek command

Hostinger → VPS → **Browser terminal** (root), phir:

```bash
curl -fsSL https://raw.githubusercontent.com/deepakvish001/Parikshaa-AI-Upgrade/main/scripts/production-first.sh -o first.sh
```

```bash
sudo bash first.sh
```

Ye poochhta hai: dono naam (Enter dabate jaayein), Supabase ka address, database password, secret key, aapka email aur naam, console ka
password (12+ akshar), aur email server (`smtps://USER:PASSWORD@host:465`; USER ke `@` ko `%40` likhein). Baaki khud: Docker, gVisor, HTTPS, database ke tables, GitHub ke
liye alag user aur SSH key, aur "Parikshaa" organisation jiske owner aap. Aakhir me ek list dikhti hai: kaunsi value kahan paste karni hai.

- Galat Supabase project (staging ka) ya staging ki machine ho to kuch badle bina ruk jaata hai.
- Beech me ruke to dobara chalayein: purani keys wahi rehti hain.
- `/etc/parikshaa.env` ki copy password manager me **zaroor** rakhein. `PARIKSHAA_DATA_KEY` kho gaya to sealed jawab kabhi nahi khulenge.

### 1.4 Vercel

1. Jis team me staging hai usi me naya project `parikshaa-production`. Git se **mat** jodein. (Kamaai wali site ke liye Vercel ka Pro plan chahiye, Hobby nahi.)
2. Settings → Environment Variables: `PARIKSHAA_EDGE_SECRET`, script ki list se.
3. Settings → Domains: `www.parikshaa.org`, aur `parikshaa.org` jo `www` par redirect kare. Vercel jo DNS record dikhaye, wo Hostinger ke DNS me.
   **Ho gaya (1 Jan 2027, 12:11 UTC).** Hostinger par: `www` CNAME `330b10710f31f7ca.vercel-dns-016.com.`, aur `@` par A `216.150.1.1` aur `216.150.16.1`, TTL 300.
   Pehle dono Lovable ki site par the (A `185.158.133.1`); wapas jaana ho to yahi value. `api`, `staging` aur mail ke records na chhedein.
   Badalne ke pehle 2-3 minute me kuch logon ko certificate ki chetavni dikh sakti hai, phir apne aap theek.
4. Firewall: `/api/*` par bot challenge nahi. Battle har 2 second me poochti hai, wahan challenge aaya to khel ruk jaata hai.
5. Account → Tokens: ek naya token.

### 1.5 GitHub

Repo → Settings → Environments → **New environment** → `production`. **Required reviewers** me khud ko jodein (har production deploy aapse poochhega), aur
**Deployment branches** me sirf `main`. Phir script ki list se:

| Kya | Naam |
|---|---|
| Secrets | `MIGRATE_DATABASE_URL`, `VM_SSH_KEY`, `VERCEL_TOKEN` |
| Variables | `VM_HOST`, `VM_USER`, `VM_KNOWN_HOSTS`, `APP_URL`, `API_ORIGIN`, `VITE_LEARN_V2` (`on`), `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID` |

Baad me, jab ho: `SENTRY_DSN`, `OPS_ALERT_EMAIL`, `TESTS_COPY_S3_*` ([STAGING.md](STAGING.md) §1.5, [OPERATIONS.md](OPERATIONS.md)). Sab lag jaaye to VM par
`rm -r /root/parikshaa-production`.

## 2. Uske baad (Claude, aapki GitHub manzoori ke saath)

1. Actions → *Deploy API (VM)* → `production`, phir *Deploy pages (Vercel)* → `production`. Jaanch: `/api/health` ka commit `main` ka ho, seedha VM par 403.
2. Owner: `www.parikshaa.org/console/` me sign in, Account → **Two-step sign-in** on. Practice → naya site, pata `learn` → Save site.
3. Actions → *Content import (VM)* → `target: production`, `org: parikshaa`, `site: learn`, `confirm: parikshaa/learn`. Stages thode-thode karke. Sirf wahi commit
   jo *Staging acceptance* paas kar chuka ho.
   Web ke sawaal (`W0`–`W12`, FDE ke `F5`, `F10`, `F11`, `F13`) aur `PROJECTS` web judge maangte hain: unse pehle Actions → *Production admin* → `web-judge-status`,
   `web-judge-on`, phir `web-judge-servers-on` (har ek pehle dry run ke saath).
4. Actions → *Production admin* → `learn-open`: Learn ki screens staging jaisi khulti hain. Jisme content nahi, wo band rehti hai aur naam batati hai; content aane par
   dobara chalao. Phir `potd-fill` aur `landing-on`. `learn-close` sab pehle jaisa kar deta hai. Terms aur Privacy vakeel ke shabdon ke baad console se.
   GitHub variable `ROOT_SITE` = `learn` (landing page chahiye tab), phir dono deploy ek baar aur.
5. **Battles** `learn-open` khol deta hai. Battle ko DSA ke wo sawaal chahiye jinme C++, Java aur Python teeno hon, isliye import (3) pehle.
6. Do test account se: computer se battle, dost se battle, judge ka jawab, email ka code. Phir test account hatana.

## 3. Sabko batane se pehle

Upar ka sab ho jaane par bhi site "chal rahi" hogi, public launch ke liye ye chahiye ([PLAN.md](learn/launch/PLAN.md) §8):

- **Terms, Privacy, Refund** aur shikayat officer (vakeel, R7).
- **Repo private:** abhi public hai, to sawaalon ke hal aur chhupe tests koi bhi padh sakta hai, Battles ke bhi. Private karne se PEHLE 1.3 ho jaana chahiye (script bina login ke code laati hai).
- **Bahar se uptime ki nigrani** aur alert ka email (R5).
- Chhupe tests ki doosri copy, aur backup wapas laane ka ek drill (R4).

## 4. Kuch bigde to

Deploy kharab nikle: Actions me production ke pichhle hare *Deploy API (VM)* aur *Deploy pages (Vercel)* run par **Re-run all jobs**: wahi
purana commit wapas lagta hai. Database ke migrations sirf jodte hain, isliye purana code naye tables par chalta hai.
Battles band karna: console → Learn settings, turant.
- **Google se sign in** (chahiye to): Google Cloud Console → APIs & Services → Credentials → OAuth client ID → Web application. Authorised redirect URI:
  `https://www.parikshaa.org/api/practice/learn/auth/google/callback`. Consent screen ko **Publish** karein, warna sirf test users aa paate hain. Phir `www.parikshaa.org/console/` →
  Practice → "Offer Continue with Google", client ID aur secret wahi. Chat ya repo me nahi.
