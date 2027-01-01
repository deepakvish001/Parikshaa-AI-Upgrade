# Operations

Running Parikshaa for real: sizing, logs, limits, backups, and the tests that
say it holds up (ROADMAP §10, §13). Going live on AWS in Mumbai, from one
machine to the managed setup, is in [DEPLOY-AWS.md](DEPLOY-AWS.md).

## Sizing

Measured on one 4-core machine running the load generator, the API and
Postgres 16 together, with a scripted model that takes 2 s per call
(`npm run load -w @parikshaa/e2e`). One machine playing every part makes
these a floor, not a ceiling.

Two runs, each ending with every chain verified intact:

**A realistic drive** — 1,000 candidates opening their links over ten
seconds, a draft saved every ~8 s each, a heartbeat every 30 s, follow-ups,
submissions spread over the last stretch (`1000 3 2000 8 10`):

| Route | Requests | Errors | p50 | p95 | p99 |
|---|---:|---:|---:|---:|---:|
| Save a draft | 17,534 | 0 | 3 ms | 5 ms | 9 ms |
| Heartbeat | 3,920 | 0 | 2 ms | 4 ms | 7 ms |
| Load the attempt | 1,947 | 0 | 2 ms | 5 ms | 8 ms |
| Commit an answer | 1,947 | 0 | 4 ms | 7 ms | 10 ms |
| Open the link | 1,000 | 0 | 7 ms | 14 ms | 22 ms |
| Submit | 1,000 | 0 | 5 ms | 8 ms | 11 ms |
| Follow-up (model: 2 s) | 947 | 0 | 2,004 ms | 2,006 ms | 2,009 ms |

28,850 requests in 189 s, no errors.

**A stress case** — all 1,000 opening their links within *two* seconds, and
saving a draft every ~2 s each (`1000 2 2000 2 2`): 54,409 requests in
122 s, 446 a second on average, **no errors**. Writes stayed fast (drafts p99
18 ms); opening the link slowed to p95 1.0 s, and the first page load to p95
0.55 s, while everyone arrived at once. The cost there is CPU shared by the
generator, the API and Postgres on four cores; a pool larger than 20 made it
slower, not faster.

Grading the 1,000, twenty at a time against a model taking 2 s, took 102 s:
grading throughput is set by the model and the concurrency you give it.

What that means for a sitting:

- **One API instance comfortably serves a 1,000-candidate drive.** Run two,
  behind a load balancer, for the sake of a machine failing — not for
  capacity.
- **Follow-ups and grading are bound by the model, not by this service.** A
  follow-up takes as long as the model does; grading a cohort takes
  (candidates × model latency ÷ concurrency). The real limit is the model
  provider's rate limit for your account — check it before a large drive.
- **Read replicas are not needed at this scale.** Every request is a short
  indexed read or a single-row append; the database was never the
  bottleneck in these runs.

### The database pool

`DATABASE_POOL_MAX` (default 20) is per API instance. Keep
`instances × DATABASE_POOL_MAX` under Postgres's `max_connections`, leaving
room for migrations, backups and a person with psql. For managed Postgres
with a low connection ceiling, put PgBouncer in transaction mode in front:
every query runs inside a transaction that sets its own settings
(`set_config(..., true)`), which transaction pooling supports.

## Measuring what an attempt costs

Once, before pricing, and again after any change to the prompts or the model:
create an organisation that is doing nothing else, give it an API key with
`exam:write`, `attempt:start`, `attempt:grade`, `attempt:assess` and
`usage:read`, and run

    PARIKSHAA_URL=https://<host>/api PARIKSHAA_TOKEN=<key> USD_INR=84 \
      npm run cost-run -- --attempts 50 --seed 1 --out cost-run

It sits the attempts one at a time (each one's cost is the difference in
`/usage` either side of it, which is why the organisation must be otherwise
idle) and writes `cost-run.md` and `cost-run.json`. `--dry-run` prints the
paper and the candidates the seed draws, without calling anything. Fifty attempts are about
four hundred model calls; set the organisation's spend cap first if you want
a hard stop.

## Logs

`LOG_LEVEL` (default `info`; `silent` turns them off). One JSON line per
request on stdout:

```json
{"level":30,"reqId":"…","method":"POST","route":"/attempts/me/answers","status":202,"ms":6,"org":"acme","msg":"request"}
```

The route is the *pattern*, never the URL. Bodies, query strings, headers and
error messages are never logged, because each can carry an answer, a token, a
password or someone's email address. A server fault is logged by its error
type, code and stack only. `observability.test.ts` runs a whole sitting and
fails if any answer, follow-up, reply, credential or contact detail appears in
the log.

