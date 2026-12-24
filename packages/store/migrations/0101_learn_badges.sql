-- Streak days, badges, milestones and rewards, the "What's new" window, and Learn's three desk roles
-- (TUF-PARITY-PLAN §4 TP2; docs/learn/launch/tp2/TP2-PLAN.md §4.1). Uses nothing of 0106 or later: this file runs after
-- them where they are applied and before them on a new database.
--
-- The built-in badges and milestones are not inserted here: the API adds them for each organisation (core
-- learn-badges-defaults.ts, ON CONFLICT DO NOTHING), so a new organisation gets them too. Nothing is backfilled here
-- either: a learner's past days are worked out on first need and by the hourly sweep (api learn-streak.ts).
--
-- Locks: staff_users, prep_store_items, prep_store_orders and prep_freezes are held ACCESS EXCLUSIVE for quick column
-- and check changes (small tables); the new foreign keys lock organisations and learners SHARE ROW EXCLUSIVE.
SET LOCAL lock_timeout = '5s';

-- --- roles ---------------------------------------------------------------------------------------------------------
-- The same statement in 0101, 0102 and 0104: running it again changes nothing (docs/learn/launch/tp-all/SEAM.md §3).
ALTER TABLE staff_users DROP CONSTRAINT IF EXISTS staff_users_role_check;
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
  -- The best thing done that day. 'history': from before this table.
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

-- The summary of those days, rewritten under the learner's lock whenever one changes. No row: not worked out yet.
CREATE TABLE learn_streaks (
  org_id          text        NOT NULL REFERENCES organisations (id),
  learner_id      text        NOT NULL REFERENCES learners (id),
  -- The run ending on last_kept_on. It is alive while last_kept_on is today or yesterday; readers check that.
  current         integer     NOT NULL DEFAULT 0 CHECK (current >= 0),
  longest         integer     NOT NULL DEFAULT 0 CHECK (longest >= current),
  last_kept_on    date,
  -- When the days before it were worked out, by the old, wider rule. After this day the new rule holds.
  backfilled_at   timestamptz NOT NULL,
  updated_at      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id)
);
CREATE INDEX learn_streaks_alive_idx ON learn_streaks (org_id, last_kept_on, current);

-- A day off taken from the ones a milestone gave, not from the month's own.
ALTER TABLE prep_freezes ADD COLUMN extra boolean NOT NULL DEFAULT false;

-- When a day got the problem it has: one set after a learner solved it was not that day's problem then, so it earns no
-- badge. Null: set before this migration, taken as it stands.
ALTER TABLE prep_potd ADD COLUMN set_at timestamptz;
ALTER TABLE prep_potd ALTER COLUMN set_at SET DEFAULT now();

-- What keeps a day and how rewards are claimed: one row per site, written in the console; none: the defaults (core
-- learn-badges.ts, DEFAULT_ENGAGE_RULES).
CREATE TABLE learn_engage_rules (
  org_id     text        PRIMARY KEY REFERENCES organisations (id),
  rules      jsonb       NOT NULL CHECK (jsonb_typeof(rules) = 'object' AND octet_length(rules::text) <= 4096),
  version    integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- --- badges --------------------------------------------------------------------------------------------------------
CREATE TABLE learn_badges (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (id ~ '^[a-z0-9][a-z0-9-]{0,39}$'),
  builtin       boolean     NOT NULL DEFAULT false,
  category      text        NOT NULL CHECK (category IN ('consistency', 'solving', 'courses', 'taking-part')),
  position      integer     NOT NULL CHECK (position >= 0),
  -- {"type": "streak", "days": 21}: core learn-badges.ts checks each type. `?` first: without it a rule with no type
  -- makes the check NULL, which passes.
  rule          jsonb       NOT NULL CHECK (jsonb_typeof(rule) = 'object' AND rule ? 'type' AND jsonb_typeof(rule -> 'type') = 'string' AND octet_length(rule::text) <= 2048),
  -- English; {"hi-Latn": {"title", "line"}} in translations.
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
         THEN (translations - 'hi-Latn') = '{}'::jsonb AND length(translations::text) <= 4000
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
  CHECK ((source = 'staff') = (given_by IS NOT NULL) AND (source = 'staff') = (reason IS NOT NULL)),
  CHECK ((revoked_at IS NULL) = (revoked_by IS NULL) AND (revoked_at IS NULL) = (revoke_reason IS NULL))
);
CREATE INDEX learn_badge_awards_badge_idx ON learn_badge_awards (org_id, badge_id) WHERE revoked_at IS NULL;

-- --- reward items (the coin store's, 0021, 0042) ----------------------------------------------------------------------
-- An item given only by a milestone has no price and is never on sale, so the coin store does not list it.
ALTER TABLE prep_store_items DROP CONSTRAINT IF EXISTS prep_store_items_price_coins_check;
ALTER TABLE prep_store_items
  ADD COLUMN translations jsonb NOT NULL DEFAULT '{}' CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - 'hi-Latn') = '{}'::jsonb AND length(translations::text) <= 8000
         ELSE false END),
  ADD COLUMN version      integer NOT NULL DEFAULT 1 CHECK (version >= 1),
  -- Staff's order in the coin store; the same for all until they set one, and then by price.
  ADD COLUMN position     integer NOT NULL DEFAULT 0 CHECK (position >= 0),
  ADD CONSTRAINT prep_store_items_price_coins_check CHECK (price_coins BETWEEN 0 AND 10000000 AND (price_coins > 0 OR NOT active));

