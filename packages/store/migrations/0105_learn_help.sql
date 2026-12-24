-- Reports, help pages and the status notice (TUF-PARITY-PLAN §4 TP5; docs/learn/launch/tp-all/SEAM.md, lane E).
--
-- learn_reports: something a learner says is wrong, with a problem, a lesson or anything else; learn_report_messages:
-- the replies on it, a learner's and the desk's, and the desk's own notes (`internal`, which a learner's scope cannot
-- read). Deleted with the account. learn_help_categories, learn_help_articles: the help centre staff write (English,
-- with Hinglish beside it). learn_outages: what is not working now, shown above every page of Learn.
--
-- New tables only: no lock but the foreign keys' on organisations and learners.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_reports (
  org_id          text        NOT NULL REFERENCES organisations (id),
  id              text        NOT NULL,
  learner_id      text        NOT NULL REFERENCES learners (id),
  -- Made by the page once per form, so a second press or a retry is the same report.
  client_key      text        NOT NULL CHECK (length(client_key) BETWEEN 8 AND 80),
  kind            text        NOT NULL CHECK (kind IN ('problem', 'lesson', 'other')),
  -- The problem's or the lesson's id, address and title as they were; null for anything else.
  ref_id          text        CHECK (ref_id IS NULL OR length(ref_id) BETWEEN 1 AND 200),
  ref_slug        text        CHECK (ref_slug IS NULL OR length(ref_slug) BETWEEN 1 AND 200),
  ref_title       text        CHECK (ref_title IS NULL OR length(ref_title) BETWEEN 1 AND 300),
  topic           text        NOT NULL CHECK (topic IN ('content', 'tests', 'code', 'display', 'account', 'other')),
  body            text        NOT NULL CHECK (length(body) BETWEEN 1 AND 4000),
  -- The browser and system family only ("Chrome on Windows"), when the learner let it be sent.
  device          text        CHECK (device IS NULL OR length(device) BETWEEN 1 AND 60),
  status          text        NOT NULL DEFAULT 'open' CHECK (status IN ('open', 'in_progress', 'fixed', 'closed')),
  assigned_to     text        CHECK (assigned_to IS NULL OR length(assigned_to) BETWEEN 1 AND 200),
  assigned_name   text        CHECK (assigned_name IS NULL OR length(assigned_name) BETWEEN 1 AND 200),
  version         integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  created_at      timestamptz NOT NULL DEFAULT now(),
  updated_at      timestamptz NOT NULL DEFAULT now(),
  -- The last thing the learner has not caused: a reply or a new status; and when they last opened the report.
  news_at         timestamptz,
  seen_at         timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, learner_id, client_key),
  CHECK ((kind = 'other') = (ref_id IS NULL)),
  CHECK ((assigned_to IS NULL) = (assigned_name IS NULL))
);
CREATE INDEX learn_reports_learner ON learn_reports (org_id, learner_id, created_at DESC);
CREATE INDEX learn_reports_queue ON learn_reports (org_id, status, created_at, id);
CREATE INDEX learn_reports_ref ON learn_reports (org_id, kind, ref_id) WHERE ref_id IS NOT NULL;

CREATE TABLE learn_report_messages (
  org_id      text        NOT NULL,
  id          text        NOT NULL,
  report_id   text        NOT NULL,
  author      text        NOT NULL CHECK (author IN ('learner', 'staff')),
  -- The staff member's id and name; the learner's page shows neither.
  staff_id    text        CHECK (staff_id IS NULL OR length(staff_id) BETWEEN 1 AND 200),
  staff_name  text        CHECK (staff_name IS NULL OR length(staff_name) BETWEEN 1 AND 200),
  internal    boolean     NOT NULL DEFAULT false,
  body        text        NOT NULL CHECK (length(body) BETWEEN 1 AND 4000),
  created_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, report_id) REFERENCES learn_reports (org_id, id) ON DELETE CASCADE,
  CHECK ((author = 'staff') = (staff_id IS NOT NULL)),
  CHECK (author = 'staff' OR NOT internal)
);
CREATE INDEX learn_report_messages_report ON learn_report_messages (org_id, report_id, created_at);

