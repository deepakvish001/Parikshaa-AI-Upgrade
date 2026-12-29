# Security evidence pack

What an institution's security or procurement review asks, answered from the
code, with the file that shows it. It is the evidence ROADMAP §11 promises;
it is **not** a certificate. A penetration test, an ISO 27001 or SOC 2 audit
and a signed DPA need an auditor, money and calendar time, and none has been
done yet (see the end).

To report a vulnerability, see [`.github/SECURITY.md`](../.github/SECURITY.md).

## 1. What the system holds

| Data | Whose | Where | Protection |
|---|---|---|---|
| Answers, follow-up questions and replies, a candidate's reference | Candidate | `exam_ledger` (hash-chained) and its queryable copy | AES-256-GCM under a per-attempt data key, wrapped by `PARIKSHAA_DATA_KEY` held outside the database; erasure destroys the key (`packages/store/src/sealing.ts`) |
| Name, email, phone on an invitation | Candidate | `invitations` | Cleared on erasure; row-level security limits reads to staff |
| Identity and webcam photos (only if an exam turns camera proctoring on) | Candidate | `proctor_media` | Sealed under the attempt's data key; never cached; destroyed with it |
| Drafts being typed | Candidate | `answer_drafts` | Deleted on erasure; never enter the ledger unless committed |
| Staff accounts | Staff | `staff_users` | Passwords argon2id (19 MiB, 2 passes); TOTP secrets sealed under a server-derived key |
| Sessions, API keys | Staff | `staff_sessions`, `api_keys` | Stored only as SHA-256 of the bearer value |
| Practice learners | Learners | `learners`, `practice_*` | Passwords argon2id; account deletion removes name and email |
| Payments, invoices | Organisation | `payments`, `invoices`, `credit_ledger` | No card data ever reaches Parikshaa: Razorpay Checkout collects it |
| Where an attempt was opened from (proctored or not) | Candidate | `attempt_origins` | Only a keyed hash of the network address and a hash of the browser description; deleted on erasure |
| The model's comparison of identity photos | Candidate | `identity_checks` | Row-level security; deleted on erasure |
| Student list (roll number, contact, CGPA, placement, offers) | Student | `students`, `drive_applications` | Email and phone sealed under a derived key, bound to the student; the rest under row-level security; removed when the college removes the student (not by the retention sweep: it is the college's register) |
| Job applicants (Hire): name, address, phone, profile, answers, resume, messages, notes | Applicant | `hire_applications` and the tables beside it | Sealed under a derived key, bound to the organisation and the application; searched only through keyed hashes; erased with the application, with the applicant's account, or by the retention sweep (the company's own days, else its privacy setting, else 180) |
| Candidate accounts for Jobs | Applicant | `candidate_accounts`, `candidate_sessions`, `candidate_codes` | No password: a mailed six-digit code, held as a hash, for ten minutes; the profile sealed whole; sessions stored as hashes; an account unused for three years is told, then erased |
| An interview's recording (only if the job turns it on and the applicant agrees) | Applicant | Object storage | Sealed; removed on the day the notice names |
| Interview code, notes and scorecard | Candidate | `interviews` | Candidate's email, code and the interviewer's notes sealed under a derived key; finished interviews removed by the retention sweep |
| Arrangements for a disability | Candidate | `accommodations` | The note (which may name a condition) sealed under a derived key; never shown to the candidate or written to the audit log; the extra time itself is in the attempt's ledger with who granted it |

Secrets that are **derived, not stored** — invitation codes, webhook signing
secrets, the Greenhouse key, password-reset links: each is an HMAC under a
key derived from `ATTEMPT_TOKEN_SECRET`. A copy of the database signs nothing
and authenticates as no one (`invite-codes.ts`, `integration-secrets.ts`,
`staff-secrets.ts`).

## 2. Isolation between institutions