Every response carries `x-request-id`, the `reqId` in its log line, so a
support request can be matched to its log without anyone quoting what a
candidate wrote.

A database connection that drops is logged as `database connection lost`
and replaced on the next query; it never stops the process.

## Alerts

The server looks at itself every minute (`packages/api/src/ops-watch.ts`) and
mails when something has been wrong for three minutes running, again every six
hours while it stays wrong, and once more when it works again. The mail goes to
`OPS_ALERT_EMAIL`, or to the address that hears of new sign-ups (`ADMIN_EMAIL`
in the setup); its subject starts with the site's host, so staging is told from
production. `OPS_ALERTS=off` mails nobody; the log (`ops: down`, `ops: mended`)
and `/api/health/ready` still say. It needs `SMTP_URL`.

| In the mail | What was seen | What to do first |
|---|---|---|
| The database | `SELECT 1` failed, or took over 10 s | Supabase's status page, then the project: paused, read-only, out of connections? |
| Requests | 5 or more failed (500, 502, 504) in 5 minutes | The API's log, `unhandled error`: type, code and where. Just deployed? Go back a commit |
| The code judge, The web judge | Its `/health` is not 200: no slot it can use | `docker compose ps`, its log, then `docker compose restart` of that service |
| The judge's queue | 5 or more programs turned away as "judge busy" in 5 minutes | A contest or a content import beside learners? Every day at one hour: more CPUs |
| Email and messages | One is over 15 minutes late, or 10 were given up on in an hour | `outbox.last_error`. A wrong SMTP password fails them all, and then no alert can be mailed either |
| The hidden tests' storage | The bucket did not answer | Supabase → Storage: the bucket, and the secret key |
| The hidden tests' second copy | The day's copy failed, or a set in the bucket is damaged | The copy's keys and its room; then run it by hand (below) |
| The disk | Under a tenth is free | `docker system prune`, then what grew |

**From outside.** A server that is down altogether mails nobody, so staging,
on a machine of its own, asks the live site every minute as a visitor reaches
it (`OPS_WATCH_SITE`, set by `deploy-api.yml`) and mails the same way:
`[staging.parikshaa.org] Down: www.parikshaa.org`. It costs nothing and needs no
account. It says nothing while staging itself is down: for that too, point an
uptime monitor (UptimeRobot, Better Stack) at `https://<site>/api/health/ready`
every five minutes: it answers 200 with `{"ok":true}`, or 503 with what is down
(`{"ok":false,"down":["database"]}`), also when mail is what is broken.
`/api/health` stays as it was, for the deploy: up, and which commit.

Behind several API machines each looks for itself and mails for itself.

## Sentry

With `SENTRY_DSN` set, Sentry's own SDK runs in the server and in the pages, set up to send far less than it would by
itself. Unset, neither is loaded and everything is in the log alone.

**What goes**

| From | What |
|---|---|
| Server, faults | Every log line at "error": a failed request, a background job that failed, a part that is down, the process ending. Kind, code, place in our code, the route's pattern, the commit, the request's id (`packages/api/src/sentry.ts`) |
| Server, warnings | Log lines at "warn", in Sentry's Logs: their own words, the error's kind and code |
| Server, times | One request in ten (`SENTRY_TRACES`, 0 to 1): how long it took, and each database statement, call to another server and model call in it |
| Pages, faults | Kind, place in our files, the screen's name, the browser (`packages/brand/src/watch-tidy.ts`) |
| Pages, times | The same one in ten: how long a screen took to appear, and its requests, each tied to the server's own part of it |
| Learn's pages, recording | Only when a fault comes, and only with `SENTRY_REPLAY=on`: up to a minute before it and a few seconds after. Every letter is an asterisk, pictures are blocks, addresses are gone |

**What never goes:** a name, email, network address, cookie, header, what anyone typed or sent, an answer, an address
with what is in it, a statement's values, a model's words, and an error's message (it can quote a row or an answer). The
one exception is a handful of sentences engines say of a mistake in code, such as "x is not a function". The SDK gathers most of
these unless told not to: `NOTHING` in `sentry.ts` turns every kind off by name, and a kind a later version adds fails the
typecheck until someone decides. `sentry.test.ts`, `sentry-tunnel.test.ts` and `watch.test.ts` hold it to this: read them before
upgrading the SDK.

