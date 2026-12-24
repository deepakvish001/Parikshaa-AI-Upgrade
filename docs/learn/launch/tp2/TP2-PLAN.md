# TP2 build plan: engagement (streak, badges, rewards, leaderboard, discussion)

Planner output, 23 Dec 2026, read-only, against `claude/learn-v2` @ `a9013656`; reviewed and corrected the same day against `0623c7e3`, the
uncommitted worktrees `claude/tp-seam` and `claude/speed-db`, and `workflows/tp-all.js`. Nothing here was run: the SQL was written against the
neighbouring migrations but has not been applied, and no cost was measured. Inputs: the four `map-*.md` files beside this one (their
`file:line` references hold and are not repeated), TUF-PARITY-PLAN §2 rows 3, 5, 42, 69–72, §4 TP2 and roles, §6 decisions 5 and 6, and
TP1-PLAN for the format. Short names: **MS** = map-streak-badges, **ML** = map-leaderboard-privacy, **MD** = map-discussion, **MW** = map-web-console-shell.
Paths are under `packages/` unless they start with `docs/`. S/M/L are relative sizes, not days.

**Who builds it.** `workflows/tp-all.js`: one common seam for TP2–TP8 (`claude/tp-seam`), then **lane A** (streak, badges, rewards, "What's new"; migration 0101)
and **lane B** (leaderboard, discussion, names; migration 0102), beside lanes C–H. TP2 has no seam, branch or wave of its own (§15).

Contents: §0 ground rules · §1 goals and done · §2 decisions taken · §3 owner's decisions · §4 data model · §5 streak · §6 badges ·
§7 milestones and rewards · §8 leaderboard · §9 discussion · §10 API · §11 learner screens · §12 console screens · §13 permissions ·
§14 abuse · §15 how it is cut · §16 the seam: what it gives, what it must change · §17 lane A · §18 lane B · §19 integration, staging, rollback · §20 out of scope.

---

## 0. Ground rules for both lanes

1. **Base.** The finished `claude/tp-seam` commit; read `docs/learn/launch/tp-all/SEAM.md` first. Where a file name here differs from SEAM.md, SEAM.md wins. The speed work
   (`claude/speed-db`, `claude/speed-web`, migration 0107) changes `practice.ts`, `prep.ts`, `prep-community.ts`, their stores, `data.tsx` and `LearnApp.tsx` at the same time: keep edits
   there small, and never do a second version of what it does.
2. **Language.** All chrome (Learn and console) is plain English strings, no new `Tri`. Content written by staff is English + Hinglish
   (`text_language` + `translations`, the 0099 shape): badge title and line, milestone title and line, reward item title and description. A learner's
   posts are drawn as written, inside `data-content`, never translated. No Devanagari.
3. **Structure like the reference, everything else ours** (owner, 23 Dec, PREP-TRACKER "Faisle"). Layout, density, order and interactions follow TUF-STUDY-DEC §2, §5, §13. Never
   its name, words, colours, drawings, prices or ladder. "Shield" fails `feature-names.test.ts`; also avoid "hoodie", "Introducing Badges", "Look how far you've come" and
   "Yet to start", which no test catches. Words to use: **streak, day off, badges, milestones, rewards, leaderboard, points, discussion**.
4. **Problems are code problems.** Every count of "problems solved" uses the `CODE_PROBLEM_SQL` helper or a brief's `kind`, never a hand-written `question ->> 'kind'`: that decompresses the
   whole question (0.9 s for one count on staging). The speed work turns the helper into a plain column. MCQ and numeric questions are quiz questions.
5. **Nobody is shown to others unless they opted in.** The filter is in the SQL or the service, with a test per surface. Row-level security does not
   help here, because these reads run in the staff scope. Never fall back to `learners.name`.
6. **Off means refused.** `?learn_full=1` opens every screen on any device, so every switch is enforced by the API (`laneGuards().feature`, 403 `off`), not only by the UI.
7. **Engagement never breaks learning.** The seam catches what `onStep` throws and logs its type; the sweep repairs it.
8. **Every screen:** 320, 390 and 1440 px; states first-time/empty, loading, error with retry, offline, off, signed out; axe WCAG 2.2 AA with 0 serious or
   critical in both themes; full keyboard path; reduced motion. No confetti, blur, glow or gradient (`unslop.test.ts`). `--coin` is the streak colour.
9. **Migrations.** Lane A writes **`0101_learn_badges.sql`**, lane B **`0102_learn_social.sql`**, nothing else. After they reach `main` they are never edited. 0106 is already on
   staging and 0107 will be, so 0101/0102 run after them there and before them on a new database: neither file may use anything from 0106 or 0107 (for example `question_kind`).
   Lane B's branch does not have 0101: 0102 uses nothing of it either.
