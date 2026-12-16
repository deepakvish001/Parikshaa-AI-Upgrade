-- Learn's catalog (TUF-PARITY-PLAN §4 TP1; Learn owns 0097-0109; docs/learn/launch/tp1/map-catalog.md §3): how a
-- practice site's Learn arranges its content for a learner. A hub (the Courses page and its tabs) holds roadmaps; a
-- roadmap's steps make its timeline and hold cards (a course, a sheet or a small widget); a course or a sheet has
-- sections, and a sheet's sections may have sub-sections, with hand-picked problems and lessons in them.
--
-- A layer over the tracks (0019), not a replacement: tracks stay what content publishing fills and what plans,
-- classes, the Plus lock and progress key off. A course or a sheet points at a track by its slug and at stages and
-- modules by their curriculum slugs (`source`), never at prep_modules or prep_items ids, which change on every save
-- of a track. A hand-picked item points at its problem or lesson, and keeps it from being deleted (no cascade).
--
-- Text is content, in English or Hinglish (hi-Latn), with the other language in `translations`: the 0079 shape. No
-- row for an organisation: Learn serves the built-in launch catalog (@parikshaa/core learn-catalog-default.ts),
-- which is exactly what Learn showed before; the console's "use the launch courses" copies it into rows. The kinds,
-- which kind sits under which, and the shapes of `meta` and `source` are checked by the API (learn-catalog.ts); the
-- table checks what is cheap.
--
-- A learner, or a visitor, reads published nodes and the cards and items under them (the store reads children of
-- readable nodes only, as prep_modules); staff read and write everything.
--
-- Locks: three new tables; their foreign keys take SHARE ROW EXCLUSIVE locks on organisations, practice_problems
-- and prep_lessons until the file commits (one transaction, migrate.ts): a problem or a lesson being written waits,
-- nothing else. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_catalog_nodes (
  org_id        text        NOT NULL REFERENCES organisations (id),
  id            text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  kind          text        NOT NULL CHECK (kind IN ('hub', 'roadmap', 'step', 'course', 'sheet', 'section', 'subsection')),
  -- A hub, a course and a sheet stand alone; a roadmap is under a hub, a step under a roadmap, a section under a
  -- course or a sheet, a sub-section under a section.
  parent_id     text,
  -- In the address (course/<slug>, sheet/<slug>, ...): a hub, a roadmap, a course and a sheet have one; today's
  -- course ids are their slugs.
  slug          text        CHECK (slug IS NULL OR slug ~ '^[a-z0-9][a-z0-9-]{0,40}$'),
  position      integer     NOT NULL DEFAULT 0,
  text_language text        NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  title         text        NOT NULL CHECK (length(title) BETWEEN 1 AND 160),
  -- A card's line, a course's sub-title.
  subtitle      text        NOT NULL DEFAULT '' CHECK (length(subtitle) <= 400),
  -- Markdown: a course's or a sheet's About.
  body          text        NOT NULL DEFAULT '' CHECK (length(body) <= 20000),
  -- The other language: {"hi-Latn": {"title", "subtitle", "body", "faq": [{"q", "a"}]}}. The FAQ in the node's own
  -- language is meta.faq.
  translations  jsonb       NOT NULL DEFAULT '{}',
  meta          jsonb       NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(meta) = 'object' AND octet_length(meta::text) <= 16384),
  -- What fills a course, a sheet or a section: {"type": "track", "track", "from", "to"}, {"stage"}, {"module"}.
  -- Null: filled by hand (learn_catalog_items).
  source        jsonb       CHECK (source IS NULL OR (jsonb_typeof(source) = 'object' AND octet_length(source::text) <= 2048)),
  published     boolean     NOT NULL DEFAULT false,
  -- Bumped by every save: a save carries the version it read (as learn_settings, 0097).
  version       integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by    text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  created_at    timestamptz NOT NULL DEFAULT now(),
  updated_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, parent_id) REFERENCES learn_catalog_nodes (org_id, id) ON DELETE CASCADE,
  CHECK ((kind IN ('hub', 'course', 'sheet')) = (parent_id IS NULL)),
  CHECK ((kind IN ('hub', 'roadmap', 'course', 'sheet')) = (slug IS NOT NULL)),
  CONSTRAINT learn_catalog_nodes_translations_ok CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
              AND NOT (translations ? text_language)
              AND length(translations::text) <= 60000
         ELSE false END)
);
CREATE UNIQUE INDEX learn_catalog_nodes_slug ON learn_catalog_nodes (org_id, kind, slug) WHERE slug IS NOT NULL;
CREATE INDEX learn_catalog_nodes_parent ON learn_catalog_nodes (org_id, parent_id, position);