**Where the pages' part runs:** a practice site's pages and the console, once the page is drawn. Never where someone sits an exam, a
contest, an interview or a company's test: those pages tell a fault by the small `POST /api/client-errors` instead, which the
server logs. Recording is also off on Learn's contests, interview, stage tests, battles, Pramaan, community, profiles and
account, on phones with little memory, and where data saver is on.

No page talks to Sentry. It sends to our own `POST /api/telemetry` (`sentry-tunnel.ts`), which adds the key and passes it on, so
the pages' security policy stays as it is, an ad blocker hides nothing, and Sentry sees the server's address alone.

**Set it up:** sentry.io → new project (platform: Node.js; EU region) → Client Keys (DSN) → the DSN as the secret `SENTRY_DSN` of the
GitHub environment (`staging`, later `production`). The next deploy takes it; the site's host is the event's environment.
`SENTRY_TRACES` and `SENTRY_REPLAY` are variables of the same environment. Recording is on for staging; for production it stays off
until that variable is `on`, which is for after the privacy page names Sentry and says what it records. In Sentry, Alerts → a rule for a new issue
mails whoever should know. A flood is held to 30 faults at once, then one every two seconds.

Times need the server started with `--import ./packages/api/dist/instrument.js`, as the image does (`Dockerfile`). Without it faults still go.

**A fault's line in our own source:** each deploy of the pages (`deploy-web.yml`) sends their source maps to Sentry under its commit, before
the pages are live. None is published: `scripts/source-maps.mjs` takes them out first, and the pages' files are the same, byte for byte, with
or without them. It needs the secret `SENTRY_AUTH_TOKEN` in the GitHub environment: an organisation token (Sentry → Settings → Organization
Tokens), which can do no more than this kind of work. Without it, or with Sentry away, the pages are deployed all the same and a place is
that of the built file (`/assets/LearnProblems-….js:1:2345`), whose name still says which screen. The project is `parikshaa-ai/parikshaa` unless
the variable `SENTRY_PROJECT` says otherwise. Previews of pull requests send none.

## Rate limits

Per API instance, token buckets:

| Who | Rate | Burst |
|---|---|---|
| An organisation (staff sessions and API keys together) | 100/s | 400 |
| One candidate's attempt | 10/s | 60 |
| Staff sign-ins from one address | 2/s | 120 |
| Learner sign-ins from one address | 5/s | 300 |

Over the limit is `429` with `Retry-After`. Sign-in, invitation links and
Greenhouse's key are throttled separately, by failed attempts. Behind N
instances an organisation gets up to N times the rate: the limits are for
fairness, not billing.

## Backups and point-in-time recovery

**Use managed Postgres in an Indian region** — Amazon RDS in Mumbai
(ap-south-1) or Hyderabad (ap-south-2), Cloud SQL in Mumbai (asia-south1) or
Delhi (asia-south2), Azure in Central India — with automated backups and
point-in-time recovery on, retained at least 14 days. A drive's results are
settled within a week; two weeks covers the discovery of a problem after that. On AWS,
`deploy/aws` sets this up: 14 days in production, the backups copied to
Hyderabad as well.

**Self-hosting**, archive WAL continuously to object storage with pgBackRest
or WAL-G, and take a base backup nightly. A nightly `pg_dump` alone is not
point-in-time recovery: it loses everything since the dump.

The ledger makes one thing about a restore checkable that usually is not:
whether the data came back *intact*, not merely whether it came back.

**Back up as a role that bypasses row-level security.** The ledger forces
row-level security even on the schema owner, so `pg_dump` as the owner fails
(`query would be affected by row-level security policy`) — a nightly logical
backup set up the obvious way would fail every night. Create a backup role
once, as a superuser:

```sql
CREATE ROLE parikshaa_backup LOGIN PASSWORD '…' BYPASSRLS;
GRANT pg_read_all_data TO parikshaa_backup;
```

Physical backups and managed snapshots are not affected.

### The restore drill

Monthly, before a launch, and after any change to how backups are taken.

**Staging:** Actions → **Restore drill (staging)** → Run workflow. It dumps
staging's own schema, restores it into an empty Postgres of the job's own,
counts every table's rows in the source as it stood when the dump was taken and
in the copy, verifies every ledger chain, runs the migrations over the copy, and
builds the audit log's big index again. The run's summary has the times. Staging
is only read, and the copy goes with the job's machine.

**Anywhere else, by hand:**