Every tenant table carries `org_id`; every store call names the organisation
**and** runs in a transaction that sets it for row-level security, with a
restrictive policy on every table. The API connects as `parikshaa_app`, which
does not own the tables, so RLS binds it; with no organisation set it sees
nothing. A mutation test (dropping a query's filter) showed the isolation
tests fail without RLS and pass with it. See STACK.md §0a and
`packages/api/src/tenancy.test.ts`.

On Supabase, whose keys reach the database through its Data API, the roles
those keys act as (`anon` and `authenticated` for the publishable key,
`service_role` for the secret key) hold no privilege on any table, sequence or
function (migrations 0056 and 0058, tested in `migrate.test.ts`;
docs/SUPABASE.md). Parikshaa never uses that API, so a leaked key opens nothing.

## 3. Authentication and authorisation

- **Staff:** password (argon2id, 12+ characters), with a per-address,
  per-account throttle and constant-time answers for unknown addresses;
  optional two-step sign-in (TOTP, one-use codes, recovery codes), which an
  organisation can require of its owners; single sign-on through the
  organisation's own OpenID Connect provider with PKCE (`staff-auth.ts`,
  `staff-security.ts`, `oidc.ts`). Sessions last 12 hours and end on a
  password change, a reset, or the account being disabled.
- **Roles:** owner, author, invigilator, reviewer, viewer. An invigilator never
  receives an answer key or evidence. Permissions are checked at the route and
  again in the service.
- **API keys:** scoped to a role below owner, revocable, last use recorded.
  Setting an attempt aside and granting time are refused to keys: they are a
  person's decisions, recorded under that person's name.
- **Candidates of an exam:** no accounts. A signed, short-lived token scoped to one
  attempt; candidate routes address the attempt as `me`, so there is no id in
  the path to tamper with.
- **Applicants for a job (Hire):** one account for every company they apply to,
  opened by a code mailed to them, with limits per address and per network. The
  answer is the same whether or not an account exists. A session lasts 12
  hours, or 14 days from its last use when they ask for it. Deleting the
  account asks for a new code (`candidates.ts`). The same confirmed address on
  Parikshaa's own Learn site is the same person; nothing stores that link, and
  a company sees the Learn record only while the applicant shares it
  (`hire-learn.ts`).
- **Hiring managers** read, interview and mark the applicants of the jobs they
  manage, and no others; this is checked job by job in every service of Hire.
  `hire-access.test.ts` asks every route of Hire in the OpenAPI document as
  everyone who has no business with it, a new route included.
- **Parikshaa's operators:** staff named in the server's settings
  (`PARIKSHAA_OPERATORS`), with two-step sign-in on, from the networks the
  server allows (`OPERATOR_ALLOW_CIDRS`). They find an applicant only by the
  whole address and with a reason, and each look-up is in the audit log
  (`operator.ts`, `hire-operator.ts`).

## 4. The web front ends

- Every HTML page is sent with a Content-Security-Policy allowing scripts from
  its own origin only (the console additionally Razorpay Checkout), no framing
  (`frame-ancestors 'none'`, `X-Frame-Options: DENY`), `no-referrer` so codes
  in an address never leak to another site, `nosniff`, and HSTS when served
  over HTTPS (`server.ts`, tested in `static.test.ts`).
- No analytics, no third-party scripts, no fonts fetched at runtime on the
  candidate's page.
- Tokens are kept in `sessionStorage` (the console) — they end with the tab —
  and sent as `Authorization` headers, never cookies, so there is no CSRF
  surface. The probe stream is read with `fetch`, not `EventSource`, to keep
  the token out of URLs.
- The answer key cannot reach a candidate: `candidateView` has nowhere to put
  it in the type system, and the response schemas drop any key they do not
  name at runtime (STACK.md §5a, `openapi.test.ts`).

## 5. Outbound requests

Webhooks, Greenhouse, Lever, Zoho Recruit, Darwinbox and OpenID Connect providers are URLs a customer typed.
All go through one guard (`safe-http.ts`): HTTPS only, no credentials in the
URL, every resolved address public (checked in the socket's own DNS lookup,
so DNS rebinding fails), no redirects, 64 KiB replies at most.

## 6. Untrusted code

Candidates' code runs in a separate service (`packages/runner`) under gVisor,
on a network with no route out, as a per-run unprivileged uid in fresh
namespaces, with CPU, memory, process, file, output and wall-clock limits. The
runner refuses to start outside gVisor. Its test suite attacks it for real:
fork bombs, memory exhaustion, output floods, network access, reading the
runner's own files (STACK.md §0b).

## 7. The AI model