CREATE TABLE learn_help_categories (
  org_id     text        NOT NULL REFERENCES organisations (id),
  id         text        NOT NULL,
  slug       text        NOT NULL CHECK (slug ~ '^[a-z0-9][a-z0-9-]{1,78}[a-z0-9]$'),
  title_en   text        NOT NULL CHECK (length(title_en) BETWEEN 1 AND 140),
  title_hg   text        NOT NULL DEFAULT '' CHECK (length(title_hg) <= 140),
  icon       text        NOT NULL CHECK (icon IN ('start', 'code', 'lesson', 'account', 'contest', 'fix')),
  position   integer     NOT NULL DEFAULT 0,
  version    integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, slug)
);

CREATE TABLE learn_help_articles (
  org_id      text        NOT NULL,
  id          text        NOT NULL,
  slug        text        NOT NULL CHECK (slug ~ '^[a-z0-9][a-z0-9-]{1,78}[a-z0-9]$'),
  category_id text        NOT NULL,
  kind        text        NOT NULL CHECK (kind IN ('guide', 'fix')),
  title_en    text        NOT NULL CHECK (length(title_en) BETWEEN 1 AND 140),
  title_hg    text        NOT NULL DEFAULT '' CHECK (length(title_hg) <= 140),
  body_en     text        NOT NULL CHECK (length(body_en) BETWEEN 1 AND 20000),
  body_hg     text        NOT NULL DEFAULT '' CHECK (length(body_hg) <= 20000),
  -- Other words a learner may search by (an error message, a synonym).
  keywords    text        NOT NULL DEFAULT '' CHECK (length(keywords) <= 300),
  position    integer     NOT NULL DEFAULT 0,
  published   boolean     NOT NULL DEFAULT false,
  version     integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by  text        NOT NULL DEFAULT '',
  updated_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, slug),
  FOREIGN KEY (org_id, category_id) REFERENCES learn_help_categories (org_id, id)
);
CREATE INDEX learn_help_articles_category ON learn_help_articles (org_id, category_id, position);

CREATE TABLE learn_outages (
  org_id     text        NOT NULL REFERENCES organisations (id),
  id         text        NOT NULL,
  level      text        NOT NULL CHECK (level IN ('notice', 'slow', 'down')),
  title      text        NOT NULL CHECK (length(title) BETWEEN 1 AND 120),
  body       text        NOT NULL DEFAULT '' CHECK (length(body) <= 600),
  started_at timestamptz NOT NULL DEFAULT now(),
  fixed_at   timestamptz,
  version    integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by text        NOT NULL DEFAULT '',
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id)
);
CREATE INDEX learn_outages_recent ON learn_outages (org_id, started_at DESC);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_reports, learn_report_messages, learn_help_categories, learn_help_articles, learn_outages TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_reports', 'learn_report_messages', 'learn_help_categories', 'learn_help_articles', 'learn_outages'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($f$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$f$, t);
    EXECUTE format($f$CREATE POLICY %I ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$f$, t || '_staff', t);
  END LOOP;
END $$;

-- A learner reads their own reports, and the replies on them but not the desk's notes. The server alone writes.
CREATE POLICY learn_reports_own ON learn_reports FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
CREATE POLICY learn_report_messages_own ON learn_report_messages FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner' AND NOT internal
         AND EXISTS (SELECT 1 FROM learn_reports r
                      WHERE r.org_id = learn_report_messages.org_id AND r.id = learn_report_messages.report_id
                        AND r.learner_id = nullif(current_setting('parikshaa.learner_id', true), '')));
-- Help and the notice are for any visitor: the published pages, and every category's name.
CREATE POLICY learn_help_categories_read ON learn_help_categories FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner');
CREATE POLICY learn_help_articles_read ON learn_help_articles FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner' AND published);
CREATE POLICY learn_outages_read ON learn_outages FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner');
