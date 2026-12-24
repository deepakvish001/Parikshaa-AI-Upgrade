-- Aptitude topics, timed sets and mocks, module and topic quizzes, and saved code (TUF-PARITY-PLAN §4 TP7; lane G,
-- docs/learn/launch/tp-all/SEAM.md).
--
-- What staff write: a topic with its words in each language (theory and cheat sheet beside, never in the topic's row, so
-- a list opens no long text), and sets of the site's own choice and number questions. A quiz follows a lesson by its
-- address, which a content publish keeps. A question in a set keeps its problem from being deleted (no cascade).
--
-- What a learner makes: attempts, each with its own paper and an end by the server's clock, one open per set; and code
-- they saved from the IDE, in folders. Both go with their account (store LEARN_APTITUDE_DATA, LEARN_IDE_DATA). A set
-- with attempts cannot be deleted, only hidden: a learner's results are theirs.
--
-- Locks: new tables only; their foreign keys take SHARE ROW EXCLUSIVE locks on organisations, practice_problems and
-- learners until the file commits. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

-- One row per organisation: what the console sets for these screens (core `ToolSettings`). None: the defaults.
CREATE TABLE learn_tool_settings (
  org_id     text        PRIMARY KEY REFERENCES organisations (id),
  config     jsonb       NOT NULL CHECK (jsonb_typeof(config) = 'object' AND octet_length(config::text) <= 65536),
  version    integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE learn_apt_topics (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  slug          text        NOT NULL CHECK (slug ~ '^[a-z0-9][a-z0-9-]{0,60}$'),
  -- A section of learn_tool_settings (quantitative, logical, verbal unless staff changed them).
  section       text        NOT NULL CHECK (section ~ '^[a-z0-9][a-z0-9-]{0,40}$'),
  position      integer     NOT NULL DEFAULT 0,
  text_language text        NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  video_url     text        NOT NULL DEFAULT '' CHECK (length(video_url) <= 500),
  published     boolean     NOT NULL DEFAULT false,
  version       integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by    text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, slug)
);

-- A topic's words, a row per language. `cheat`: core `CheatSection[]`; its length beside it, for the lists.
CREATE TABLE learn_apt_texts (
  org_id      text     NOT NULL,
  topic_id    text     NOT NULL,
  lang        text     NOT NULL CHECK (lang IN ('en', 'hi-Latn')),
  title       text     NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  summary     text     NOT NULL DEFAULT '' CHECK (length(summary) <= 300),
  theory      text     NOT NULL DEFAULT '' CHECK (length(theory) <= 60000),
  cheat       jsonb    NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(cheat) = 'array' AND octet_length(cheat::text) <= 131072),
  has_theory  boolean  NOT NULL GENERATED ALWAYS AS (length(btrim(theory)) > 0) STORED,
  cheat_count smallint NOT NULL GENERATED ALWAYS AS (jsonb_array_length(cheat)) STORED,
  PRIMARY KEY (org_id, topic_id, lang),
  FOREIGN KEY (org_id, topic_id) REFERENCES learn_apt_topics (org_id, id) ON DELETE CASCADE
);

CREATE TABLE learn_sets (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  kind          text        NOT NULL CHECK (kind IN ('set', 'mock', 'module_quiz', 'topic_quiz')),
  topic_id      text,
  number        smallint    CHECK (number BETWEEN 1 AND 12),
  -- The lesson a quiz follows, by its address (a module's last lesson, for a module's quiz).
  after_lesson  text        CHECK (after_lesson IS NULL OR length(after_lesson) BETWEEN 1 AND 120),
  text_language text        NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  title         text        NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  summary       text        NOT NULL DEFAULT '' CHECK (length(summary) <= 300),
  -- {"hi-Latn": {"title", "summary"}}
  translations  jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(translations) = 'object' AND octet_length(translations::text) <= 4096),
  -- Null: no time limit (a quiz only).
  minutes       smallint    CHECK (minutes BETWEEN 1 AND 240),
  pass_percent  smallint    CHECK (pass_percent BETWEEN 1 AND 100),
  shuffle       boolean     NOT NULL DEFAULT false,
  -- Its own "before you start" lines; null: the site's.
  instructions  jsonb       CHECK (instructions IS NULL OR (jsonb_typeof(instructions) = 'array' AND octet_length(instructions::text) <= 16384)),
  published     boolean     NOT NULL DEFAULT false,
  version       integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by    text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, topic_id) REFERENCES learn_apt_topics (org_id, id),
  CHECK ((kind IN ('set', 'mock')) = (topic_id IS NOT NULL AND number IS NOT NULL AND minutes IS NOT NULL AND after_lesson IS NULL)),
  CHECK ((kind IN ('module_quiz', 'topic_quiz')) = (after_lesson IS NOT NULL AND topic_id IS NULL AND number IS NULL))
);
CREATE UNIQUE INDEX learn_sets_topic ON learn_sets (org_id, topic_id, kind, number) WHERE topic_id IS NOT NULL;
CREATE UNIQUE INDEX learn_sets_lesson ON learn_sets (org_id, after_lesson, kind) WHERE after_lesson IS NOT NULL;

CREATE TABLE learn_set_items (
  org_id     text         NOT NULL,
  set_id     text         NOT NULL,
  position   smallint     NOT NULL CHECK (position BETWEEN 0 AND 59),
  problem_id text         NOT NULL,
  marks      smallint     NOT NULL DEFAULT 1 CHECK (marks BETWEEN 1 AND 10),
  negative   numeric(4,2) NOT NULL DEFAULT 0 CHECK (negative >= 0 AND negative <= marks),
  PRIMARY KEY (org_id, set_id, position),
  UNIQUE (org_id, set_id, problem_id),
  FOREIGN KEY (org_id, set_id) REFERENCES learn_sets (org_id, id) ON DELETE CASCADE,
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id)
);
-- The check when a problem is deleted.
CREATE INDEX learn_set_items_problem ON learn_set_items (org_id, problem_id);