Model calls carry the question, rubric and the candidate's answer — never
their name, roll number or contact details (`packages/viva/src/redact.ts`).
One call staff start themselves is an exception by its nature: comparing
identity photos sends the candidate's face and photo ID (`proxy.ts`).
The model never grades on its own authority in a way a person cannot see:
verdicts are evidence beside the grade, and nothing sets an attempt aside
without a person's written reason. In hiring, the model orders and points out;
a person moves an applicant on or turns them down, and an applicant may ask
for people instead of AI throughout (`hire-people-only.test.ts`). A resume goes
to the model without name, address, phone and links. Every call's tokens and cost are recorded;
a per-organisation monthly cap stops spend.

## 8. Integrity of the record

Each attempt is a SHA-256 hash chain, append-only in the database (the
runtime role has no `UPDATE` or `DELETE` on it, and a trigger refuses both),
and the candidate can verify it offline without the institution
(`packages/verify`). `verify-all` checks every chain in a database; the
restore drill runs it against a restored backup.

## 9. Logging

One JSON line per request: route pattern, status, duration, organisation —
never a body, query string, header or error message. A test runs a whole
sitting and fails if an answer, a follow-up, a reply, a credential or a
contact detail reaches the log (`observability.test.ts`). Staff actions go to
an append-only audit log (`GET /audit`).

## 10. Data protection (DPDP Act 2023)

Consent before the clock starts, recorded in the ledger with the notice's
version and hash; a stated retention period with an hourly sweep; erasure by
destroying the attempt's key; a candidate's download of everything held about
them. See ROADMAP §11 and OPERATIONS.md. An applicant for a job agrees to each
company's notice when applying, downloads or deletes everything from their own
pages, and one test follows a person through a test, two interviews and an
offer, deletes them, and searches every table and file (`hire-erased.test.ts`).

**Where data lives.** The database and backups belong in an Indian region;
OPERATIONS.md names the managed services. Model calls go to Anthropic; whether
an Indian inference region is available must be confirmed with Anthropic
before a residency promise covers them. Pseudonymisation (§7) holds either
way.

**Sub-processors**, each optional except the model: Anthropic (follow-up
questions and rubric grading; reading job descriptions,
and comparing identity photos, when staff ask), your SMTP provider (email),
MSG91 (SMS), Razorpay (payments), LiveKit (an interview's video in Parikshaa's
own room and its recording, once set up), Jitsi Meet (an interview's video when
there is neither that nor a call link of the institution's own), and any ATS or webhook endpoint
the institution itself configures. The full list is Annex C of the DPA
template.

## 11. Development and supply chain

- Every change: typecheck and ~800 unit and integration tests against a real
  Postgres (PGlite), the runner's isolation suite as root, and Playwright in
  Chrome, Firefox and WebKit with axe accessibility checks, a chaos run and a
  load run against real Postgres (`.github/workflows/ci.yml`).
- **Secret scanning** of the whole git history with gitleaks, pinned by
  checksum; the repository holds no credentials, test ones included.
- **Dependency audit:** `npm audit --omit=dev --audit-level=high` fails the
  build for anything that ships; pull requests also run GitHub's dependency
  review. Dependabot proposes updates weekly.
- **Static analysis:** CodeQL's `security-extended` queries on every change
  and weekly (`.github/workflows/codeql.yml`).
- Migrations are reviewed SQL, run as a separate owner role, never on boot.

## 12. Availability and recovery

Stateless API instances behind a load balancer; a 1,000-candidate load run on
one 4-core machine completed with every chain intact. Managed Postgres with
point-in-time recovery; a restore drill that runs in CI. See OPERATIONS.md.

## Not done — and not software

| Item | Status |
|---|---|
| Independent penetration test | Not yet commissioned |
| ISO 27001 / SOC 2 | Not started; this pack is the starting evidence |
| Signed DPA with each institution | A template is in [`docs/legal/DPA.md`](legal/DPA.md), with an SLA template in [`docs/legal/SLA.md`](legal/SLA.md); both need a lawyer and the owner's terms before anyone signs |
| India inference region for model calls | To be confirmed with Anthropic |
| Greenhouse, Lever, Zoho Recruit and Darwinbox connectors; MSG91; WhatsApp Cloud API | Built against published documentation (Darwinbox: a configurable callback); not yet exercised against live accounts. Lever, Zoho and Darwinbox now have **Test connection** (a read-only call to the account), so the first college's credentials can be proved before a candidate depends on them |
