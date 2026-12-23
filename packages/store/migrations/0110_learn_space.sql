-- My Space, profile, companies and interview experiences in Learn (TUF-PARITY-PLAN §4 TP4; docs/learn/launch/tp-all/SEAM.md,
-- lane D).
--
-- learn_space_settings: what staff set for these screens (the profile's sections and their order, the pages' words, the
-- windows of days offered), JSON in the shape of @parikshaa/core learn-space.ts; read by every learner's Learn.
-- learn_smart_recipes: the smart lists staff offer, each a rule ("tried and not solved, medium, 20 of them").
-- learn_lists: a learner's list by itself: its name and line before it holds a problem, and the rule of a smart one.
-- The problems of an ordinary list stay in prep_saved (0019), under the list's name; an older list has no row here.
-- learn_profiles: the profile's sections as the learner wrote them, and whether they opened it to others. Off until they
-- turn it on, and apart from prep_profiles.public (0044): what the older switch said others would see was less.
-- learn_experience_drafts: the interview write-up a learner has begun, one each.
--
-- Deleted with the learner (LEARN_SPACE_DATA). A learner may delete an interview write-up of theirs that is not published
-- (with the flags it had, if staff took it down), so the app may DELETE those now; a published one stays, without their
-- name if they ask.
--
-- Locks: prep_experiences is held ACCESS EXCLUSIVE while two columns are added (it is small). New tables: their foreign keys take SHARE ROW EXCLUSIVE on organisations and learners until the file commits.
-- No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_space_settings (
  org_id     text        PRIMARY KEY REFERENCES organisations (id),
  config     jsonb       NOT NULL CHECK (jsonb_typeof(config) = 'object' AND octet_length(config::text) <= 32768),
  version    integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE learn_smart_recipes (
  org_id     text        NOT NULL REFERENCES organisations (id),
  id         text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  title      text        NOT NULL CHECK (length(title) BETWEEN 1 AND 60),
  what       text        NOT NULL DEFAULT '' CHECK (length(what) <= 200),
  rule       jsonb       NOT NULL CHECK (jsonb_typeof(rule) = 'object' AND octet_length(rule::text) <= 4096),
  position   integer     NOT NULL DEFAULT 0,
  shown      boolean     NOT NULL DEFAULT true,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id)
);

CREATE TABLE learn_lists (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  name       text        NOT NULL CHECK (length(name) BETWEEN 1 AND 60),
  note       text        NOT NULL DEFAULT '' CHECK (length(note) <= 200),
  -- A smart list's rule; null for an ordinary one.
  rule       jsonb       CHECK (rule IS NULL OR (jsonb_typeof(rule) = 'object' AND octet_length(rule::text) <= 4096)),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, name)
);
CREATE UNIQUE INDEX learn_lists_name ON learn_lists (org_id, learner_id, lower(name));

CREATE TABLE learn_profiles (
  org_id         text        NOT NULL REFERENCES organisations (id),
  learner_id     text        NOT NULL REFERENCES learners (id),
  body           jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(body) = 'object' AND octet_length(body::text) <= 32768),
  public         boolean     NOT NULL DEFAULT false,
  -- "I am 18 or older", as said when they opened it, and which words they agreed to.
  adult_declared boolean     NOT NULL DEFAULT false,
  notice_version integer     NOT NULL DEFAULT 0,
  opened_at      timestamptz,
  -- Opened by others: a count alone, never who.
  views          integer     NOT NULL DEFAULT 0 CHECK (views >= 0),
  hidden_at      timestamptz,
  hidden_by      text        CHECK (hidden_by IS NULL OR length(hidden_by) BETWEEN 1 AND 200),
  hidden_reason  text        NOT NULL DEFAULT '' CHECK (length(hidden_reason) <= 300),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id),
  CHECK (NOT public OR (adult_declared AND opened_at IS NOT NULL)),
  CHECK ((hidden_at IS NULL) = (hidden_by IS NULL))
);
CREATE INDEX learn_profiles_public ON learn_profiles (org_id, opened_at DESC) WHERE public;

CREATE TABLE learn_experience_drafts (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  body       jsonb       NOT NULL CHECK (jsonb_typeof(body) = 'object' AND octet_length(body::text) <= 131072),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id)
);

-- What a list of write-ups shows, without opening each one's rounds.
ALTER TABLE prep_experiences
  ADD COLUMN round_kinds jsonb GENERATED ALWAYS AS (jsonb_path_query_array(rounds, '$[*].kind')) STORED,
  ADD COLUMN excerpt     text  GENERATED ALWAYS AS (left(rounds -> 0 ->> 'asked', 240)) STORED;
CREATE INDEX prep_experiences_recent_idx ON prep_experiences (org_id, published_at DESC) WHERE status = 'published';
-- A learner's own write-ups, for My posts.
CREATE INDEX prep_experiences_learner_idx ON prep_experiences (org_id, learner_id, created_at DESC);

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_space_settings', 'learn_smart_recipes', 'learn_lists', 'learn_profiles', 'learn_experience_drafts']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;

  -- What staff keep: a learner, or a visitor, reads it.
  CREATE POLICY learn_space_settings_read ON learn_space_settings FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner');
  CREATE POLICY learn_smart_recipes_read ON learn_smart_recipes FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner' AND shown);

  -- A learner's own rows: theirs to read and write, nobody else's.
  FOREACH t IN ARRAY ARRAY['learn_lists', 'learn_experience_drafts']
  LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
      WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
  -- A profile is read by its owner; the server writes it in the staff scope (whether it is open, its views, a moderator's hiding).
  CREATE POLICY learn_profiles_own ON learn_profiles FOR SELECT
    USING (current_setting('parikshaa.actor', true) = 'learner'
           AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
END $$;

GRANT SELECT, INSERT, UPDATE ON learn_space_settings TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_smart_recipes, learn_lists, learn_profiles, learn_experience_drafts TO parikshaa_app;
GRANT DELETE ON prep_experiences, prep_experience_flags TO parikshaa_app;