CREATE TABLE learn_set_attempts (
  org_id       text         NOT NULL,
  id           text         NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  set_id       text         NOT NULL,
  learner_id   text         NOT NULL REFERENCES learners (id),
  -- [{"problemId", "marks", "negative"}] as it was dealt: later changes to the set do not move an answer.
  paper        jsonb        NOT NULL CHECK (jsonb_typeof(paper) = 'array' AND octet_length(paper::text) <= 16384),
  -- {"0": "2"}: by the question's place in the paper.
  answers      jsonb        NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(answers) = 'object' AND octet_length(answers::text) <= 16384),
  flags        jsonb        NOT NULL DEFAULT '[]' CHECK (jsonb_typeof(flags) = 'array' AND octet_length(flags::text) <= 1024),
  started_at   timestamptz  NOT NULL,
  ends_at      timestamptz,
  submitted_at timestamptz,
  score        numeric(7,2),
  max_score    numeric(7,2),
  -- core `MarkedItem[]`, once handed in.
  marked       jsonb        CHECK (marked IS NULL OR octet_length(marked::text) <= 16384),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, set_id) REFERENCES learn_sets (org_id, id),
  CHECK ((submitted_at IS NULL) = (score IS NULL) AND (score IS NULL) = (max_score IS NULL) AND (score IS NULL) = (marked IS NULL)),
  CHECK (ends_at IS NULL OR ends_at > started_at)
);
-- One attempt at a time: two tabs that start together share it.
CREATE UNIQUE INDEX learn_set_attempts_open ON learn_set_attempts (org_id, set_id, learner_id) WHERE submitted_at IS NULL;
CREATE INDEX learn_set_attempts_learner ON learn_set_attempts (org_id, learner_id, set_id, submitted_at);

CREATE TABLE learn_code_folders (
  org_id     text        NOT NULL,
  id         text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id text        NOT NULL REFERENCES learners (id),
  name       text        NOT NULL CHECK (length(name) BETWEEN 1 AND 60),
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, id)
);
CREATE UNIQUE INDEX learn_code_folders_name ON learn_code_folders (org_id, learner_id, lower(name));

CREATE TABLE learn_saved_code (
  org_id     text        NOT NULL,
  -- Chosen by the browser that saves it, so a save sent twice makes one file.
  id         text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id text        NOT NULL REFERENCES learners (id),
  folder_id  text,
  title      text        NOT NULL CHECK (length(title) BETWEEN 1 AND 80),
  language   text        NOT NULL CHECK (language IN ('cpp', 'java', 'python', 'javascript', 'c')),
  source     text        NOT NULL CHECK (octet_length(source) <= 256000),
  bytes      integer     NOT NULL GENERATED ALWAYS AS (octet_length(source)) STORED,
  input      text        NOT NULL DEFAULT '' CHECK (octet_length(input) <= 64000),
  version    integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, id),
  -- The store empties a folder before it deletes it.
  FOREIGN KEY (org_id, learner_id, folder_id) REFERENCES learn_code_folders (org_id, learner_id, id)
);
CREATE INDEX learn_saved_code_list ON learn_saved_code (org_id, learner_id, updated_at DESC);
CREATE INDEX learn_saved_code_folder ON learn_saved_code (org_id, learner_id, folder_id) WHERE folder_id IS NOT NULL;

GRANT SELECT, INSERT, UPDATE ON learn_tool_settings TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_apt_topics, learn_apt_texts, learn_sets, learn_set_items, learn_set_attempts, learn_code_folders, learn_saved_code TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_tool_settings', 'learn_apt_topics', 'learn_apt_texts', 'learn_sets', 'learn_set_items', 'learn_set_attempts', 'learn_code_folders', 'learn_saved_code']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  -- A learner, or a visitor, reads what is published, and what hangs from it.
  CREATE POLICY learn_tool_settings_learner ON learn_tool_settings FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner');
  CREATE POLICY learn_apt_topics_learner ON learn_apt_topics FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner' AND published);
  CREATE POLICY learn_apt_texts_learner ON learn_apt_texts FOR SELECT
    USING (current_setting('parikshaa.actor', true) = 'learner'
           AND EXISTS (SELECT 1 FROM learn_apt_topics x WHERE x.org_id = learn_apt_texts.org_id AND x.id = learn_apt_texts.topic_id));
  CREATE POLICY learn_sets_learner ON learn_sets FOR SELECT
    USING (current_setting('parikshaa.actor', true) = 'learner' AND published
           AND (topic_id IS NULL OR EXISTS (SELECT 1 FROM learn_apt_topics x WHERE x.org_id = learn_sets.org_id AND x.id = learn_sets.topic_id)));
  CREATE POLICY learn_set_items_learner ON learn_set_items FOR SELECT
    USING (current_setting('parikshaa.actor', true) = 'learner'
           AND EXISTS (SELECT 1 FROM learn_sets x WHERE x.org_id = learn_set_items.org_id AND x.id = learn_set_items.set_id));
  -- What a learner made is theirs alone.
  FOREACH t IN ARRAY ARRAY['learn_set_attempts', 'learn_code_folders', 'learn_saved_code']
  LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I
      USING (current_setting('parikshaa.actor', true) = 'learner' AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
      WITH CHECK (current_setting('parikshaa.actor', true) = 'learner' AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
END $$;