10. **`prep_erase_study` is not redefined.** Eight lanes each replacing the whole body of one function would silently drop each other's lines. Each lane fills its own part in
    `store/src/learner-data.ts` (`erase`, and `read` for the learner's download); the tables therefore grant DELETE.
11. **Lock order,** everywhere: the learner's row (`FOR NO KEY UPDATE`, so other inserts that point at the learner do not wait), then `learn_streaks`, then the item. `redeem` already starts with the learner.
12. **Checks:** as `tp-all.js` says (touched tests while building, the full check once under `/tmp/parikshaa-check.lock`, `npm run openapi` after a route). No PNG baselines committed. No lane edits
    contest files; TP2 only calls hooks they already offer.

## 1. Goals and done

| Row | What the learner gets | What staff control |
|---|---|---|
| 3 | Flame in the top bar on every page, with a small panel: this week, days off left, next milestone | `streakPanel` on/off |
| 5 | A closable "What's new" window of 1–3 pages, once per learner | Written, scheduled and previewed under Announcements |
| 42 | Discussion on code problems and lessons: threads, replies, likes, spoilers, reports | Off / read only / on, house rules, moderation queue, hide with reason, mute |
| 69 | One streak everywhere; a day off for today, or for yesterday until midnight | What keeps a day, days off a month, fixing one learner's day with a reason |
| 70 | Badges in four groups with dates and progress | Catalogue: add, edit, order, switch off; give, take back |
| 71 | Milestones on a streak path; coins, a badge or a real item; claim and follow it | Milestones, items, stock; approve, refuse, send |
| 72 | An opt-in weekly and monthly leaderboard under a chosen name | Off by default; smallest group; hide a name |

**TP2 is done when**

1. One stored streak feeds the flame, `/home`, `/progress`, the reminder, the public profile, the badges and the milestones, and a test holds them equal.
2. Badges, milestones, items, claims, streak fixes, leaderboard members and reported posts can all be managed in the console, without code, in English and Hinglish where the text is content.
3. A Finance and a Moderator account, each really signed in, see exactly their pages and are refused everything else.
4. With default settings no learner's name reaches another learner or a visitor, on the new screens **or** the old app's routes; a test calls every board and thread route signed out and signed in.
5. The six faults that are live today are fixed: open boards with real names (ML G1), comments open during contests (MD §5), an editorial open during a contest to anyone who did not enter through it (§9.4), names kept after account deletion (ML G2), hiding comments on the exam permission (MD §3.2), a 0-coin module failing the request (MS §6.1; found by reading, so first write a failing test).
6. The achievements screen and every TP2 feature (`streakPanel`, `rewards`, `whatsNew`, `leaderboard`, `discussion`) ship **off**; the milestones shipped give coins only; no real item exists until staff add one.
7. All checks, budgets and reviewed baselines are green, and 0101 and 0102 have run on staging with the backfill checked (§19).

## 2. Decisions taken, with reasons

| # | Decision | Why |
|---|---|---|
| T1 | **A stored day ledger** (`learn_streak_days`) plus one summary row per learner. Everything reads it | Three streak rules disagree today, streak history stops at 400 days, and staff need something to correct |
| T2 | **Past days keep the old, wider rule; new days follow the new rule** (§5.2) | Nobody loses a streak on deploy day, and resending old code stops working from then on |
| T3 | Day off stays **asked for**, never automatic; it may also be taken **for yesterday** until midnight. Not sold, not earned | Honest and simple; covers the common "I forgot" case without a new currency |
| T4 | **Badges are stored once earned.** Changing a rule or unpublishing a problem never takes one away; only staff can, with a reason | Today `first_hard` and old streak badges can vanish |
| T5 | Own ladder: **3, 10, 21, 45, 75, 120, 200, 300 days**, coins only | None of these is on TUF's ladder; today's 7/30/100/365 is. The owner can change it in the console |
| T6 | **One orders table** for coin purchases and milestone claims (a coin order needs no approval: it was paid for) | Same stock, address, queue, staff and retention rule; the parity plan asks to reuse fulfilment |
| T7 | A milestone claim asks for the **address only after staff approve it**, and only for a posted item. It is blanked 30 days after the order closes | Refused claims never hand over an address; keep less personal data |
| T8 | The leaderboard ranks **practice points for a week or a month**, with a daily cap, not streak length | A streak board rewards whoever started first and one click a day. A capped week can be won by anyone who practises steadily |
| T9 | Points are stored **only for learners who joined**, and go when they leave | No activity profile of everyone else, which matters for learners who may be under 18 |
| T10 | The board is **never shown signed out**; there is no "public" option in TP2 | Smallest exposure before the DPDP review |
| T11 | The old boards stop listing account names: solved and rating boards become empty lists, coin leaders retire, practice contest scoreboards say "Learner" | Coordinator's rule. The routes stay, so the old app does not break |
| T12 | Discussion ships built and **off** (feature `discussion`), one switch for Learn and the old site, and only signed-in learners read it | Same under-18 exposure as peer solutions, plus contact between strangers |
| T13 | Post author: the username only if the profile was public **when they posted and still is**, else "Learner 1", "Learner 2" within the thread; staff are "`<site title>` team" | Two private people can be told apart without naming either, and making a profile public later does not put a name on old posts |
| T14 | Discussion tables go in **0102** with the leaderboard; the three desk roles (finance, moderator, **support** for TP5) go in **0101** | 0102 is then "what learners show each other". One file changes the role check, so no two lanes undo each other |
| T15 | Comment likes are counted from 1, not hidden below `socialProofFloor`. No dislikes | The floor is for marketing-like counts; a like under one post is an ordering signal |
| T16 | Quiz answers pay their own small rate (`coins.mcq`, default 2), only when the **first** try is right | An MCQ pays as much as a code problem today and can be guessed in four tries |
| T17 | Console pages go into existing groups (MW §5.1), not a new Engagement group | Each role's group stays what ADMIN-PANEL §1 says |
| T18 | The seam's `community:moderate` and `rewards:fulfil`, plus one more, `engage:manage` (§13); all for people only and with two-step sign-in. No separate read permission | `org:manage` must not change meaning; addresses and streaks deserve the same guard as publishing. Everyone who may read the queue may also act on it |
| T19 | The "What's new" window extends 0098's table (`kind`, `slides`) and travels in the existing announcement response, drawn from the seam's `ShellSlot` | No extra request; schedule, audience and dismissal already work |
| T20 | A badge earned is announced with the notice line, not a seventh Moment | DESIGN-SYSTEM §9 allows six |
| T21 | The flame panel ships **off** like the rest (`streakPanel`); while off, the flame behaves as today | The seam's rule: learners see no change until staff switch it on. It is the learner's own number, so it can be first |

## 3. Left to the owner (each ships with a safe default)

| # | Question | We ship |
|---|---|---|
| O1 | Which real rewards, what budget, who posts them, which places we post to | No items. Milestones pay coins only |
| O2 | DPDP under-18 review: may the leaderboard and discussion open, and may an "under 18" answer given for a contest keep someone off the board | Both off. Joining needs "I am 18 or older", and an under-18 contest answer blocks it |
| O3 | Closing comments and names on the **old** practice site too, which people can see today | Closed with the same switches; said plainly in the PR and to the owner before merge |
| O4 | Who is Moderator and who is Finance, and how fast a report must be answered | Owner alone has both rights; discussion should not be switched on before a moderator exists |
| O5 | The stricter streak rule of §5.2 | On, for days after the deploy; the lesson, revision and quiz parts each have a switch. **Owner: yes, 23 Dec 2026** |
| O6 | When to switch on the flame panel, achievements, rewards and "What's new" (no privacy question) | Off |

---

## 4. Data model

Style and policies follow 0097–0100. Every new table: `org_id`, restrictive tenant policy, staff policy, and for a learner's own rows a read-only policy. The server writes all of
them in the staff scope, so the learner scope cannot write a streak day, a badge, a claim or a report. Because the staff scope sees everything, each service checks for itself whose row it touches.
A CHECK that comes out NULL passes, so a rule about a key that may be missing asks for the key first.

### 4.1 `0101_learn_badges.sql` (lane A)

```sql
-- Streak days, badges, milestones and rewards; the "What's new" window; Learn's three desk roles
-- (TUF-PARITY-PLAN §4 TP2; docs/learn/launch/tp2/TP2-PLAN.md §4.1). Uses nothing of 0106 or 0107: this file runs after
-- them where they are applied and before them on a new database.
-- Rows for badges and milestones are not inserted here: the API adds the built-in ones for each organisation
-- (core learn-badges-defaults.ts, ON CONFLICT DO NOTHING), so a new organisation gets them too.
-- Locks: staff_users, prep_store_items, prep_store_orders and learn_announcements are held ACCESS EXCLUSIVE for quick
-- column and check changes (small tables); the new foreign keys lock organisations and learners SHARE ROW EXCLUSIVE.
SET LOCAL lock_timeout = '5s';

-- --- roles ---------------------------------------------------------------------------------------------------------
-- Finance: reward and store orders. Moderator: what learners post. Support: what they report (TP5, 0105). All three here, so
-- that no later file of Learn's touches this check. People only: api_keys_role_check stays as it is.
ALTER TABLE staff_users DROP CONSTRAINT staff_users_role_check;
ALTER TABLE staff_users ADD CONSTRAINT staff_users_role_check
  CHECK (role IN ('owner', 'author', 'invigilator', 'reviewer', 'viewer', 'recruiter', 'hiring_manager',
                  'content_editor', 'content_reviewer', 'finance', 'moderator', 'support'));

-- --- the streak ----------------------------------------------------------------------------------------------------
-- One row per learner and day (IST) that keeps, or was taken out of, their streak. The only source of a streak.
CREATE TABLE learn_streak_days (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  day        date        NOT NULL,
  -- practice, staff_counted: the day counts. day_off, staff_kept: it neither counts nor breaks. removed: as if missed.
  kind       text        NOT NULL CHECK (kind IN ('practice', 'day_off', 'staff_counted', 'staff_kept', 'removed')),
  -- The best thing done that day: what staff see when they check a claim. 'history': from before this table.
  way        text        CHECK (way IN ('solve', 'revision', 'quiz', 'lesson', 'history')),
  set_by     text        CHECK (length(set_by) BETWEEN 1 AND 200),
  -- Shown to the learner beside the day.
  note       text        CHECK (length(note) BETWEEN 1 AND 300),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, day),
  CHECK ((kind = 'practice') = (way IS NOT NULL)),
  CHECK ((kind IN ('staff_counted', 'staff_kept', 'removed')) = (set_by IS NOT NULL)),
  CHECK (set_by IS NULL OR note IS NOT NULL)
);

-- The summary of those days, rewritten under a row lock whenever one changes. No row: not worked out yet.
CREATE TABLE learn_streaks (
  org_id          text        NOT NULL REFERENCES organisations (id),
  learner_id      text        NOT NULL REFERENCES learners (id),
  -- The run ending on last_kept_on. It is alive while last_kept_on is today or yesterday; readers check that.
  current         integer     NOT NULL DEFAULT 0 CHECK (current >= 0),
  longest         integer     NOT NULL DEFAULT 0 CHECK (longest >= current),
  last_kept_on    date,
  last_counted_on date,
  -- When the days before it were worked out, by the old, wider rule. From this day on the new rule holds.
  backfilled_at   timestamptz NOT NULL,
  updated_at      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id)
);
-- "About how many learners qualify now" for a milestone.
CREATE INDEX learn_streaks_alive_idx ON learn_streaks (org_id, last_kept_on, current);

-- --- badges --------------------------------------------------------------------------------------------------------
CREATE TABLE learn_badges (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (id ~ '^[a-z0-9][a-z0-9-]{0,39}$'),
  builtin       boolean     NOT NULL DEFAULT false,
  category      text        NOT NULL CHECK (category IN ('consistency', 'solving', 'courses', 'taking-part')),
  position      integer     NOT NULL CHECK (position >= 0),
  -- {"type": "streak", "days": 21}: core learn-badges.ts checks the shape of each type. `?` first: without it a rule
  -- with no type makes the check NULL, which passes.
  rule          jsonb       NOT NULL CHECK (jsonb_typeof(rule) = 'object' AND rule ? 'type' AND jsonb_typeof(rule -> 'type') = 'string' AND octet_length(rule::text) <= 2048),
  text_language text        NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  title         text        NOT NULL CHECK (length(title) BETWEEN 1 AND 60),
  line          text        NOT NULL CHECK (length(line) BETWEEN 1 AND 200),
  translations  jsonb       NOT NULL DEFAULT '{}',
  -- A drawing of ours, by name (brand badge.tsx), and its ink. Never an uploaded file or an address.
  art           text        NOT NULL CHECK (art ~ '^[a-z][a-z0-9-]{0,30}$'),
  tone          text        NOT NULL CHECK (tone IN ('pen', 'tick', 'coin', 'ink')),
  enabled       boolean     NOT NULL DEFAULT true,
  version       integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  -- The version the sweep has already checked every learner against.
  swept_version integer     NOT NULL DEFAULT 0 CHECK (swept_version >= 0),
  updated_by    text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  CONSTRAINT learn_badges_translations_ok CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb AND NOT (translations ? text_language) AND length(translations::text) <= 4000
         ELSE false END)
);
CREATE INDEX learn_badges_order_idx ON learn_badges (org_id, category, position, id);

CREATE TABLE learn_badge_awards (
  org_id        text        NOT NULL REFERENCES organisations (id),
  learner_id    text        NOT NULL REFERENCES learners (id),
  badge_id      text        NOT NULL,
  earned_at     timestamptz NOT NULL,
  source        text        NOT NULL CHECK (source IN ('rule', 'history', 'milestone', 'staff')),
  given_by      text        CHECK (length(given_by) BETWEEN 1 AND 200),
  -- Why staff gave it; shown to the learner.
  reason        text        CHECK (length(reason) BETWEEN 1 AND 300),
  -- Null: new to the learner. Badges from history are written as seen.
  seen_at       timestamptz,
  revoked_at    timestamptz,
  revoked_by    text        CHECK (length(revoked_by) BETWEEN 1 AND 200),
  revoke_reason text        CHECK (length(revoke_reason) BETWEEN 1 AND 300),
  PRIMARY KEY (org_id, learner_id, badge_id),
  FOREIGN KEY (org_id, badge_id) REFERENCES learn_badges (org_id, id),
  CHECK ((source = 'staff') = (given_by IS NOT NULL AND reason IS NOT NULL)),
  CHECK ((revoked_at IS NULL) = (revoked_by IS NULL) AND (revoked_at IS NULL) = (revoke_reason IS NULL))
);
CREATE INDEX learn_badge_awards_badge_idx ON learn_badge_awards (org_id, badge_id) WHERE revoked_at IS NULL;

-- --- reward items (the coin store's, 0021, 0042) ----------------------------------------------------------------------
-- An item given only by a milestone has no price and is never on sale, so an API from before this file does not list it.
ALTER TABLE prep_store_items DROP CONSTRAINT prep_store_items_price_coins_check;
ALTER TABLE prep_store_items
  ADD COLUMN text_language text  NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  ADD COLUMN translations  jsonb NOT NULL DEFAULT '{}' CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb AND NOT (translations ? text_language) AND length(translations::text) <= 8000
         ELSE false END),
  ADD COLUMN position      integer NOT NULL DEFAULT 0 CHECK (position >= 0),
  ADD COLUMN version       integer NOT NULL DEFAULT 1 CHECK (version >= 1),
  ADD CONSTRAINT prep_store_items_price_coins_check CHECK (price_coins BETWEEN 0 AND 10000000 AND (price_coins > 0 OR NOT active));

-- --- milestones ----------------------------------------------------------------------------------------------------
CREATE TABLE learn_milestones (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (id ~ '^[a-z0-9][a-z0-9-]{0,39}$'),
  builtin       boolean     NOT NULL DEFAULT false,
  -- Days in one unbroken streak. Two milestones may share a day count (coins at one, an item at the other).
  days          integer     NOT NULL CHECK (days BETWEEN 2 AND 3650),
  text_language text        NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  title         text        NOT NULL CHECK (length(title) BETWEEN 1 AND 60),
  line          text        NOT NULL DEFAULT '' CHECK (length(line) <= 200),
  translations  jsonb       NOT NULL DEFAULT '{}',
  coins         integer     NOT NULL DEFAULT 0 CHECK (coins BETWEEN 0 AND 100000),
  badge_id      text,
  item_id       text,
  -- Days a learner has to claim the item after reaching it; null: no end.
  claim_days    integer     CHECK (claim_days BETWEEN 1 AND 365),
  enabled       boolean     NOT NULL DEFAULT false,
  version       integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by    text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, badge_id) REFERENCES learn_badges (org_id, id),
  FOREIGN KEY (org_id, item_id) REFERENCES prep_store_items (org_id, id),
  CHECK (coins > 0 OR badge_id IS NOT NULL OR item_id IS NOT NULL),
  CHECK (claim_days IS NULL OR item_id IS NOT NULL),
  CONSTRAINT learn_milestones_translations_ok CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb AND NOT (translations ? text_language) AND length(translations::text) <= 4000
         ELSE false END)
);
CREATE INDEX learn_milestones_days_idx ON learn_milestones (org_id, days);

-- Reached once in a lifetime. 'history': the learner had already passed it when this began, so it pays nothing now.
CREATE TABLE learn_milestones_reached (
  org_id       text        NOT NULL REFERENCES organisations (id),
  learner_id   text        NOT NULL REFERENCES learners (id),
  milestone_id text        NOT NULL,
  reached_on   date        NOT NULL,
  source       text        NOT NULL CHECK (source IN ('streak', 'history')),
  coins_paid   integer     NOT NULL DEFAULT 0 CHECK (coins_paid >= 0),
  created_at   timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, milestone_id),
  FOREIGN KEY (org_id, milestone_id) REFERENCES learn_milestones (org_id, id)
);
CREATE INDEX learn_milestones_reached_milestone_idx ON learn_milestones_reached (org_id, milestone_id);

-- --- orders: coin purchases and milestone claims --------------------------------------------------------------------------
-- `status` keeps its three words, so an API from before this file still reads every row: placed (being checked, or
-- approved once approved_at is set), fulfilled (sent), cancelled (refused by staff when `refused`, else taken back).
ALTER TABLE prep_store_orders
  ADD COLUMN source       text        NOT NULL DEFAULT 'coins' CHECK (source IN ('coins', 'milestone')),
  ADD COLUMN milestone_id text,
  ADD COLUMN approved_at  timestamptz,
  ADD COLUMN approved_by  text        CHECK (length(approved_by) BETWEEN 1 AND 200),
  ADD COLUMN refused      boolean     NOT NULL DEFAULT false,
  ADD COLUMN closed_by    text        CHECK (length(closed_by) BETWEEN 1 AND 200),
  ADD COLUMN courier      text        CHECK (length(courier) BETWEEN 1 AND 80),
  ADD COLUMN tracking     text        CHECK (length(tracking) BETWEEN 1 AND 120),
  ADD CONSTRAINT prep_store_orders_milestone_fk FOREIGN KEY (org_id, milestone_id) REFERENCES learn_milestones (org_id, id),
  ADD CONSTRAINT prep_store_orders_source_ok CHECK ((source = 'milestone') = (milestone_id IS NOT NULL)),
  ADD CONSTRAINT prep_store_orders_approved_ok CHECK ((approved_at IS NULL) = (approved_by IS NULL)),
  ADD CONSTRAINT prep_store_orders_refused_ok CHECK (NOT refused OR status = 'cancelled');
-- One live claim per learner and milestone; one taken back may be made again.
CREATE UNIQUE INDEX prep_store_orders_claim_idx ON prep_store_orders (org_id, learner_id, milestone_id) WHERE milestone_id IS NOT NULL AND status <> 'cancelled';
CREATE INDEX prep_store_orders_queue_idx ON prep_store_orders (org_id, status, created_at, id);
-- The sweep that blanks addresses.
CREATE INDEX prep_store_orders_address_idx ON prep_store_orders (closed_at) WHERE address <> '' AND closed_at IS NOT NULL;

-- --- "What's new" -------------------------------------------------------------------------------------------------------
-- slides: [{"title", "body", "art"}], 1 to 3, English (chrome). `text` keeps the window's name for the console's list.
ALTER TABLE learn_announcements
  ADD COLUMN kind   text  NOT NULL DEFAULT 'line' CHECK (kind IN ('line', 'feature')),
  ADD COLUMN slides jsonb,
  ADD CONSTRAINT learn_announcements_slides_ok CHECK (
    CASE WHEN kind = 'line' THEN slides IS NULL
         WHEN slides IS NULL OR jsonb_typeof(slides) <> 'array' THEN false
         ELSE jsonb_array_length(slides) BETWEEN 1 AND 3 AND octet_length(slides::text) <= 8192 END);

-- --- who reads and writes --------------------------------------------------------------------------------------------------
-- DELETE on a learner's rows: an erased account (store learner-data.ts), and a day a repair leaves empty.
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_streak_days, learn_streaks, learn_badge_awards, learn_milestones_reached TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE ON learn_badges, learn_milestones TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_streak_days', 'learn_streaks', 'learn_badges', 'learn_badge_awards', 'learn_milestones', 'learn_milestones_reached']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  -- A learner reads their own; the server writes them.
  FOREACH t IN ARRAY ARRAY['learn_streak_days', 'learn_streaks', 'learn_badge_awards', 'learn_milestones_reached']
  LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
  CREATE POLICY learn_badges_learner ON learn_badges FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner' AND enabled);
  CREATE POLICY learn_milestones_learner ON learn_milestones FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner' AND enabled);
END $$;
```

Notes for lane A:
- **Erased account:** `LEARN_BADGES_DATA.erase` (staff scope, in `eraseLearner`'s transaction) deletes the learner's rows of `learn_streak_days`, `learn_streaks`, `learn_badge_awards` and
  `learn_milestones_reached`; cancels their `placed` orders (`closed_by = 'account deleted'`, no refund) and puts each one's stock back; and blanks `address`, `note`, `courier` and `tracking` on all their orders (a tracking
  number finds the address again). `read` gives the learner's days, badges, milestones and orders for the download.
- An older API after a rollback does not know these tables. So the sweep runs `erase` again for any learner with `erased_at` set who still has a row here.
- A learner may hold a badge that is switched off, which `learn_badges_learner` hides: `GET /achievements` reads the catalogue in the staff scope and filters itself.

### 4.2 `0102_learn_social.sql` (lane B)

```sql
-- What learners show each other: the leaderboard, opt-in and off by default, and discussion (replies, likes, spoilers,
-- reports, lessons), off by default (docs/learn/launch/tp2/TP2-PLAN.md §4.2). Uses nothing of 0101, 0106 or 0107.
-- Locks: practice_comments and learn_reactions are held ACCESS EXCLUSIVE while columns and checks are added and
-- scanned; the new foreign keys lock learners and prep_lessons SHARE ROW EXCLUSIVE. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

-- --- the leaderboard -------------------------------------------------------------------------------------------------------
-- A learner who chose to be on it. No row: not on it, and shown nowhere. Leaving deletes the row and its points; for one a
-- moderator hid, the points go and the name becomes 'Learner', but the row stays, or leaving would undo the hide.
CREATE TABLE learn_board_members (
  org_id          text        NOT NULL REFERENCES organisations (id),
  learner_id      text        NOT NULL REFERENCES learners (id),
  -- Typed for the board, checked by core displayNameProblem; never filled in from the account's name or email.
  name            text        NOT NULL CHECK (name = btrim(name) AND name IS NFC NORMALIZED AND char_length(name) BETWEEN 2 AND 40),
  name_key        text        NOT NULL CHECK (char_length(name_key) BETWEEN 1 AND 120),
  name_changed_at timestamptz NOT NULL DEFAULT now(),
  -- "I am 18 or older", and the version of the words they agreed to.
  adult_at        timestamptz NOT NULL,
  notice_version  integer     NOT NULL CHECK (notice_version >= 1),
  joined_at       timestamptz NOT NULL DEFAULT now(),
  hidden_at       timestamptz,
  hidden_by       text        CHECK (length(hidden_by) BETWEEN 1 AND 200),
  hidden_reason   text        CHECK (length(hidden_reason) BETWEEN 1 AND 300),
  PRIMARY KEY (org_id, learner_id),
  CHECK ((hidden_at IS NULL) = (hidden_by IS NULL) AND (hidden_at IS NULL) = (hidden_reason IS NULL))
);
CREATE UNIQUE INDEX learn_board_members_name_idx ON learn_board_members (org_id, name_key);

-- Points by day (IST), for members only, worked out again from the day's work each time it changes.
CREATE TABLE learn_board_points (
  org_id     text     NOT NULL,
  learner_id text     NOT NULL,
  day        date     NOT NULL,
  points     smallint NOT NULL CHECK (points BETWEEN 1 AND 100),
  PRIMARY KEY (org_id, learner_id, day),
  FOREIGN KEY (org_id, learner_id) REFERENCES learn_board_members (org_id, learner_id) ON DELETE CASCADE
);
CREATE INDEX learn_board_points_day_idx ON learn_board_points (org_id, day);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_board_members, learn_board_points TO parikshaa_app;

-- --- discussion --------------------------------------------------------------------------------------------------------------
ALTER TABLE practice_comments
  ALTER COLUMN problem_id DROP NOT NULL,
  ADD COLUMN lesson_id     text,
  -- A reply's thread. One level: the trigger below.
  ADD COLUMN parent_id     text,
  ADD COLUMN spoiler       boolean     NOT NULL DEFAULT false,
  -- Its author's profile was public when they posted, and the composer said the username would show. Only then may it.
  ADD COLUMN as_profile    boolean     NOT NULL DEFAULT false,
  ADD COLUMN like_count    integer     NOT NULL DEFAULT 0 CHECK (like_count >= 0),
  ADD COLUMN reply_count   integer     NOT NULL DEFAULT 0 CHECK (reply_count >= 0),
  ADD COLUMN edited_at     timestamptz,
  -- By its author. The row always stays (replies and reports hang from it, and the app may not delete one); its text
  -- does not, unless a report is open: then it waits, seen by moderators only, for their decision.
  ADD COLUMN deleted_at    timestamptz,
  -- Out of sight until a moderator decides: enough reports, or one for personal details.
  ADD COLUMN held_at       timestamptz,
  ADD COLUMN hidden_by     text        CHECK (length(hidden_by) BETWEEN 1 AND 200),
  ADD COLUMN hidden_reason text        CHECK (length(hidden_reason) BETWEEN 1 AND 300),
  -- The sender's own key for one press of "Post": a slow phone's second try finds the first.
  ADD COLUMN client_key    text        CHECK (length(client_key) BETWEEN 8 AND 64),
  ADD CONSTRAINT practice_comments_target_ok CHECK ((problem_id IS NULL) <> (lesson_id IS NULL)),
  ADD CONSTRAINT practice_comments_lesson_fk FOREIGN KEY (org_id, lesson_id) REFERENCES prep_lessons (org_id, id),
  ADD CONSTRAINT practice_comments_parent_fk FOREIGN KEY (org_id, parent_id) REFERENCES practice_comments (org_id, id);

CREATE FUNCTION learn_comment_parent_ok() RETURNS trigger
LANGUAGE plpgsql SET search_path = public, pg_temp AS $$
BEGIN
  IF NEW.parent_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM practice_comments p
     WHERE p.org_id = NEW.org_id AND p.id = NEW.parent_id AND p.parent_id IS NULL
       AND p.problem_id IS NOT DISTINCT FROM NEW.problem_id AND p.lesson_id IS NOT DISTINCT FROM NEW.lesson_id) THEN
    RAISE EXCEPTION 'learn_comment_parent_ok: a reply belongs to a thread of the same page';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER practice_comments_parent_ok BEFORE INSERT OR UPDATE OF parent_id, problem_id, lesson_id ON practice_comments
  FOR EACH ROW EXECUTE FUNCTION learn_comment_parent_ok();

CREATE UNIQUE INDEX practice_comments_client_key_idx ON practice_comments (org_id, learner_id, client_key) WHERE client_key IS NOT NULL;
CREATE INDEX practice_comments_problem_threads_idx ON practice_comments (org_id, problem_id, created_at DESC, id) WHERE parent_id IS NULL AND problem_id IS NOT NULL;
CREATE INDEX practice_comments_lesson_threads_idx ON practice_comments (org_id, lesson_id, created_at DESC, id) WHERE parent_id IS NULL AND lesson_id IS NOT NULL;
CREATE INDEX practice_comments_replies_idx ON practice_comments (org_id, parent_id, created_at, id) WHERE parent_id IS NOT NULL;
CREATE INDEX practice_comments_author_idx ON practice_comments (org_id, learner_id, created_at DESC) WHERE learner_id IS NOT NULL;
CREATE INDEX practice_comments_newest_idx ON practice_comments (org_id, created_at DESC, id);

-- A learner sees what is up, and their own whatever its state (they are told why it was hidden).
DROP POLICY practice_comments_learner_read ON practice_comments;
CREATE POLICY practice_comments_learner_read ON practice_comments FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND ((hidden_at IS NULL AND held_at IS NULL AND deleted_at IS NULL)
              OR learner_id = nullif(current_setting('parikshaa.learner_id', true), '')));
DROP POLICY practice_comments_learner_write ON practice_comments;
CREATE POLICY practice_comments_learner_write ON practice_comments FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
              AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
              AND staff_user_id IS NULL AND hidden_at IS NULL AND held_at IS NULL AND deleted_at IS NULL AND NOT as_profile
              AND like_count = 0 AND reply_count = 0);

-- The account's name was copied onto every comment and shown to visitors. Learn works out what to show when it reads;
-- staff see the account through learner_id. What erased accounts wrote goes with them.
UPDATE practice_comments SET author_name = 'Learner' WHERE learner_id IS NOT NULL;
UPDATE practice_comments c SET body = 'Deleted', deleted_at = now() FROM learners l
 WHERE l.id = c.learner_id AND l.erased_at IS NOT NULL;

-- Likes: learn_reactions (0100) learns a third kind; a comment is liked or not.
ALTER TABLE learn_reactions DROP CONSTRAINT learn_reactions_kind_check;
ALTER TABLE learn_reactions
  ADD CONSTRAINT learn_reactions_kind_check CHECK (kind IN ('problem', 'lesson', 'comment')),
  ADD CONSTRAINT learn_reactions_comment_like CHECK (kind <> 'comment' OR value = 1);

CREATE TABLE learn_comment_reports (
  org_id      text        NOT NULL REFERENCES organisations (id),
  comment_id  text        NOT NULL,
  learner_id  text        NOT NULL REFERENCES learners (id),
  reason      text        NOT NULL CHECK (reason IN ('personal_details', 'rude', 'gives_answer', 'spam', 'other')),
  note        text        NOT NULL DEFAULT '' CHECK (length(note) <= 300),
  created_at  timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  resolved_by text        CHECK (length(resolved_by) BETWEEN 1 AND 200),
  outcome     text        CHECK (outcome IN ('kept', 'hidden')),
  PRIMARY KEY (org_id, comment_id, learner_id),
  FOREIGN KEY (org_id, comment_id) REFERENCES practice_comments (org_id, id),
  CHECK ((resolved_at IS NULL) = (resolved_by IS NULL) AND (resolved_at IS NULL) = (outcome IS NULL))
);
CREATE INDEX learn_comment_reports_open_idx ON learn_comment_reports (org_id, created_at) WHERE resolved_at IS NULL;

-- A learner who may not post for a while, and why (they are told both).
CREATE TABLE learn_mutes (
  org_id     text        NOT NULL REFERENCES organisations (id),
  id         text        NOT NULL,
  learner_id text        NOT NULL REFERENCES learners (id),
  reason     text        NOT NULL CHECK (length(reason) BETWEEN 10 AND 300),
  starts_at  timestamptz NOT NULL DEFAULT now(),
  ends_at    timestamptz NOT NULL CHECK (ends_at > starts_at),
  created_by text        NOT NULL CHECK (length(created_by) BETWEEN 1 AND 200),
  lifted_at  timestamptz,
  lifted_by  text        CHECK (length(lifted_by) BETWEEN 1 AND 200),
  PRIMARY KEY (org_id, id),
  CHECK ((lifted_at IS NULL) = (lifted_by IS NULL))
);
CREATE INDEX learn_mutes_learner_idx ON learn_mutes (org_id, learner_id, ends_at DESC) WHERE lifted_at IS NULL;

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_comment_reports, learn_mutes TO parikshaa_app;

-- Tenant + staff policies for learn_board_members, learn_board_points, learn_comment_reports and learn_mutes, by the
-- same loop as 0101; then "own, SELECT only" for all four. learn_board_members' own policy must never widen: other
-- members are read by the server in the staff scope with the filters of TP2-PLAN §8.3.
```

Notes for lane B:
- **Erased account:** `LEARN_SOCIAL_DATA.erase`: take one from `like_count` of the posts they liked, then delete their `learn_reactions`; delete their `learn_board_members` row (its points cascade), their
  `learn_comment_reports` and `learn_mutes`; set `body = 'Deleted'`, `author_name = 'Learner'`, `deleted_at` on every post of theirs, an open report or not; count `reply_count` again for the threads they replied in; drop the board's cache.
  **Move** the `DELETE FROM learn_reactions` line out of `eraseLearner` into it: it runs before the parts today, so the likes could no longer be found. The sweep repeats `erase` as in §4.1.
- `reply_count` counts replies that are not deleted, hidden or held. The same transaction that changes a reply updates it.
- Posts are inserted in the staff scope too, because the thread's `reply_count` changes in the same transaction. The learner insert policy stays for the old API only. The service itself refuses a reply to a hidden, held or deleted thread.
- New code writes `author_name = 'Learner'` for learners, so rolling the API back cannot bring a real name back.
- Not wanted as database rules, on purpose: `hidden_at` without `hidden_by` (old rows and the old API write that), and the one-level limit as a CHECK (it needs another row, hence the trigger).

### 4.3 Backfill and repair

- **When.** Nothing is backfilled in the migration except the two comment updates. `StreakEngine.ensure(learner)` works a learner out on first need (no `learn_streaks` row), so a page is never
  wrong while the job runs. The sweep does the rest: batches of 200 learners, one short transaction each, for at most 5 minutes a tick, resumable because the row itself marks "done". `ensure` runs on every accepted answer
  and finished lesson, one that keeps no day included.
- **Streak days,** up to and including the day of `backfilled_at`: all `practice_submissions` with `status = 'passed'` (any kind, any age), all `prep_lessons_done`, both by IST day → `practice`/`history`; `prep_freezes` on a day with no practice → `day_off`.
  This is today's `/home` rule without the 400-day cut.
- **Badges.** Facts from full history (§6.3), `source = 'history'`, `seen_at = now()`, `earned_at` = the real date where one exists (nth first solve, nth lesson, rating date, publish date, the day a run reached N), else now. No coins, no notice.
- **Milestones.** `ensure` writes a `history` row, 0 coins, for each **built-in** milestone the learner's longest run before that day had already passed. Never for one staff made: a learner worked out late would lose a reward that one worked out early can still reach. The old `streak:7/30/100/365` coins stay as they were paid.
- **CLI** `learn-streak-cli.ts`: `backfill [--org] [--dry-run]` prints counts; `repair --since YYYY-MM-DD` reads the sources again from that day (the old rule up to `backfilled_at`'s day, the new one after) and never touches a day staff set. The sweep runs the same repair for learners with an
  accepted answer or a finished lesson in the last two days and no ledger row for that day. Run it by hand after a rollback and roll-forward: the old API writes solves and days off but no ledger days.

---

## 5. Streak

### 5.1 One engine

`api/src/learn-streak.ts` `StreakEngine`, fed by `LearnBadges.onStep` (the seam's hook, after a solve or a lesson is stored and paid); the pure part is `streakOf(days, today)` in `core/src/learn-badges.ts`:

```ts
type DayKind = "practice" | "day_off" | "staff_counted" | "staff_kept" | "removed";
interface StreakSummary { current: number; longest: number; lastKeptOn: string | null; lastCountedOn: string | null; alive: boolean }
streakOf(days: readonly { day: string; kind: DayKind }[], today: string): StreakSummary
```

- `practice` and `staff_counted` add one. `day_off` and `staff_kept` are stepped over. `removed` and a missing day break the run.
- `record(site, learner, way, day)`: in one transaction lock the learner, then the `learn_streaks` row, upsert the day, rewrite the summary, pay milestones (§7); then badges (§6). A `practice` write replaces `day_off`; it never replaces a staff kind.
  A second write on a kept day only raises `way` (solve > revision > quiz > lesson) and reads no other day, so a learner's second to tenth solve of a day costs one small update.
- **The day comes from the stored row, not from the hook.** `step.at` is the time after judging; the submission's `created_at` (in a contest, when it came in) can be the day before. `record` reads the newest accepted row of that learner and problem, or the lesson's `done_at`, so that it and `repair` always agree. The same read
  answers the revision rule. It may therefore write yesterday, and the summary is worked out from the days, never by adding one.
- Readers changed to the summary: `/home`, `/progress` (streak and longest only; the heatmap stays as it is), `digest`, `publicProfile`, `#achievements` (old app), `/potd`.
- Always the server's clock and IST days.

### 5.2 What keeps a day (from the deploy on)

| Way | Counts when | Setting (default) |
|---|---|---|
| `solve` | A code problem (SQL included) accepted for the first time ever by this learner | always on |
| `revision` | A code problem accepted again, at least 7 days after its last accepted submission, at most 3 times for one problem in all | `streak.revision` (on) |
| `quiz` | On that day, `quizRight` quiz questions (MCQ or numeric, submitted as practice) answered right for the first time | `streak.quizRight` (5; 0 = off) |
| `lesson` | A lesson finished for the first time | `streak.lesson` (on) |

Opening a page, Run, resending yesterday's code, wrong answers, and reading without finishing never count. Every way uses up something finite, so a script runs out; without the
limit of 3, seven solved problems sent again in turn would keep a streak for ever.
**A lesson's quiz and a sprint's quiz do not count:** `takeLessonQuiz` stores no right answers, so "for the first time" cannot be known, and a sprint quiz can be had again with every new plan.
The panel says in words what keeps a day, from these settings.

### 5.3 Day off and lighter day

- `POST /streak/freeze` takes `{ "day": "today" | "yesterday" }`, default today, so the old call still works.
- **Yesterday** is allowed until midnight IST when yesterday is not in the ledger, there was a run to save (the day before is kept), `streak.lateDayOff` is on, and yesterday's month has days off left.
- Refused when the day is already kept by practice (today a learner can waste one), and at the month's limit. `prep_freezes` stays the record of days off taken; the engine writes the matching ledger day in the same transaction. The month's limit is counted under the learner's lock: today's check and insert are two steps, which was safe for one possible day and is not for two.
- The plan's "Make today lighter" (`LighterDialog`) belongs to lane C now. It keeps reading `/home`, whose streak comes from the engine. The panel links to it only when the plan screen is on and a plan exists.

### 5.4 Staff correction

- From the learner drawer (§12.6): a day no older than 400 days and before today (a staff day is never overwritten by practice, so setting today could swallow the learner's own work) → **Count it**, **Keep it without counting**, **Take it out**, or **Put back** (work the day out again from the sources). Reason 10–300 characters, shown to the learner.
- `engage:manage`. Audit `learn.streak_day_set` with learner, day, before, after, streak before and after, reason. Nobody fixes the streak, gives a badge to, or approves an order of a learner account with their own email.
- A correction may make a milestone reached and pays it. Taking a day out never takes back coins, badges or orders; the drawer says so and links to them.

---

## 6. Badges

### 6.1 Rule types

| `rule` | Earned when | Progress shown |
|---|---|---|
| `{type:"streak", days}` | longest run ≥ days | days |
| `{type:"solved", count, difficulty?, subject?: "dsa"\|"sql", tag?}` | that many code problems solved (first accepts) | problems |
| `{type:"patterns", patterns, each}` | `patterns` of the site's patterns with ≥ `each` solves | patterns |
| `{type:"lessons", count}` | lessons finished | lessons |
| `{type:"course", slug}` | every item of a catalog course or sheet done | % |
| `{type:"courses", count}` | that many courses or sheets done | courses |
| `{type:"potd", count}` | the problem of the day first solved on its own day, that many times | days |
| `{type:"contests", count}` | rated practice contests entered | contests |
| `{type:"contest_rank", rank, field}` | rank or better in a contest with ≥ `field` people | none |
| `{type:"rating", rating}` | rating reached | rating |
| `{type:"experiences", count}` | interview experiences published | experiences |
| `{type:"hand"}` | staff give it, or a milestone does | none |

`badgeRuleProblems(rule)` in core checks type, bounds and unknown keys and is used by the API and the console. A `course` slug that is no longer in the catalog shows a warning in the console and earns nothing.

### 6.2 Built-in catalogue (24)

Drawn as our own **stamp**: a round inked ring with a glyph and, for counts, the number in the mono face. Not earned: dashed outline, plus words. No shield, medal or ribbon.

| id | Rule | English title · line | Hinglish title · line |
|---|---|---|---|
| **Consistency** | | | |
| `warm-start` | streak 3 | Warm start · Three days in a row | Achhi shuruaat · Lagataar teen din |
| `ten-in-a-row` | streak 10 | Ten in a row · Ten days, none missed | Lagataar das · Das din, ek bhi nahi chhoota |
| `three-weeks-in` | streak 21 | Three weeks in · 21 days of practice | Teen hafte poore · 21 din ki practice |
| `steady-hand` | streak 45 | Steady hand · 45 days in one streak | Tika hua haath · Ek streak me 45 din |
| `whole-season` | streak 120 | A whole season · 120 days in one streak | Poora mausam · Ek streak me 120 din |
| `most-of-a-year` | streak 300 | Most of a year · 300 days in one streak | Lagbhag poora saal · Ek streak me 300 din |
| **Solving** | | | |
| `first-pass` | solved 1 | First pass · Your first problem accepted | Pehla pass · Pehla problem accept hua |
| `fifteen-down` | solved 15 | Fifteen down · 15 problems solved | Pandrah ho gaye · 15 problems solve kiye |
| `sixty-solved` | solved 60 | Sixty solved · 60 problems solved | Saath solve · 60 problems solve kiye |
| `one-fifty` | solved 150 | One-fifty · 150 problems solved | Dedh sau · 150 problems solve kiye |
| `four-hundred` | solved 400 | Four hundred · 400 problems solved | Chaar sau · 400 problems solve kiye |
| `first-hard-one` | solved 1, hard | First hard one · Your first hard problem | Pehla hard · Pehla hard problem solve kiya |
| `many-tools` | patterns 8 × 3 | Many tools · Three problems in each of eight patterns | Bahut saare tareeke · Aath patterns me teen-teen problems |
| `table-reader` | solved 20, sql | Table reader · 20 SQL problems solved | Table padhne wale · 20 SQL problems solve kiye |
| **Courses** | | | |
| `ten-lessons` | lessons 10 | Ten lessons · Ten lessons finished | Das lessons · Das lessons poore kiye |
| `forty-lessons` | lessons 40 | Forty lessons · 40 lessons finished | Chaalis lessons · 40 lessons poore kiye |
| `course-closed` | courses 1 | Course closed · A whole course finished | Course poora · Ek poora course khatam |
| `three-courses` | courses 3 | Three courses · Three courses finished | Teen courses · Teen courses poore kiye |
| **Taking part** | | | |
| `on-the-day` | potd 1 | On the day · A problem of the day, on its day | Usi din · Problem of the day usi din solve kiya |
| `twelve-on-time` | potd 12 | Twelve on time · 12 problems of the day, each on its day | Baarah samay par · 12 problems of the day, usi din |
| `first-contest` | contests 1 | First contest · Your first rated contest | Pehla contest · Pehla rated contest |
| `top-three` | rank 3 of ≥ 10 | Top three · Third or better among ten or more | Top teen · Das ya zyada me teesre ya upar |
| `rated-1600` | rating 1600 | Rated 1600 · A contest rating of 1600 | 1600 rating · Contest rating 1600 tak |
| `told-the-story` | experiences 1 | Told the story · An interview experience others can read | Apni kahani batayi · Interview ka anubhav sabke liye likha |

The old app's 13 computed badges stay in `/rating` until that app retires; only their streak number comes from the engine. A Hinglish-reading reviewer checks these lines before lane A merges.

### 6.3 Earning, giving, taking

- **Facts** (`BadgeFacts`) are read only for the types the trigger can change **and** that some enabled, not yet earned badge uses. Catalogue: kept in memory for 30 s per organisation.

| Trigger | Types checked |
|---|---|
| first solve of a code problem (`onStep`) | `solved`, `patterns`; `potd` when it was the day's; `course`, `courses` only when the problem is an item of a course |
| lesson done (`onStep`) | `lessons`; `course`, `courses` only when the lesson is an item of a course |
| a day newly kept | `streak` |
| the hourly sweep | `contests`, `contest_rank`, `rating`, `experiences`; a badge added or edited (`swept_version < version`, learners in batches of 200) |

- A second accept of the same problem, or a quiz answer that keeps no new day, checks nothing. Course progress comes from the published tracks and catalogue the speed work keeps in memory, never from a fresh read of every course.
- Difficulty, tags and kind come from the brief (`problemBriefsByIds`), never from `question`.
- `INSERT … ON CONFLICT DO NOTHING`. A revoked badge is not earned again by the rule; staff may give it back.
- The solve and lesson answers do not change (the seam's hook returns nothing, and other lanes read those answers too). With `streakPanel` or `achievements` on, Learn reads `GET /streak` again after a first solve or a finished lesson; `onStep` has ended by then, so `newBadges` and `reached` are in it. It shows one notice line: "New badge: Fifteen down" or "10 days in a row: 40 coins", with a link. Others wait as a dot on the flame and "New" on the card until seen.
- **Give / take back:** `engage:manage`, reason 10–300 characters shown to the learner; audit `learn.badge_given`, `learn.badge_taken_back`. A badge can be switched off but not deleted once anyone holds it; holders keep it.
- Staff can no longer change a **past** problem of the day that was already set (`setPotd`), since badges now depend on it. A past day that was empty may still be filled, but gives nobody the badge: the problem must have been the day's when it was solved, which `onStep`'s `potd` says; only the first backfill reads today's schedule.

---

## 7. Milestones and rewards

### 7.1 Milestones shipped

| Days | 3 | 10 | 21 | 45 | 75 | 120 | 200 | 300 |
|---|---|---|---|---|---|---|---|---|
| Coins | 10 | 40 | 100 | 250 | 400 | 700 | 1,200 | 2,000 |

Titles are "3 days", "10 days" …, English and Hinglish ("3 din"). `COINS.streak` leaves the code.

### 7.2 Rules

- Checked when a day is newly kept: `current ≥ days` and enabled → one `learn_milestones_reached` row, coins by key `milestone:<id>` (outside the daily cap), the badge as `source = 'milestone'`, all in `record`'s transaction, so a failure leaves none of it and the sweep does it again. **Once in a lifetime**, not once per run. They are paid whether or not the `rewards` feature is on, as streak coins are today.
- A milestone added later is reached on the learner's next kept day if their streak is already that long. Before staff switch one on, the console says "About N learners have a streak this long now", so the cost is known.
- After anyone has reached it by a streak (`source = 'streak'`; history rows do not count, or the shipped ones would be locked from the first hour), `days` and `item_id` are fixed (409 `in_use`). Coins and badge may change: each learner's row holds what they were paid. `claim_days` may only get longer. To add an item at 45 days, add a second milestone at 45.
- Switched off: nobody new reaches it; those who did can still claim until their time runs out.

### 7.3 Claiming an item

Only for a milestone with an item. Coins and badges need no claim.

```
reached ──claim──▶ Being checked ──approve──▶ Approved ──sent──▶ Sent
                        │                        │
                        ├─ take back (learner) ──┤──▶ Taken back (may claim again)
                        └─ refuse (staff, reason) ┴─▶ Not approved (final; staff may reopen)
```

| Shown | Stored | Learner can | Staff can |
|---|---|---|---|
| Being checked | `placed`, `approved_at` null | take back | approve, refuse |
| Approved | `placed`, `approved_at` set | give or change the address (posted item), take back | mark sent, refuse |
| Sent | `fulfilled` | see courier and tracking | correct the tracking number for 14 days |
| Taken back | `cancelled`, not `refused` | claim again while the time lasts | nothing |
| Not approved | `cancelled`, `refused` | read the reason, write to support | reopen (a new claim) |

- **To claim:** rewards on; address of email verified; account at least `rewards.minAccountDays` (14) old; reached, not claimed; within `claim_days`; item in stock. One transaction locks the learner and the item (as `redeem` does), looks for an earlier claim of theirs that was refused (the unique index does not cover it), takes one from stock and writes the order. Cancelling puts it back.
- **Every move** in the table is one UPDATE whose WHERE names the state it leaves (approve: `status = 'placed' AND approved_at IS NULL`); no row changed is a 409. So a learner taking a claim back and staff approving or sending it cannot both win, and stock goes back once.
- **Coin orders** skip "Being checked": they are in "To send" at once, with the address given when they were bought, and are never approved or reopened.
- **No check needed** for items that give themselves (`plus`, `coupon`): they go straight to Sent, as in the coin store.
- **Address:** asked after approval, only for `physical`. Fields: name on the parcel, address, city, state, PIN code (6 digits), phone for the courier (optional); kept as one text. The form states why, who sees it, and that it is deleted `addressKeepDays` after sending, and requires "I am 18 or older, or my parent or guardian agrees to this delivery".
- **What staff see before approving:** streak by way ("38 days with a problem solved, 7 with lessons only"), staff-set days, account age, verified or not, past claims. Not the plan, the notes or contest cases.
- **Retention:** the hourly sweep blanks `address`, `courier` and `tracking` once `closed_at` is `addressKeepDays` (30; 7–180) ago, for coin orders too. The order row stays without it. An address is never written to a log, an audit row, an email or a CSV; opening one is audited (`learn.order_address_viewed`).
- **Coin store:** items can be edited and ordered; "limit per learner" counts coin purchases only; a cancelled milestone order refunds no coins (a 0 row would break the ledger's check).
- The fraud line above the path, our words: "We check a streak before we send anything. A streak kept by a script or a second account is not approved."

---

## 8. Leaderboard

### 8.1 Points

Worked out for a day from that day's work, never added up press by press, so repeating a request changes nothing.

| On a day | Points |
|---|---|
| A code problem solved for the first time: easy / medium / hard | 4 / 7 / 10 |
| The problem of the day solved for the first time on its day | +3 |
| A lesson finished for the first time | 3, two a day at most |
| Five quiz questions right for the first time | 3, once |
| A revision, as §5.2 counts it (3 for one problem in all) | 2, twice a day at most |
| **Most in a day** | **20** |

Nothing for coins, logins, minutes, resending, discussion posts or reward claims. The points of a day are worked out again from `onStep` (lane B's own), for the stored row's day as in §5.1, and only for members; one cheap primary-key read tells everyone else to stop. The cap is the point: two or three problems fill a day, so seven steady days (140) beat one long Sunday (20). The numbers are constants in core, shown on screen as "How points work"; staff do not tune them in TP2, so weeks stay comparable.

### 8.2 Periods, order, ties

- **This week** (Monday to Sunday, IST), **Last week**, **This month**. No all-time board: it only rewards having joined early.
- Order: points, then days with points, then **the same rank** (1, 2, 2, 4), listed by name. Who got there first is not used and not shown.
- 25 rows a page, at most 1,000 ranked. Members with no points that period are not listed and see "–" for themselves.

### 8.3 Who appears

- Only rows of `learn_board_members` with `hidden_at IS NULL`, whose learner is not erased and has no contest registration that says under 18, in the same organisation. One SQL query holds every condition.
- **Joining** (`PUT /board/me`): signed in, email verified, a name typed for the board (`displayNameProblem`; reserved words such as admin, staff, moderator, parikshaa, the site's title; not their email or the part before `@`; unique without regard to case), the box "I am 18 or older", and the notice they read (`noticeVersion`). Refused with `age_locked` when any contest registration says under 18. Points are then worked out for last week and this month.
- The notice: "Other signed-in learners here will see your board name, your points and how many days you practised. Not your account name, email, college, class or streak. Leave any time; your name and points are deleted at once."
- A public profile is not consent for the board. A name may change once in 30 days, or at once after staff ask for it.
- **Leaving** deletes the row and the points. If a moderator had hidden the learner, the points go and the name becomes "Learner" (`name_key` = the learner's id, so it stays unique), but the row stays hidden, so that leaving and joining again does not undo it; only staff show them again.
- The age question here writes only `adult_at`; the under-18 answer is read from contest registrations at joining **and** in the board's SQL, so a later registration takes the learner off.
- **Never shown:** account name, email, id, class, plan, coins, days off, last active time, "of 1,104", or that someone left or was hidden.
- Fewer than `board.minMembers` (10; 3–1,000) visible members → no names: "The board opens when more learners join". The learner still sees their own points.
- Off → every board route answers 403 `off`, and nobody can join. Leaving still works.
- Kept in memory for 60 s per organisation and period; dropped at once on join, leave, rename, hide and erase. On another API instance it may live up to 60 s more.

### 8.4 The older boards (closed in this lane)

| Route | After |
|---|---|
| `GET /leaderboard`, `GET /rating` → `board` | `[]`, plus `closed: true`. `rating.me` unchanged. The old pages say "The leaderboard is closed" |
| `GET /coins/leaders` | `[]`, `closed: true`; retired. Coins should not rank people |
| `GET /contests/:contest` scoreboard | Own row as "You"; others the public username, else "Learner" and nothing more. Rows with equal results are ordered by name in `scoreboard()` today: order them by id, or the hidden name leaks its place. The staff view keeps names |
| `GET /progress` → `rank` | always `null` (field kept); the 5,000-row read goes |
| `peerSolutions` author | public username, else "Learner" |
| Comment author | "Learner"; the username only for a post made with `as_profile` (§9.1) |
| Rating title beside a name | only for a public profile |

`#rateEnded` also pays contest prizes. It stays exactly where it is (`/rating`, `/u/:name`, a card), so closing the names stops no payment, and `e2e/src/contest-load.ts` keeps working. Lane F owns the rating code (TP6). Lane A's sweep needs contests rated for its badges, so it calls the same method, made public in one line.
The scoreboard is lane B's change to names only; lane F moves the list. `people()` reads up to 20,000 rating rows to label a few learners: `shownAs` reads usernames alone.

---

## 9. Discussion

### 9.1 Where and who

- A sixth tab on the problem page (code problems only; an MCQ is 404) and a section under the note on a lesson page. A locked Plus lesson has none.
- The feature `discussion`: **off** (403 `off`, no tab) or on; with `discussion.readOnly`, threads are shown and writing is 403 `read_only`. Default off. Reading needs sign-in.
- **Name.** The composer says how the post will be named and the server stores that choice (`as_profile`). The username shows only while `as_profile` **and** the profile is still public. A learner who makes a profile public later does not name their old posts; one who makes it private hides them all.
- Writing needs a verified email whatever the site's sign-in setting says, no live mute, and `on`.

### 9.2 Threads

- One level: a thread and its replies, 200 replies at most. 20 threads a page by keyset; each shows its first 2 replies, then "Show N more".
- Sort: **Newest** (default) or **Most liked** (`like_count`, then newest).
- Text 2–4,000 characters of Markdown: code blocks with copy, lists, links. In posts: headings are drawn as bold text, callouts as plain quotes, no pictures, visuals or Run button; a link shows its host after the label and has `rel="nofollow ugc noopener noreferrer"`. Control and direction characters are removed before the length is checked.
- Edit until the first report, and never again after it, even when a moderator kept the post (a reporter cannot report twice, so a later edit could not be reported by them); "edited" is shown.
- Delete: the row stays, marked; it leaves the page, or reads "Deleted by its author" while replies remain. Its text is wiped at once, except while a report is open: then moderators keep it until they decide, so that posting abuse and deleting it leaves something to act on. Deleting the account always wipes it.
- Like: once, not your own, can be undone. No dislike.

### 9.3 Spoilers

- One tick, "This gives away a solution". The box ticks itself when the post has a code block, and the author may untick it. A moderator can set it.
- On a problem the **server** withholds the body (`body: null, locked: true`) until the reader has solved the problem or failed it three times, whether or not it has an editorial. The author and staff always get it. After that, and on lessons, the body is sent and covered by a "Show solution" button (`aria-expanded`).

### 9.4 Contest lock

- One helper, `PracticeService.contestLocked(site, problem)`: a running practice contest contains it, **or** `liveContestProblems` does. Kept 5 s. A failed read refuses.
- Used by reading, writing, editing, liking, reporting and staff replies, and by the old comment routes.
- It also replaces `closed` in `#opened`, which today misses proctored contests: hints, doubts, similar problems and peer solutions.
- **The editorial needs its own change.** `#editorialOpen` looks only at the contest the page was opened *from*, so during a contest a learner who opens the problem from the list and fails three times reads the editorial. Pass it `contestLocked`, in `problem()` and in `visual()`; the pictures follow `editorialOpen`.
- Answer: 403 `contest_running`, "Discussion opens again when the contest ends." It does not name the contest.

### 9.5 Limits

| Limit | Value |
|---|---|
| Writing | 5 at once, then one per 20 s; 30 a day; accounts under 24 hours: 5 a day and no links |
| Same text by the same person | refused within 10 minutes; the same `clientKey` returns the first post |
| Links in a post | 3 |
| Phone numbers and email addresses outside code (blocks and `inline`) | refused, `personal_details`: "Leave out phone numbers and email addresses. Anyone here can read this." A phone number: an optional +91, 91 or 0, then ten digits starting 6–9, spaces and dashes allowed, no digit on either side. 1000000007 and 2147483647 must pass: test both |
| Reports | 20 a day; one per post; not your own; not a staff post |
| Reading | 120 a minute per learner |

The daily limits are counted in the database, because the burst limiter is kept per API instance.

### 9.6 Reports and moderation

- Reasons: personal details · rude or hurtful · gives away an answer · spam · something else (note up to 300). Reporting shows "Thanks. A moderator will look."
- **Three** open reports hold a post; **one** is enough for "personal details", because a phone number or an address of someone under 18 does harm in minutes and Keep puts a wrongly held post back. Only reports by accounts at least a day old with a verified email count. "Keep" resolves the open reports, so only later ones count, and nobody can report the same post twice.
- Open reports of a post its author deleted stay in the queue until decided; deciding wipes the text.
- Queue order: personal details first, then most reports, then oldest. The console shows the age of the oldest open report.
- Staff: **Keep**, **Mark as spoiler**, **Hide** (reason, shown to the author on their own post), **Show again**, **Reply** as the team, **Mute** 1, 7 or 30 days (reason, shown when they try to post), **Lift**. Each is audited: `learn.post_kept|spoiler|hidden|shown|replied`, `learn.learner_muted|unmuted`. The audit holds the post's id and the reason, never its text.
- No ban and no notifications in TP2.
- House rules: one config text, at most 600 characters, folded above the composer. Default: "Ask about the idea, not only the answer. Mark solutions as spoilers. Be kind. Leave out phone numbers, emails and anything from a contest that is still running."

---

## 10. API

All under `/practice/:site` or `/practice-admin`; lane A's in `learn-badges-routes.ts`, lane B's in `learn-social-routes.ts`, with `laneGuards` first. Zod schemas in each routes file, `private, no-store` for anything about a learner. LEARNER = signed in (401 otherwise). Errors use the
existing `{error, message}`; new codes: `off`, `read_only`, `contest_running`, `muted` (+ `until`, `reason`), `personal_details`, `age_locked`, `name_taken`, `invalid_name`, `not_reached`, `already_claimed`, `too_late`, `in_use`.
`?textLang=` overlays Hinglish content where it says so.

### 10.1 Learner

| Route | Answer or body |
|---|---|
| `GET /streak` | `{today, current, longest, keptToday, todayKind, week: [{day, state}] ×7, dayOff: {left, perMonth, today: bool, yesterday: {saves: number} \| null}, next: {days, toGo, title} \| null, fixed: {day, note} \| null, newBadges: [{id, title}], reached: {id, days, coins} \| null (the latest milestone), ways: {revision, lesson, quizRight}}`. Reads only: no check-in coin, no plan change. `state`: practised, day_off, missed, open, ahead |
| `POST /streak/freeze` `{day?}` (stays in `prep-routes.ts`) | as today + `yesterday`; 409 `limit_reached`, `already_kept`, `nothing_to_save` |
| `GET /achievements?textLang=` | `{openClaims, tabs: {rewards, leaderboard}, groups: [{id, earned, total, badges: [{id, title, line, art, tone, state: earned\|started\|open\|hand, have, need, unit, earnedAt, reason, isNew}]}], textLanguages}` |
| `POST /achievements/seen` `{ids}` | 204 |
| `GET /rewards?textLang=` | `{open, note, streak: {current, longest}, opensAt, verified, milestones: [{id, days, title, line, coins, badge, item: {title, kind, available} \| null, reachedOn, claimBy, claim: {id, state, at, reason, courier, tracking, needsAddress} \| null}]}` |
| `POST /rewards/:milestone/claim` | 201 claim |
| `PUT /rewards/claims/:id/address` `{name, lines, city, state, pin, phone?, agrees: true}` | 200 claim; 409 unless approved and unsent. The address is never sent back, only `needsAddress: false` |
| `DELETE /rewards/claims/:id` | 200; 409 once sent |
| `GET /board?period=week\|last-week\|month&page=` | `{period, from, to, open, rows: [{rank, name, points, days, you}], next, me: {joined, name, points, days, rank, hidden, hiddenReason}}`; 403 `off` |
| `PUT /board/me` `{name, adult: true, noticeVersion}`, `DELETE /board/me` | 200 `me`; 204 |
| `GET /discussion/:kind/:slug?sort=new\|liked&cursor=` | `kind` problem or lesson. `{state, houseRules, postingAs, canPost: true \| {why, until?, reason?}, threads: [Post & {replies: Post[], moreReplies}], next}` |
| `GET /discussion/posts/:id?cursor=` | one thread with its replies (links from the console and later from My posts) |
| `POST /discussion/:kind/:slug` `{body, spoiler, parentId?, clientKey, asProfile}` | 201 `Post`; `asProfile: true` is stored only if the profile is public at that moment |
| `PATCH`, `DELETE /discussion/posts/:id` | own only |
| `PUT /discussion/posts/:id/like` `{on}` | `{likes, liked}` |
| `POST /discussion/posts/:id/report` `{reason, note?}` | 202 |
| `GET /announcement` | gains `feature: {id, slides} \| null` beside `announcement`; null while the `whatsNew` feature is off |

`Post` = `{id, author: {name, username | null, team: bool}, mine, body: string | null, state: up|deleted|hidden|held, hiddenReason, spoiler, locked, likes, liked, createdAt, editedAt, canEdit}`. `hidden` and `held` are sent to the author only; to others such a
thread root is a placeholder while it has replies, otherwise absent. No learner id leaves the server. In a thread whose root is a placeholder, replies keep their numbers.

Old `GET/POST …/problems/:problem/comments`: same state, lock, name, limit and spoiler rules, answered by the new service. Its flat list has spoiler posts with an empty body and "Open the new site to read this".

### 10.2 Staff

| Route | Permission |
|---|---|
| `GET /practice-admin/engagement/badges`; `POST`; `PUT /:id` (`version`, 409 `stale`); `PUT /order` `{category, ids}` | `engage:manage` |
| `GET, POST, PUT …/engagement/milestones` ; `GET …/milestones/:id/estimate` → `{learners}` | `engage:manage` |
| `GET, POST, PUT /practice-admin/store/items`, `PUT …/items/order` | `engage:manage` (reading: or `exam:read` as now) |
| `GET /practice-admin/engagement/learners/:id` → streak, last 60 days with kind, way and note, badges, milestones, orders (board state and mutes are on lane B's own pages) | `engage:manage` |
| `POST …/learners/:id/streak-day` `{day, to: count\|keep\|remove\|restore, reason}` | `engage:manage` |
| `POST …/learners/:id/badges` `{badgeId, reason}`; `POST …/badges/:badge/take-back` `{reason}` | `engage:manage` |
| `GET /practice-admin/orders?state=&source=&cursor=` (no address, `hasAddress`), `GET /orders/:id` (address, evidence; audited) | `rewards:fulfil` |
| `POST /orders/:id/approve`, `/refuse` `{reason}`, `/sent` `{courier?, tracking?}`, `/tracking`, `/reopen` | `rewards:fulfil` |
| `GET /practice-admin/board/members?q=&cursor=` → board name, learner name, points this week, state; `POST …/:learner/hide` `{reason}`, `/show`, `/rename` (asks for a new name) | `community:moderate` |
| `GET /practice-admin/discussion?view=reported\|held\|all&q=&cursor=`, `GET …/posts/:id` (thread, reports, author's name, posts, mutes), `GET …/summary` → `{open, oldestAt, held}` | `community:moderate` |
| `POST …/posts/:id/keep`, `/hide` `{reason}`, `/show`, `/spoiler` `{on}`, `/reply` `{body}`; `POST …/mutes`, `POST …/mutes/:id/lift` | `community:moderate` |
| `GET/POST /practice-admin/announcements` with `kind`, `slides` | `exam:write` as today |
| `PUT /practice-admin/learn-config` | `org:manage` as today, **and** `engage:manage` (so, two-step sign-in) when the feature `leaderboard` or `discussion` goes from off to on. Turning one off never asks for it |

Old `GET /practice-admin/store/orders` and `…/close` stay one release, now on `rewards:fulfil`. Old `GET/POST/PUT /practice-admin/comments`: `community:moderate`. A learner's queue row for a moderator has the account
name but no email.

### 10.3 `learn_settings.config` keys (no migration)

The switches are the seam's: the screen `achievements` (badges are its first tab, so they need no switch of their own) and the features `streakPanel`, `rewards`, `whatsNew`, `leaderboard`, `discussion`, all off. The numbers and words, one key and one reader each, beside the TP1 ones:

```ts
// lane A
streak:      { lesson: true, revision: true, quizRight: 5 /* 0–50 */, lateDayOff: true }
rewards:     { minAccountDays: 14 /* 0–365 */, addressKeepDays: 30 /* 7–180 */, note: "" /* ≤ 300 */ }
coins.mcq:   2
// lane B
board:       { minMembers: 10 /* 3–1000 */ }
discussion:  { readOnly: false, houseRules: "…" /* ≤ 600 */ }
```

This payload is public, so it never holds stock, learner data or addresses. A key a saved setting lacks reads as its default (`readTP1`), but `learnConfigProblems` refuses a missing `coins` entry: `coins.mcq` must be let through as the default there. A console tab opened before the deploy still cannot save, because it does not list the new screens; it must be reloaded.
Each key is added to `changes()` in `learn-settings.ts`, so the audit says what changed. The points table keeps five quiz questions whatever `quizRight` is, so weeks stay comparable.

---

## 11. Learner screens

Lane A's first step: write **DESIGN-SYSTEM §8b "Engagement (TP2)"** with the parts below, since neither it nor mock-v3 has them; lane B adds the leaderboard and discussion to it. The layout follows TUF-STUDY-DEC §2, §5 and §13; every drawing and word is ours. New kit parts go in `brand/src`:
`BadgeMark` (`badge.tsx`, its own entry, about 20 small SVG glyphs), `Popover` (absolute, non-modal, Escape, outside press, focus back), `WeekStrip`, `MilestonePath` (an `<ol>`).

Common to all: signed out → the existing `SignedOut` card with the way back; offline → the kit's strip, last data stays, buttons that write say "You are offline"; error → `Failed` with retry; loading → a skeleton in the page's shape and "Loading" for screen readers.

### 11.1 Flame and streak panel (rows 3, 69; lane A): `top-streak.tsx`, lazy `streak-pop.tsx`, feature `streakPanel`

- A button, same box as today's link: flame, number, name "Streak: 12 days. Open details". Today kept: filled flame. Not yet: outline flame and "not kept yet today" in the name. A new badge adds a dot and words.
- **Panel** (320 px wide; at 390 and 320 as wide as the page less 16 px each side, under the bar, inside the viewport): "12 days in a row", best 31 · week strip Mon–Sun (tick, snowflake, dash, today ringed; each day named) · one line on what keeps today · "Take today off" with days off left · next milestone with a meter · "See achievements" when that screen is on.
- **Yesterday missed:** "Yesterday is not kept. Use a day off for it and keep your 12 days." with one button, above the rest.
- A staff fix shows once: "Our team fixed 14 December: the site was down that evening."
- It is absolutely placed inside the bar: a `position: fixed` child would be trapped by the bar's `backdrop-filter` (MW §3.2).

| State | Shows |
|---|---|
| Signed out | nothing, and no request |
| `streakPanel` off | today's flame and link, unchanged |
| Loading or failed | nothing in the bar; the page never waits |
| New learner | "0", panel: "Solve one problem or finish one lesson to start a streak" |
| Taking a day off fails | the reason in the panel, the button back |
| Focus screen (workspace) | not drawn, as today |

### 11.2 Achievements: the seam's `LearnAchievements.tsx`, screen id `achievements`, off by default

Addresses `achievements` (= badges), `achievements/badges`, `achievements/rewards`, `achievements/leaderboard`. A tab whose switch is off is absent, and its address opens the first tab that is on. Each tab is its own lazy chunk and reads its data only when opened.

**Badges** (lane A). Above, "5 badges earned". 1440: four long group cards, each with its count, one line, a row of stamps (72 px) and, at the right, the next one to earn, dashed, with a meter. 390: cards stacked, stamps in a 3-column grid. 320: 2 columns. A stamp opens a small dialog: title, line, when earned or how far, and the reason if staff gave it. "New" marks go once seen.
- First time: "Your first badge is one solved problem away" with a button to Practice. Group with none: "Not started yet" and the first badge's rule. The language switch appears only when some shown badge has Hinglish.

**Rewards** (lane A). The fraud line with an "About rewards" link, then the streak path (`<ol>`): stops on alternate sides of a line that turns between them at 1440, a straight list with the line at its left at 390 and 320. Reached stops in full ink, later ones quiet with a small lock, a gift mark only where staff added an item. Each stop: days, reward in words ("250 coins"), state (Reached 12 Dec / 4 days to go / Reached before milestones began), and the claim's state and button.
- No milestone on: "Rewards open here when the site adds them." No item: coins and badges only, with no drawing of a locked prize.
- Claim: confirm dialog ("We check your streak, then ask where to send it"). Address: dialog (full screen at 390 and 320), errors at the field, typed text kept on failure and never stored on the device.
- Account too new, email not verified, sold out, time over: said in words where the button would be.
- `rewards` off: no tab, and no new claims. A learner with an open claim (`openClaims`) still gets the tab with that claim only, and its routes still answer, so an approved parcel can get its address.

**Leaderboard** (lane B, `LearnLeaderboard.tsx`). Period control (This week / Last week / This month), "How points work" fold. At 1440 the top three as a flat three-step block at the left (first in the middle, initials of the board name, rank, points; ties share a step) and the table rank · name · points · days at its right from the fourth row, 25 a page; at 390 and 320 the three as rows, then rank and name on one line, points and days under it. Fewer than three ranked: the table only. **Your row is always pinned** below the table, "–" when unranked, with one line saying what gets you on.
- Not joined: a card with the notice of §8.3, the name field (empty), the 18+ box, "Join". The table is still visible. Joined: "You appear as Night Owl", Rename, Leave (confirm; "Your name and points are deleted now").
- Below `minMembers`: the note and only the own row. Hidden by staff: "Your name is hidden: <reason>", with Rename. `age_locked`: "Learners under 18 cannot join the leaderboard." Off: no tab.

### 11.3 Next goal card (lane A): the seam's `milestone-card.tsx`, in home's side column

Only when `achievements` is on. One line for the nearest milestone, one for the nearest badge, each with a meter and a link. Nothing while loading or on failure. Default launch screens do not change.

### 11.4 "What's new" window (row 5; lane A): the seam's `whats-new.tsx` in `ShellSlot`, feature `whatsNew`

- Centre dialog, 32 rem, no blur; at 390 and 320 full width at the bottom, scrolling inside. Label "What's new", our drawing, title, up to 3 short sentences, page dots with "1 of 3" for a screen reader, Back / Next / Done, close always there. One page: Done only.
- Opens once the page is idle, once per page load, never over another dialog, never on a focus, sign-in, onboarding or contest page. The "shown" flag is outside the component, since the shell's slots remount on a move. It reads the banner's announcement query, not one of its own.
- Any way of closing dismisses it on the device and, signed in, on the server. A missing drawing leaves the words. No loading or error state: nothing is shown.

### 11.5 Discussion (row 42; lane B): the seam's `discussion.tsx` + `learn-social.css`

- **Workspace:** a "Discussion" tab after Solutions. Six tabs do not fit in 300 px: the strip scrolls the chosen tab into view and fades at the hidden edge. `?tab=discussion&post=<id>` opens and focuses a post.
- **Lesson:** the seam's `LessonEndSlot`, outside the paper element (or "% read" and "On this page" would count it). It loads when near the screen.
- **Editorial page:** one link, "Discuss this problem".
- Order: house rules (folded), composer, sort, threads. The composer says how the post will be named: "You post as Learner. Your name is not shown." or "You post as asha-k, because your profile is public." It has Write / Preview, the spoiler tick, a counter from 3,500, and a draft kept on the device per page.
- Buttons per post: Like, Reply, More (Edit, Delete, Report). Focus returns to the new post, the button or the list; results are announced with `role="status"`.

| State | Shows |
|---|---|
| Off | no tab, no section |
| Read only | threads; "New posts are closed for now" |
| Signed out | "Sign in to read and join the discussion" |
| Empty | "No questions yet. Ask the first one." No zero counts |
| Contest running | "Discussion opens again when the contest ends" |
| Spoiler, locked | "This post has a solution. Solve the problem, or try it three times, to read it." |
| Muted | "You cannot post until 30 December: <reason>" |
| Not verified | "Confirm your email to post", with Resend |
| Own post held or hidden | the post, marked "Waiting for a moderator" or "Hidden: <reason>" |
| Post failed | the text stays, the reason, "Try again" with the same key |

---

## 12. Console screens

12.1–12.4, 12.6 and 12.9 are lane A's; 12.5, 12.7 and 12.10 lane B's; 12.8 each its own card.

All lazy chunks; words in ordinary English; `Gate` and `TwoStepBanner` on writes, with the seam's "to do this" two-step messages. States on each: loading rows, empty, failed with retry, someone else saved (409), needs two-step, needs a confirmed address, not allowed. At 390 a list and its editor show one at a time (the `Catalog.tsx` way); at 320 tables become labelled cards.

| # | Page | Where | What it does |
|---|---|---|---|
| 12.1 | **Rewards** (`Rewards.tsx`) | Commerce → Rewards | Tab *Milestones*: path list, on/off, editor with English/Hinglish, coins, badge, item, days to claim; the "About N learners" line before switching on; fixed fields explained once reached. Tab *Items*: all store items with edit, order, stock, "Milestone only" (no price); empty text: "No items yet. Add one when you have something to give." |
| 12.2 | **Orders** (`Orders.tsx`) | Commerce → Orders | One queue: To check / To send / Sent / Closed; source filter; 50 a page. A row opens a drawer with the evidence (§7.3) and Approve / Refuse / Mark sent (courier, tracking). The address is behind "Show address", with "Opening it is recorded". An approved order with no address says "Waiting for the learner's address" |
| 12.3 | **Coin store** | Commerce → Coin store | Keeps coin prices; its orders section becomes a link to Orders |
| 12.4 | **Badges** (`Badges.tsx`) | Community → Badges | Four groups; stamp preview in both themes; rule picker as a form, never JSON; English/Hinglish with a "Hinglish missing" mark; holders count; order by Alt+arrows and buttons; on/off |
| 12.5 | **Leaderboard** (`Leaderboard.tsx`) | Community → Leaderboard | State and a link to the switch; members with board name, account name, points; Hide with a reason, Show, Ask for a new name |
| 12.6 | **Learner drawer** (`LearnerEngagement.tsx`, lane A) | Learners → a row | Streak and best, 60-day strip with ways, "Fix a day", badges with Give / Take back, milestones, orders (state only). Read by `engage:manage` only |
| 12.7 | **Discussion** (`DiscussionAdmin.tsx`) | Community → Discussion | Tabs Reported / Held / All / Muted; search by text or author; the card shows the post as plain text, thread title, reports, age; actions of §9.6; "Open in Learn". Replaces the list in `Practice.tsx` |
| 12.8 | **Learn settings** | Site settings | The seam's Features list has the switches; each lane adds a card for its numbers and words of §10.3. Turning the leaderboard or discussion on opens a confirm: "Learners will see each other's board names. Turn this on only after the review for learners under 18." Turning it off asks nothing |
| 12.9 | **Announcements** | Site settings | Kind: a line, or a "What's new" window: 1–3 pages, drawing picker, preview |
| 12.10 | Home | Home | For a moderator or owner while discussion is on: "3 reports waiting, oldest 2 days" |

---

## 13. Roles and permissions

The seam has `community:moderate`, `rewards:fulfil` and `support:manage` (its `LEARN_DESK` list: people only, two-step sign-in, confirmed address). TP2 needs one more, **`engage:manage`**, in the same list: one line in the seam, by the coordinator.

| | owner | author | recruiter | **finance** | **moderator** | others, API keys |
|---|---|---|---|---|---|---|
| `engage:manage` | ✓ | | | | | |
| `rewards:fulfil` | ✓ | | | ✓ | | |
| `community:moderate` | ✓ | | | | ✓ | |
| Hide a comment, before TP2 | ✓ | ✓ | ✓ (by accident) | | | author, recruiter keys |
| Experience flags and stories, peer solutions | as before | as before | as before | | ✓ | as before |

- `finance` and `moderator` have **no** other permission: no `exam:read`, `content:read` or `attempt:read`. Titles they need come with the queue rows.
- The database accepts the three new roles only once 0101 has run: a staff member cannot be given one before.
- **`author` and `recruiter` lose hiding and answering comments** (MD D9), and **the owner now needs two-step sign-in** to change store items and orders. The PR says both.
- Neither role may be an API key (`ApiKeyRole` excludes them; `api_keys_role_check` unchanged).
- Console: `tabAllowed` and the group rule in `App.tsx:507` ask "does this person see any tab in the group", not `content:read`. The landing page is their first page. Tested with real sign-ins, because stubs of `can` hide this fault.

## 14. Abuse cases

| Way | Answer |
|---|---|
| Resend the same accepted code daily | only a first solve or a 7-day revision counts, and a revision 3 times for one problem (§5.2) |
| Script "lesson done" | first time only, inside the daily cap. The hole is module and track coins, outside the cap: a module's are paid once 30 minutes have passed since its first item was done, a track's once its items were done on 7 different days; both are looked at again on the next solve or lesson, so an honest learner loses nothing. No reading-speed check: it would punish people who tick off what they read offline |
| Guess an MCQ | pays only when the first try is right (no earlier submission of it), 2 coins; the streak needs 5 right in a day |
| Read the editorial, then submit | still counts as a solve, but `solve_after_solution` half coins now also apply once the editorial was opened by failed tries; full points on the board stay (accepted risk while nothing real hangs on points) |
| Many accounts for one prize | verified email, 14 days, staff check; the order drawer flags another order to the same PIN code and name while its address is still kept |
| Two claims at once, or the last item twice | one transaction with row locks, plus the unique index |
| Take back a claim while staff send it | each move names the state it leaves (§7.3) |
| Leave and join the board again to lose a moderator's hide | the row stays, without the name (§8.3) |
| Post abuse, then delete it | the text stays for moderators while a report is open (§9.2) |
| Get a post kept, then edit it | no edit after the first report |
| Staff favour a friend | every give, fix and approval has a name, a reason and an audit row; a person cannot approve an order of a learner account with their own email |
| Race past the daily coin cap | the sum of the day and the award become one transaction under the learner's lock (two today; small existing gap) |
| Rude or false board name | name checks, reserved words, Moderator hide |
| Three friends hide someone's post | only verified accounts of a day or more count; Keep stops the same reports |
| Post a solution to get round the editorial | spoiler body withheld by the server; "gives away an answer" report |
| Answers during a contest | the lock of §9.4 on every route, old and new |
| Learn who someone is | no ids, no account names, numbering per thread, shared ranks, no last-active time |
| Script in a post, or a disguised link | React elements only, link host shown, control and direction characters removed |
| Client clock moved | never used |

---

## 15. How it is cut

`tp-all.js` builds TP2 as two lanes at the same time, beside six others, from one seam. Each lane works in its own worktree and branch (`claude/tp-lane-a`, `claude/tp-lane-b`), pushes after every slice, and gets one combined review and one round of fixes.

| | Lane A | Lane B |
|---|---|---|
| Rows | 3, 5, 69, 70, 71 | 42, 72, and the names closed on the old boards |
| Migration | 0101 | 0102 |
| Order inside | A1 streak → A2 badges → A3 milestones and orders → A4 learner screens → A5 console | B1 names closed and the contest lock → B2 leaderboard → B3 discussion API → B4 moderation → B5 learner screens |
| Shared files, small edits | `prep.ts` (`#milestones`, `#pay`, `#streak`, `freeze`, `digest`, `setPotd`), `prep-store.ts` (coins, freezes), store part of `prep-community*.ts`, `learn-announcement*.ts`, `top-streak.tsx` | `practice.ts` (boards, comments, `#editorialOpen`, `#opened`), `practice-store.ts` (comments, `eraseLearner`), people part of `prep-community.ts`, `brand/src/markdown.tsx` |

**B1 should reach `main` first, as a small PR of its own.** It closes faults that are live now (real names on open boards, answers readable during a contest) and needs no migration, no seam and no owner's switch, only the owner's knowledge of O3. Waiting for eight lanes to merge would leave them open for weeks. The stored names are overwritten later, by 0102; until then the service does not send them.

**Where other lanes touch the same thing**

| Lane | What | Rule |
|---|---|---|
| C (planner) | `freeze` also moves the plan's tasks; "lighter day" | A changes the streak half of `freeze`, C the plan half. For `yesterday`, no task moves |
| D (My Space, profile) | "My posts", the public profile, heatmap | D reads posts through a `postsOf(orgId, learnerId, cursor)` B offers on `LearnSocial`, and the streak and badges through A's service, never the tables. The consent words for a public profile must then name everything it shows: posts, listed solutions, contest places, streak and badges (today's name only title, rating, solved and achievements) |
| E (account, help) | the learner's download, the Support role | E calls `readLearnerData`; A and B fill their `read`. The `support` role's database check is in 0101: E does not write it again |
| F (contests) | rating, contest badges, `#rateEnded`, the practice contest list | F owns that code; A calls the method; the badge rules `contests`, `contest_rank`, `rating` read `prep_ratings`, which F keeps |
| G (aptitude) | quizzes | nothing in TP2 counts a module quiz until it stores first right answers |
| H (public pages) | referral coins | paid with a rule name added to `MILESTONES` or under the cap: F's and H's names go in that one list |

If time is short, cut in this order: most-liked sort, "What's new" preview, the next goal card, discussion on lessons. Never cut the contest lock, names, erasure, reports or the permissions.

---

## 16. The seam: what it gives, what it must change

It gives (read in its uncommitted worktree, 23 Dec): empty `learn-badges*` and `learn-social*` files in core, store and api, registered in `learn-lanes.ts`; `laneGuards`; `onStep` and an hourly `sweep`; `learnerDataParts`; the screen `achievements` and the features of §10.3; web files `LearnAchievements.tsx`, `LearnLeaderboard.tsx`, `discussion.tsx`, `milestone-card.tsx`, `whats-new.tsx`, `api-badges.ts`, `api-social.ts`, fixtures and css; the three desk permissions.

**Coordinator's answer (23 Dec, the seam was already being built; this overrides the boxes below if the seam lacks them):**

- Lane A alone adds `engage:manage` to `LEARN_DESK` as its first commit. Lane B uses `org:manage` nowhere new: if it needs `engage:manage` it adds the exact same line in the same place.
- Both lanes create the same new file, `packages/core/src/learn-revision.ts`, byte for byte as below (plus the line `export * from "./learn-revision.js";` at the end of core's index), so the two branches merge cleanly. Lane A writes its tests.

```ts
/** Days that must pass before solving the same problem again counts as revision. */
export const REVISION_GAP_DAYS = 7;
/** How many times one problem can count as revision. */
export const REVISION_MAX = 3;

/** Whether an accepted answer at `at` counts as revision, given the times (ISO) of the same learner's earlier accepted answers to that problem. */
export function revisionCounts(acceptedBefore: readonly string[], at: string): boolean {
  const gap = REVISION_GAP_DAYS * 86_400_000;
  const times = acceptedBefore.map((t) => Date.parse(t)).sort((a, b) => a - b);
  const last = times.at(-1);
  if (last === undefined || Date.parse(at) - last < gap) return false;
  let counted = 0;
  for (let i = 1; i < times.length; i += 1) if (times[i]! - times[i - 1]! >= gap) counted += 1;
  return counted < REVISION_MAX;
}
```
- Lane B: make the first slice (§18: closing names on the open boards and comments, answers during live contests) its own first commits, so the coordinator can ship them ahead of the rest.

**Asked of the coordinator before the lanes start:**

- [ ] `engage:manage` in `LEARN_DESK` (§13).
- [ ] One pure function in core for both lanes, `revisionCounts(acceptedBefore: readonly string[], at: string): boolean` (last one at least 7 days ago, fewer than 3 such gaps so far), so the streak and the points cannot disagree.
- [ ] Hire's later migrations keep `finance`, `moderator` and `support` when they rewrite `staff_users_role_check` (one line in HIRE-HANDOFF).

**About the hook and the sweep:**

- `onStep` runs before the answer is sent, and is not in the submission's transaction: it must be cheap and safe to run twice. Milestone coins are paid there, so they are no longer in the answer's `reward`; Learn shows them from `GET /streak`.
- `sweep` runs hourly in **every** API process (`main.ts`, the retention timer), whatever its comment says. So each step must be safe when two run at once: `ensure` checks for the row again under the learner's lock, awards use `ON CONFLICT`, blanking an address twice changes nothing.
- **Do not use `advisoryExclusive`** for it: it has one fixed key, the proctored contests' clock, and a sweep of minutes would stop contests from starting and ending on time.
- Lane A's sweep: learners without a streak row; missed days of the last two days; changed badges and the contest and experience badges; old addresses; erased learners with rows left. Each step caught by itself and limited in time. `ENGAGE_WORKER=off` skips it.

---

## 17. Lane A: streak, badges, rewards, "What's new"

**New files beside the seam's:** core `learn-badges-defaults.ts` (24 badges, 8 milestones); api `learn-streak.ts`, `learn-rewards.ts`, `learn-streak-cli.ts`; web `streak-pop.tsx`, `achievements-badges.tsx`, `achievements-rewards.tsx`; brand `badge.tsx` (`BadgeMark`), `popover.tsx`, `week-strip.tsx`, `milestone-path.tsx`; console `Rewards.tsx`, `Orders.tsx`, `Badges.tsx`, `LearnerEngagement.tsx`.

- [ ] **A1 streak.** 0101 with its test. Failing test first for the 0-coin module (MS §6.1), then `#pay` returns nothing at 0 or less and becomes one transaction under the learner's lock. `streakOf`, `ensure`, `record`, `repair`; readers of §5.1 use the summary (`practice.ts` `progress()` through a function set in `assemble.ts`); way rules; `GET /streak` in one or two small queries; day off for yesterday; `coins.mcq` and the first try; module and track waits (§14). `ACTIVITY` in `prep-engage-store.ts` leaves out coins nobody earned by doing: `milestone`, `contest_rank`, `store_refund`, `grant`.
- [ ] **A2 badges.** Defaults seeded per organisation (`ensureDefaults`, once per process, `ON CONFLICT DO NOTHING`), facts by trigger, awards, seen, give, take back, order; the sweep.
- [ ] **A3 milestones and orders.** Milestones in `record`; in the same commit the `COINS.streak` ladder leaves `#milestones`, so no streak is paid twice or not at all. Claim to sent on `prep_store_orders` (§7.3); `plus` and `coupon` give themselves; no 0-coin ledger rows; queue with keyset pages, evidence, address reading audited, retention. Store items: edit, order, Hinglish, milestone only.
- [ ] **A4 learner screens.** §11.1–11.4 with every state. With `streakPanel` on, the flame reads `GET /streak`, not `GET /home`; a visitor makes no request.
- [ ] **A5 console.** §12.1–12.4, 12.6, 12.9; `CoinStore` out of `Practice-*.js` (18.1 of 18.5 KB).

**Tests:** migration on a new database, on one at 0100, and on one with 0106 (and 0107) applied; every CHECK refuses its bad row, a rule with no `type` included; row-level security (own rows only, no writes by a learner); an older API's writes still work (a day off, an order close). `streakOf` tables (day off, removed, staff days, gaps, month and year ends). Old rule up to the backfill day, new rule after; 400+ days of history; an answer sent at 23:59 and judged at 00:01 counts for the first day, live and in `repair`; seven solved problems sent in turn stop keeping a streak; two requests at once give one day and one payment; two days off at once stay inside the month; a throwing step leaves the submission saved; `/home`, `/progress`, digest and `/u/:name` agree on one learner; unpublishing a problem keeps the badge; revoked stays revoked; backfill twice changes nothing; repair keeps staff days; a shipped milestone's coins can still be changed after the backfill; the four files named in MS §5 updated. The state table of §7.3 with every refused move and "take back" against "sent" at once; the last item claimed by two; a claim beside a coin purchase of the same item does not use up its limit; stock back on cancel and on erase; address and tracking absent from lists, audit, logs and blanked at 30 days, not at 29 (fixed clock); a Finance sign-in end to end, refused everywhere else.
**e2e `achievements.spec.ts`:** staff add a digital item and a milestone → a learner with that streak claims → Finance approves and sends → the learner sees "Sent". `learn-practice.spec.ts:124` and `search.test.tsx:193` updated.
**Visual (registered, no PNG):** badges, rewards, streak panel, "What's new", console rewards, orders, badges, drawer; 1440 and 390, both themes.
**Done:** one streak everywhere; badges stored with dates; a real item can be added, claimed, checked, sent and forgotten without code; with nothing added, nothing real is offered.

## 18. Lane B: names, leaderboard, discussion

**New files beside the seam's:** api `learn-board.ts`, `learn-discussion.ts`; store `learn-discussion-store.ts`; console `Leaderboard.tsx`, `DiscussionAdmin.tsx`.

- [ ] **B1 names closed, pushable by itself.** §8.4 and `contestLocked`, applied at once to the existing comment routes, `#opened` and `#editorialOpen`; `shownAs(orgId, learnerIds)` returns public usernames and has no account name in its type; peer solutions say "Learner" otherwise. A comment by a learner always says "Learner" until 0102 adds `as_profile`, and those written before it always will: nobody was asked.
- [ ] **B2 leaderboard.** 0102 with its test. Members, points by day, join, leave, rename, hide; board SQL with `rank()`; 60 s cache and its drops; tab and console page with every state.
- [ ] **B3 discussion API.** Reads by keyset with placeholders and numbering; writes with limits, cleaning, keys, locks, mutes; likes with counts; edit and delete; reports and hold. Old comment routes answered by the new service.
- [ ] **B4 moderation.** Pages and actions with reason and audit; experience flags, stories and peer-solution hiding also accept `community:moderate` (A works in the store part of `prep-community-routes.ts` at the same time: touch only those routes); the Home line.
- [ ] **B5 learner screens.** §11.5 with its whole state table; draft and same-key retry; deep link; six tabs at 300 px; `brand/src/markdown.tsx` additive props `userText`, `linkRel` (no syntax changes, so the copy in `content-markdown.ts` is not affected).

**Tests:** ML §10's list; a name sweep: seed five learners with odd names, call every learner route signed out and as another learner, and assert none of the names is in any answer; the same after one of them makes a profile public: their earlier posts still say "Learner"; ties share a rank; week edges at midnight IST on Monday; cap; leaving deletes the points; hidden, left and joined again is still hidden; `minMembers` 9 and 10; off refuses with `learn_full=1`; under-18 registration refused, and one made after joining takes the learner off; `EXPLAIN` notes with 1,000 members.
MD §11's must-have list; plus: a locked spoiler's text is nowhere in the JSON, reply previews and the old route included; numbering is stable when a post is deleted; a held post is seen by its author only; one personal-details report holds; a reported post cannot be edited, and deleted while reported is still readable to a moderator until decided, but gone with the account; double press gives one post; 1000000007 passes and a mobile number does not; the lock for practice and proctored contests on every verb, and the editorial in both; the mute message; the 501st thread is reachable; recruiter, author and API keys refused; Moderator sign-in end to end; "% read" unchanged by posts; exam and contest Markdown unchanged.
**e2e `community.spec.ts`:** with the switches on, join the board, post, spoil, report, hold, keep, hide, mute, lift. `practice.spec.ts` no longer ends on the open leaderboard.
**Visual (registered, no PNG):** leaderboard tab, discussion in the workspace and on a lesson, console leaderboard and discussion; old-app shots that change.
**Done:** done-criterion 4 holds with default settings, and both features work when a test turns them on.

---

## 19. Integration, staging, rollback

The coordinator merges the lanes into `claude/tp-int` (LEARN-HANDOFF), regenerates `docs/openapi.json`, settles `bundle-budget.json`, runs the full checks. A before B: they do not depend on each other, but the role check comes with 0101. After both: `revisionCounts` used once, one lock order, the name sweep run again over **every** lane's routes (D and F add new ones).

**Tracker and docs (same PR):** TUF-PARITY-PLAN §2 rows and its migration table (0106 is contest classroom, 0107 is speed); PREP-TRACKER rows, counts, "Faisle" (§2 here) and "Ruka hua kaam" (§3 here); ADMIN-PANEL §1 (which roles now exist).

**Before the first staging deploy:** a copy of the database; the migration tests against staging's schema; count `practice_comments` rows of learners (their stored names are overwritten and cannot be recovered; that is the purpose).

**On staging** (the API first, then the pages; a console tab opened before must be reloaded)
1. 0101 and 0102 applied; `/health` green.
2. `learn-streak-cli backfill --dry-run`, then let the sweep run; compare 10 learners' streaks with `/home` before the deploy: `current` equal (higher only past 400 days), `longest` equal or higher.
3. Signed out: `/leaderboard`, `/coins/leaders`, `/rating`, a contest and comments show no name.
4. Solve a new problem, resend it, finish a lesson, take a day off: `GET /streak`, `/home` and `/progress` agree each time.
5. Make a Finance and a Moderator account with two-step sign-in; each sees only their pages.
6. On the test site only: every TP2 switch on; one digital item, one milestone; the full claim; post, spoiler, report, keep, hide, mute.
7. Delete the test account: no row left in the tables of §4 but its orders (no address, no tracking) and its posts (no text).
8. Switch leaderboard and discussion **off** again; check 403 with `?learn_full=1`.
9. Phone check at 390 and 320, screen reader pass on the panel, the address form and the composer.

**Rollback.** Migrations only add, and widen checks, so the previous API runs on the new schema; nothing is rolled back in the database.

| Fault | Do |
|---|---|
| One feature misbehaves | its switch off; no deploy |
| The sweep loads the database | `ENGAGE_WORKER=off`, restart |
| The release must go back | The previous API **opens the boards with real names again** and shows every comment, spoilers and lesson posts included, to visitors: close `/leaderboard`, `/coins/leaders`, `/rating` and `…/comments` at the proxy first (B1 in a release of its own avoids the first). Turn "What's new" windows off (the old API would show one as a plain line). Do not close milestone orders in the old console (cancelling one asks for a 0-coin refund, which the ledger refuses; nothing is damaged). Finance and Moderator accounts cannot do anything there: disable them. After going forward again: `learn-streak-cli repair --since <day>`; the sweep clears accounts erased meanwhile |
| Wrong streaks for many | fix, then `repair --since`; staff-set days are kept |

**Watch for a week:** submissions failing with a 5xx, "a learner's step was not counted" log lines, `GET /streak` and submission time, orders older than 3 days, the oldest open report.

## 20. Out of scope

Class or college boards, all-time and per-friend boards · public (signed-out) leaderboard or discussion · bans, a second person's approval, automatic moderation · notifications and a bell · My posts and the profile page (TP4) · site-wide questions and study groups · uploaded badge pictures (P28) · buying or earning days off · leagues, levels or XP · badges in the mobile app · changing the check-in coin (still paid by `/home` only) · tuning points in the console · retiring the old practice app.