-- --- milestones ----------------------------------------------------------------------------------------------------
CREATE TABLE learn_milestones (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (id ~ '^[a-z0-9][a-z0-9-]{0,39}$'),
  builtin       boolean     NOT NULL DEFAULT false,
  -- Days in one unbroken streak. Two milestones may share a day count (coins at one, an item at the other).
  days          integer     NOT NULL CHECK (days BETWEEN 2 AND 3650),
  title         text        NOT NULL CHECK (length(title) BETWEEN 1 AND 60),
  line          text        NOT NULL DEFAULT '' CHECK (length(line) <= 200),
  translations  jsonb       NOT NULL DEFAULT '{}',
  coins         integer     NOT NULL DEFAULT 0 CHECK (coins BETWEEN 0 AND 100000),
  -- Days off added to the month's own, kept until used.
  days_off      integer     NOT NULL DEFAULT 0 CHECK (days_off BETWEEN 0 AND 10),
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
  CHECK (coins > 0 OR days_off > 0 OR badge_id IS NOT NULL OR item_id IS NOT NULL),
  CHECK (claim_days IS NULL OR item_id IS NOT NULL),
  CONSTRAINT learn_milestones_translations_ok CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - 'hi-Latn') = '{}'::jsonb AND length(translations::text) <= 4000
         ELSE false END)
);
CREATE INDEX learn_milestones_days_idx ON learn_milestones (org_id, days);

-- Reached once in a lifetime. 'history': the learner had already passed it when this began, so it pays nothing now.
CREATE TABLE learn_milestones_reached (
  org_id        text        NOT NULL REFERENCES organisations (id),
  learner_id    text        NOT NULL REFERENCES learners (id),
  milestone_id  text        NOT NULL,
  reached_on    date        NOT NULL,
  source        text        NOT NULL CHECK (source IN ('streak', 'history')),
  coins_paid    integer     NOT NULL DEFAULT 0 CHECK (coins_paid >= 0),
  days_off_paid integer     NOT NULL DEFAULT 0 CHECK (days_off_paid >= 0),
  created_at    timestamptz NOT NULL DEFAULT now(),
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
-- A window of one to three pages, shown once to each learner. A table of its own, not another kind of announcement
-- (0098): an API from before this file would show such a row as a plain line.
CREATE TABLE learn_whats_new (
  org_id      text        NOT NULL REFERENCES organisations (id),
  id          text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  -- Staff's own name for it.
  name        text        NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  -- [{"title", "body", "art"}], 1 to 3, in English (the platform's own words).
  slides      jsonb       NOT NULL CHECK (
    CASE WHEN jsonb_typeof(slides) = 'array' THEN jsonb_array_length(slides) BETWEEN 1 AND 3 AND octet_length(slides::text) <= 8192 ELSE false END),
  audience    text        NOT NULL CHECK (audience IN ('all', 'signed_in')),
  starts_at   timestamptz,
  ends_at     timestamptz CHECK (ends_at IS NULL OR starts_at IS NULL OR ends_at > starts_at),
  enabled     boolean     NOT NULL DEFAULT false,
  version     integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by  text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id)
);
CREATE TABLE learn_whats_new_seen (
  org_id     text        NOT NULL,
  window_id  text        NOT NULL,
  learner_id text        NOT NULL REFERENCES learners (id),
  seen_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, window_id),
  FOREIGN KEY (org_id, window_id) REFERENCES learn_whats_new (org_id, id) ON DELETE CASCADE
);
CREATE INDEX learn_whats_new_seen_window_idx ON learn_whats_new_seen (org_id, window_id);

-- --- who reads and writes --------------------------------------------------------------------------------------------------
-- DELETE on a learner's rows: an erased account (store learn-badges-store.ts), and a day a repair leaves empty.
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_streak_days, learn_streaks, learn_badge_awards, learn_milestones_reached, learn_whats_new, learn_whats_new_seen TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE ON learn_badges, learn_milestones, learn_engage_rules TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_streak_days', 'learn_streaks', 'learn_engage_rules', 'learn_badges', 'learn_badge_awards', 'learn_milestones', 'learn_milestones_reached',
                           'learn_whats_new', 'learn_whats_new_seen']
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
  FOREACH t IN ARRAY ARRAY['learn_streak_days', 'learn_streaks', 'learn_badge_awards', 'learn_milestones_reached', 'learn_whats_new_seen']
  LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
  CREATE POLICY learn_badges_learner ON learn_badges FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner' AND enabled);
  CREATE POLICY learn_milestones_learner ON learn_milestones FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner' AND enabled);
END $$;