-- A roadmap step's cards, in order: a course or a sheet (one course may sit in many roadmaps), or a widget
-- ({"type": "topics", "tags"}, {"type": "companies"}, {"type": "link", "href", "label"}).
CREATE TABLE learn_catalog_cards (
  org_id    text    NOT NULL,
  step_id   text    NOT NULL,
  position  integer NOT NULL CHECK (position >= 0),
  target_id text,
  widget    jsonb   CHECK (widget IS NULL OR (jsonb_typeof(widget) = 'object' AND octet_length(widget::text) <= 4096)),
  PRIMARY KEY (org_id, step_id, position),
  FOREIGN KEY (org_id, step_id) REFERENCES learn_catalog_nodes (org_id, id) ON DELETE CASCADE,
  FOREIGN KEY (org_id, target_id) REFERENCES learn_catalog_nodes (org_id, id) ON DELETE CASCADE,
  CHECK ((target_id IS NULL) <> (widget IS NULL))
);
-- The cascade from a deleted course or sheet.
CREATE INDEX learn_catalog_cards_target ON learn_catalog_cards (org_id, target_id) WHERE target_id IS NOT NULL;

-- A hand-picked section's or sub-section's problems and lessons, in order. A track-bound one has none.
CREATE TABLE learn_catalog_items (
  org_id     text     NOT NULL,
  node_id    text     NOT NULL,
  position   integer  NOT NULL CHECK (position >= 0),
  problem_id text,
  lesson_id  text,
  -- The sheet's level for it, over the one its difficulty gives.
  tier       smallint CHECK (tier IS NULL OR tier BETWEEN 1 AND 3),
  -- {"video": {"url"}, "links": [{"href", "label"}]}: hosts the API allows only.
  extras     jsonb    NOT NULL DEFAULT '{}' CHECK (jsonb_typeof(extras) = 'object' AND octet_length(extras::text) <= 4096),
  PRIMARY KEY (org_id, node_id, position),
  FOREIGN KEY (org_id, node_id) REFERENCES learn_catalog_nodes (org_id, id) ON DELETE CASCADE,
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id),
  FOREIGN KEY (org_id, lesson_id) REFERENCES prep_lessons (org_id, id),
  CHECK ((problem_id IS NULL) <> (lesson_id IS NULL))
);
-- The checks when a problem or a lesson is deleted.
CREATE INDEX learn_catalog_items_problem ON learn_catalog_items (org_id, problem_id) WHERE problem_id IS NOT NULL;
CREATE INDEX learn_catalog_items_lesson ON learn_catalog_items (org_id, lesson_id) WHERE lesson_id IS NOT NULL;

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_catalog_nodes, learn_catalog_cards, learn_catalog_items TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_catalog_nodes', 'learn_catalog_cards', 'learn_catalog_items']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  -- A learner, or a visitor, reads what is published; cards and items through their published node.
  CREATE POLICY learn_catalog_nodes_learner ON learn_catalog_nodes FOR SELECT
    USING (current_setting('parikshaa.actor', true) = 'learner' AND published);
  CREATE POLICY learn_catalog_cards_learner ON learn_catalog_cards FOR SELECT
    USING (current_setting('parikshaa.actor', true) = 'learner');
  CREATE POLICY learn_catalog_items_learner ON learn_catalog_items FOR SELECT
    USING (current_setting('parikshaa.actor', true) = 'learner');
END $$;