```bash
npm run build
SOURCE_URL=postgres://parikshaa_backup:…@db/parikshaa \
ADMIN_URL=postgres://postgres:…@db/postgres \
DUMP=/backups/latest.dump \
./scripts/restore-drill.sh
```

It restores the dump into a scratch database, verifies every ledger chain in
it (`verify-all`), drops the scratch database, and prints how long the restore
took — your recovery time at today's data size. Point `DUMP` at the file your
real backup job wrote: a drill of a backup nobody takes proves nothing. Without
`DUMP` it takes one itself, and then holds the copy's row counts to the source's
too, exact even while the source is in use. `SCHEMA=public` for a Supabase
project, whose other schemas are Supabase's.

**What neither proves:** that the provider's own backup restores. On Supabase
that is Database → Backups → restore into a new project (Pro plan; point in time
with the PITR add-on), then `verify-all` against it. Do it once for production
before the launch, and again each quarter. The hidden tests and the pictures are
in Storage, which no database backup holds (next section).

For point-in-time recovery, restore to a new instance at a chosen time with
your provider's tools, then run `verify-all` against it:

```bash
DATABASE_URL=postgres://parikshaa_owner:…@restored/parikshaa npm run verify-all -w @parikshaa/api
```

Last run on staging, 1 January 2027 ([run](https://github.com/deepakvish001/Parikshaa-AI-Upgrade/actions/runs/53107829319)):
a 224 MB dump taken in 161 s and restored in 31 s, every table's row count
matching, 19 ledger entries verified, no migration left to run.

An earlier run by hand, after the 1,000-candidate load run: a 1.7 MB dump restored in
under a second, 1,000 chains and 10,196 entries verified in 0.9 s, every
table's row count matching. The first attempt at it is also how the backup-
role requirement above was found.

## The hidden tests' copy

Test sets over 64 KiB are in Supabase Storage (`learn-tests`), and **no backup
of Postgres holds them**, nor does point-in-time recovery. Losing the bucket
leaves thousands of problems that cannot be judged. So the server keeps a second
copy (`packages/api/src/tests-copy.ts`), ten minutes after each start and then
once a day, in any storage that speaks S3's API; best one from another company.
Set all five, or none:

```text
TESTS_COPY_S3_ENDPOINT    https://<account>.r2.cloudflarestorage.com
TESTS_COPY_S3_REGION      auto (R2), or ap-south-1 (AWS)
TESTS_COPY_S3_BUCKET      a private bucket of its own
TESTS_COPY_S3_ACCESS_KEY  a key for that bucket alone: list, read and write (without delete, where the storage can give one)
TESTS_COPY_S3_SECRET
```

Every set is named by the SHA-256 of what is in it, and never changes: the copy
only ever adds, and checks each one against its name before and never copies a
damaged one. Nothing is deleted from it. The photos (`proctor-media`) are not
copied, on purpose: they are deleted on a promise to the people in them.

By hand, on the API's machine (`docker compose … exec api`):

```bash
node packages/api/dist/tests-copy-cli.js --dry-run
```

```bash
node packages/api/dist/tests-copy-cli.js --verify
```

```bash
node packages/api/dist/tests-copy-cli.js --restore
```

`--dry-run` counts what is missing; `--verify` fetches the whole copy and holds
every set to its name; `--restore` puts back what the bucket no longer has.
**The drill, monthly and before a launch:** `--verify`, then `--restore` into an
empty bucket (`LEARN_TESTS_BUCKET=learn-tests-drill`), and note how long it
took. Delete that bucket afterwards.

## Before migration 0076 (the audit log's activity index)

Migration `0076_content_roles.sql` builds `audit_log_target_idx (org_id,
target, at DESC)`, which Learn's content manager reads for an item's activity
(VF35). Built inside the deploy's migration, it blocks every write to
`audit_log` until it finishes: any audited step (a publish, a staff change, an
exam edit) waits. The migration builds the index before it touches
`staff_users`, `api_keys` and `staff_sessions`, so sessions and API keys are
never held up by it.

Measured here (PostgreSQL 16, one maintenance worker, `maintenance_work_mem`
64 MB, rows shaped like `audit_log`'s): 1 million rows (263 MB) in 2.2 s, 4
million (1 GB) in 9.3 s; built concurrently, 4 million in 10.5 s. About 2.3 s
a million rows, so the 5 s the plan allows is about 2 million rows.

Before deploying 0076 to an environment, count its rows:

```sql
SELECT count(*) FROM audit_log;
```

Up to about 2 million, deploy as usual. Above that, or when unsure, time the
build on a restored copy (the restore drill above makes one), and if it takes
over 5 s, build the index first, outside a transaction, as the database owner.
It does not block writes:

```sql
CREATE INDEX CONCURRENTLY IF NOT EXISTS audit_log_target_idx ON audit_log (org_id, target, at DESC);
-- Check it finished: a cancelled or timed-out build leaves the index invalid.
SELECT i.indisvalid FROM pg_index i JOIN pg_class c ON c.oid = i.indexrelid WHERE c.relname = 'audit_log_target_idx';
```

If that says `f`, drop it and build it again (`IF NOT EXISTS` matches the name
alone and would not rebuild it):

```sql
DROP INDEX CONCURRENTLY IF EXISTS audit_log_target_idx;
CREATE INDEX CONCURRENTLY audit_log_target_idx ON audit_log (org_id, target, at DESC);
```

Then deploy: the migration finds a valid index and moves on. Should it find
an invalid one, it stops with a message saying the above, and nothing of 0076
is applied.

## Taking content down

For a problem, a lesson, a project or a lab that is copied, wrong or unlawful.
It goes at once from every page, list, set, battle and practice contest, and a
new version imported later stays down with it (migration `0168`: the database
itself keeps it from learners). Hiding is another thing: for something not ready
yet, not for a complaint. A set or a contest can still hold a hidden problem.

**Who asks, and where it arrives**

| From | Arrives | Within |
|---|---|---|
| A learner who reports a mistake | Console → Learners → Reports | Look the same day; take it down only if it is harmful or plainly wrong, else fix it and import the new version |
| Someone who says it is theirs | The site's support address (Learn settings), or the grievance officer's | Take it down first, the same day, then look into it |
| A court or an authority | The grievance officer | At once, and tell the owner and the lawyer before answering |

The grievance officer's name and the law's own time limits are the lawyer's to
confirm (PLAN R7). Until then every such mail goes to the owner.

Keep the mail. In the takedown write only which complaint it answers ("report
42", "mail of 31 Dec"): that line is in the audit log, so never a person's name
or address.

**Take it down**

1. Console → Content → Takedowns. Paste the page's link, press **Look**. It says
   what is there and where learners meet it. It needs `content:publish` (the
   owner, or who publishes content), signed in with two steps.
2. Choose why, write which complaint, press **Take it down**.
3. Open the page's link in a private window: it must say there is nothing there.
   Where it was in a contest or a set, open that too.

What to know before pressing it:

- **A contest that is running** asks once more. Learners in it lose the problem
  and its marks. For a mere mistake, wait for the end; for a complaint, do not.
- **A proctored contest** (Contests, not Practice contests) keeps a copy of its
  own, which a takedown does not reach. The page names each: change it there.
- **Pictures** are not served again. The CDN keeps copies only where the server
  can purge them (`VERCEL_PURGE_TOKEN`), and is told to drop them; if it could not
  be told, the page says so, and they go by themselves within a day (sooner:
  Vercel → the project → CDN → Purge). A browser that showed one may keep it an hour.
- What learners wrote, solved and earned in it stays theirs.
- A page a learner has open already stays on their screen until they load it again.

Without the console (nobody can sign in, or staging): Actions → **Staging
admin**, `takedown-down`, with `kind`, `slug`, `reason` and `reference`, first
with the dry run ticked; for production, Actions → **Production admin**, the
same. On the API's machine:

```bash
docker compose … exec api node packages/api/dist/content-takedown-cli.js --site demo --down --kind problem --slug two-sum --reason copyright --reference "report 42" --dry-run
```

then the same with `--confirm` in place of `--dry-run`. `--list` says what is
down; `--even-running` is the contest's second yes.

**Afterwards**

- Copied: take its file out of `content/` in a pull request too, so that a new
  site never gets it. The repository's history still holds it; say so to the
  lawyer if the complaint asks for every copy.
- A search engine may show the page's title for some days: ask for its removal
  in Google Search Console.
- Answer whoever complained, with what was done and when. The page has the time.

**Put it back**: Console → Content → Takedowns → **Put back**, and write why it
may (ours after all; rewritten). It comes back as it was: shown if it was shown,
with the version imported last, so for a rewritten one import first, then put
back. A lesson brings its quiz and its problems back with it. `takedown-back`
and `--back` do the same.

**The drill**, before a launch and after a change to any of this: on staging
take one problem down, see its page, its search and a set it is in without it,
put it back, and see all three again. Note the date in the tracker. Last done on
1 January 2027: 404 within five seconds of the command, and back the same way.

## The data key and retention (DPDP)

`PARIKSHAA_DATA_KEY` — 32 random bytes, base64 (`openssl rand -base64 32`) —
wraps every attempt's own data key. Candidates' answers, replies and
references are sealed under those keys, so:

- **Keep it out of the database and its backups.** A backup is only
  erasure-proof if the key that opens it is held elsewhere: a secrets manager,
  not an environment file next to the dump.
- **Never lose it.** Without it no sealed ledger can be read again. The chains
  still verify (`verify-all` needs no key), but the answers in them are gone.
- It cannot be rotated in place yet: rotating means re-wrapping every
  `attempt_keys` row, which is a migration to write when it is needed.

Retention runs in every instance, hourly: closed attempts whose last entry is
older than the organisation's retention period are erased. Set
`RETENTION_WORKER=off` on API-only nodes, as with the delivery worker.

The same hourly job works out Learn's streaks and badges for learners who have
not opened the site since they came, and repairs what a failure or an older
release missed. If that loads the database, set `ENGAGE_WORKER=off` and
restart: pages still work a learner out when they open them, and addresses are
still deleted on time. After a rollback and going forward again, run
`node packages/api/dist/learn-streak-cli.js repair <org> <YYYY-MM-DD>`.
Nothing is erased for an organisation that has not set its privacy notice.

## Checking a deployment

`npm run smoke -- https://<your host>` walks a live server through a
college's first day in small, from outside: see step 3 of `PILOT.md`. Run it
after every deploy; it exits non-zero on any failure, so it can gate one.

## Billing

Plans are set by the operator, not the customer:

```bash
export DATABASE_URL=postgres://parikshaa_app:…@db/parikshaa   # the runtime role is enough
npm run billing -w @parikshaa/api -- plan acme prepaid 50        # ₹50 an attempt + GST
npm run billing -w @parikshaa/api -- grant acme 25 "pilot drive"
npm run billing -w @parikshaa/api -- show acme
```

Every organisation at once — owner and whether they confirmed their email,
exams, candidates, grading, credits, the next sitting, messages that failed —
with what needs doing first (see *The college's first days* in `PILOT.md`):

```bash
npm run -s pilot-report -w @parikshaa/api            # add -- --json for JSON
```

**Institutions signing themselves up** (for a pilot) is off unless turned on:

| Variable | |
|---|---|
| `SELF_SIGNUP` | `on` lets anyone make an institution's account from the console's sign-in page. Off otherwise: organisations are made with `admin-cli` only. |
| `SIGNUP_PRICE_RUPEES` | Required with `SELF_SIGNUP=on`: the price per attempt, before GST, once the trial credits are spent. |
| `SIGNUP_TRIAL_CREDITS` | Attempts a new organisation starts with. Default 25. |
| `SIGNUP_SPEND_CAP_USD` | What a new organisation may spend on the AI in a month, in US dollars, until an operator changes it. Default 10. |
| `SIGNUP_NOTIFY_EMAIL` | Optional. Where to email a notice of each new institution: its name, id, owner and trial credits. The pilot report goes here too, each morning after 8 am IST. |
| `PILOT_REPORT` | `off` stops the morning pilot report. It is sent once a day however many instances run. |

Sign-up needs `SMTP_URL` (the server will not start without it), because a
new owner confirms their email address from a link sent to it. Until they
do, they can write and try exams but cannot invite candidates, add staff or
issue API keys; the console says so at the top of every page, with "Send the
link again". Everyone added by the operator (`admin-cli`) or by an owner
counts as confirmed.

Every organisation made this way is prepaid, so a stranger's account can
start no more attempts than its trial credits until its owner buys more; the
console's Home warns at five left and again at none. One network may make
five accounts an hour. The audit log records `org.created` and
`auth.email_verified`.

An organisation with no plan is not metered. A prepaid one starts no attempt
without a credit; its owner buys more on the console's Billing page.

**Selling credits** needs Razorpay and the supplier the invoices name:

| Variable | |
|---|---|
| `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` | From the Razorpay dashboard (API keys). Test keys start `rzp_test_`. |
| `RAZORPAY_WEBHOOK_SECRET` | The secret set on the webhook below. |
| `PARIKSHAA_SUPPLIER_NAME`, `_GSTIN`, `_ADDRESS` | The registered legal name, GSTIN and address. The GSTIN is checked at boot. |
| `PARIKSHAA_SUPPLIER_SAC` | Default `998399`; confirm with your accountant. |
| `PARIKSHAA_BANK_ACCOUNT`, `PARIKSHAA_BANK_IFSC` | The current account colleges pay into by NEFT against a quotation; with `PARIKSHAA_BANK_ACCOUNT_NAME` (default: the supplier's name) and `PARIKSHAA_BANK_NAME`. Without them, quotations are not offered. |

**Paying by bank transfer.** An owner gets a quotation on the Billing page (with their purchase order number, if any) and pays by NEFT quoting its `neft_…` reference. When the transfer shows in the bank statement, record it with its UTR:

    npm run billing -w @parikshaa/api -- transfer <org> neft_… <UTR>

That adds the credits and issues the GST tax invoice in one transaction, exactly as a Razorpay payment does. Recording the same quotation twice changes nothing; a UTR already used is refused.

In the Razorpay dashboard, add a webhook to
`https://<your host>/api/billing/razorpay/webhook` for `order.paid`, with the
same secret. It credits a payment whose buyer closed the tab before Checkout
returned; without it, such a payment is credited only when they come back.
Payments must be captured automatically (the dashboard's default for Checkout).

**ATS connectors** (Lever, Zoho Recruit, Darwinbox) are set up by each
organisation's owner under Integrations. **Test connection** there makes one
call to the live account that changes nothing — Lever lists its stages and
checks the mapped ones exist, Zoho exchanges the refresh token in the chosen
data centre, Darwinbox's callback is asked whether it answers — and says what
it found or what was refused. For a pilot against Lever's sandbox, set
`LEVER_API_URL=https://api.sandbox.lever.co` (it applies to every
organisation on the server).

![Test connection: refused](screenshots/pilot-17-ats-connection-refused.png)
![Test connection: connected](screenshots/pilot-18-ats-connected.png)

Before taking a real payment, in this order:

1. Put the **test** keys (`rzp_test_…`) and the test-mode webhook in the
   settings file, and run `sudo ./scripts/setup-server.sh` again: it keeps
   `RAZORPAY_*` and `PARIKSHAA_SUPPLIER_*` across re-runs.
2. `SMOKE_BILLING=on SMOKE_EMAIL=… SMOKE_PASSWORD=… npm run smoke -- https://…`
   as the owner of a prepaid organisation with its legal name set: it asks
   Razorpay for an order of one credit, which proves the keys and the supplier
   without paying (the order lapses by itself).
3. On the console's Billing page, buy one pack with a Razorpay test card, and
   check the credits, the tax invoice and the credit history. Close the
   Checkout tab straight after paying once, to see the webhook credit it.
4. Swap in the live keys and the live webhook, re-run setup, and run step 2
   again: it now says "live keys".

![Buying credits](screenshots/pilot-15-buy-credits.png)
![Billing after a payment: credits, the tax invoice, the history](screenshots/pilot-16-billing-after-payment.png)

**Invoiced organisations** are billed monthly, in arrears, for the attempts
their ledgers show as started in that month (IST). The API issues last month's
invoices by itself early on the 1st (checked every six hours; set
`INVOICE_WORKER=off` on nodes that should not). To issue them by hand:

```bash
npm run billing -w @parikshaa/api -- invoice-all 2026-10
```

Either way each invoice is issued once; running again changes nothing.
Invoices are numbered in one series per financial year, credit notes in
another, and both appear on each owner's Billing page to print.

**Refunds, TDS and e-invoices** are the operator's:

```bash
# Refund 40 unspent credits of a payment, with a credit note (needs the Razorpay keys)
npm run billing -w @parikshaa/api -- refund acme pay_NbC7x… 40 Drive cancelled
# The buyer deducts 2% TDS under 194J: printed on invoices from now
npm run billing -w @parikshaa/api -- tds acme 2
npm run billing -w @parikshaa/api -- tds-certificate acme PKS/2627/000012 118.00 ABCD1234EF "2026-27 Q3"
# E-invoicing: the JSON to upload to the IRP, then what it returned
npm run billing -w @parikshaa/api -- e-invoice acme PKS/2627/000012 > inv.json
npm run billing -w @parikshaa/api -- irn acme PKS/2627/000012 <irn> <ack no> "<ack date>" signed-qr.txt
```

E-invoices need a six-digit PIN code in both the supplier's and the buyer's
address.

## Practice sites as an app, and notifications

A practice site (`/practice/<site>`) installs as an app: the browser reads its
manifest at `/api/practice/<site>/manifest.webmanifest` (named after the site,
opening on the learner's dashboard) and a production build registers
`/sw.js`, scoped to the site. The service worker keeps the page and its
scripts, and the learner's day (who they are, the dashboard, the plan), so the
plan opens without a network. What it keeps is filed under a hash of the
learner's session, so another learner on the same phone never sees it.
Nothing is sent from offline: answers and submissions still need the network.

The daily reminder can also arrive as a notification. That needs a VAPID key
pair, made once and kept (a new pair ends every existing subscription):

```sh
npx web-push generate-vapid-keys
export VAPID_PUBLIC_KEY=... VAPID_PRIVATE_KEY=... VAPID_SUBJECT=mailto:ops@example.in
```

Without them, the reminder is email only and the plan page offers no
notifications. The server sends only to the push services browsers use
(Google's FCM, Mozilla, Apple, Microsoft); a subscription naming any other
address is refused. One the push service says is gone is deleted, and an
erased account's subscriptions go with it.

To be on the Play Store too, the site is wrapped in a Trusted Web Activity:
`TWA_PACKAGE` and `TWA_SHA256` publish `/.well-known/assetlinks.json`, and
`docs/PLAY-STORE.md` has the steps and what the owner provides.

## The hardening suites

`packages/e2e` holds four runs against a real Postgres, each also in CI.
There the work is split in two jobs that run side by side, each with its
own Postgres: `e2e-browsers` (Playwright in three browsers) and `e2e-ops`
(visual, Lighthouse, chaos, load, the restore drill and the import as RDS
would). Both take the browsers from the Actions cache, keyed on the pinned
Playwright version, the runner image and the browsers: a run downloads
them only when no earlier run on its own branch or pull request, or on
main, left them under that key. The `e2e` job is green only when both
are, and red when either failed, was cancelled or ran out of time:

- **Browsers** — `npm run e2e -w @parikshaa/e2e`: a whole sitting with a
  follow-up and a receipt checked by the standalone verifier; answers typed
  offline; a follow-up whose connection drops mid-stream; resuming on
  another device; a recruiter's results, spreadsheet and report. Chrome,
  Firefox and WebKit in CI.
- **Chaos** — `npm run chaos -w @parikshaa/e2e -- 60 3`: the server
  SIGKILLed mid-write, then every database connection terminated under a
  running server. After each, every chain must verify and every candidate
  must be able to reopen their link and carry on.
- **Load** — `npm run load -w @parikshaa/e2e -- 1000 3 2000 8 10`
  (candidates, minutes, model ms, seconds between drafts, seconds over which
  everyone starts).
- **Learn's load** — `npm run learn-load -w @parikshaa/e2e -- --learners 60
  --minutes 0.4 --p95 5000`: signed-in learners going round Aaj, a course, a
  lesson, its quiz and search, with p50, p95 and errors for each. On its own
  it makes a site of its own on this machine. It takes a server that is up
  (`--target`, `--site`, the sessions in `LEARN_LOAD_TOKENS`), and refuses any host but this machine
  unless `--host` names it. Never production.

They need a throwaway Postgres 16 — `trust` authentication on localhost, as
CI uses, or passwords supplied through `PGPASSWORD` or `~/.pgpass` — with
three login roles and a database:

```sql
CREATE ROLE parikshaa_owner LOGIN;
CREATE ROLE parikshaa_app LOGIN;
GRANT pg_signal_backend TO parikshaa_owner;  -- the chaos run terminates connections on purpose
CREATE ROLE parikshaa_backup LOGIN BYPASSRLS;  -- for the restore drill
GRANT pg_read_all_data TO parikshaa_backup;
CREATE DATABASE parikshaa_e2e OWNER parikshaa_owner;
```

and `npm run build && npm run build:clients && npm run build -w @parikshaa/e2e`.
`E2E_OWNER_URL` and `E2E_APP_URL` override the connection strings. Each run
starts from an empty database.

### What they found

The first run against a real Postgres found three faults the in-process test
database could not, and the first restore drill a fourth (the backup role,
above):

1. The previous driver, postgres.js, serialized every `jsonb` parameter a
   second time, so every exam was stored as a JSON *string* and none could be
   loaded. Nothing had worked end to end on a real Postgres.
2. With that driver, terminating the database's connections under a running
   server threw from inside the driver's socket handling and killed the
   process (3.4.9, the latest release). A database failover would have taken
   every API instance down at once.
3. An invitation recorded its attempt id before the attempt existed, so a
   failure between the two locked that candidate out for good.

The driver is now node-postgres, and a redemption now finishes any start an
earlier one left unfinished. Each is covered by a test.
