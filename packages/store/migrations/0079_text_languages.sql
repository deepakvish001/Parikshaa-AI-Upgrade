-- Content in two languages (plan P09, slice H2 of docs/learn/launch/NEXT-UI.md;
-- docs/learn/launch/F1-bilingual.md §3.4 and F1-A4).
--
-- Each row a learner reads keeps its text in one language, as today, and now
-- says which (`text_language`). `translations` holds the same learner-visible
-- text in the other language, by language code ({"hi-Latn": {...}}), in the
-- shape of the store's strict overlays (practice-store.ts ProblemTextOverlay;
-- prep-store.ts LessonTextOverlay, TrackTextOverlay, ModuleTextOverlay). A
-- module is in its track's language, so it has translations and no language of
-- its own. Nothing here fills `translations`: publishing writes it (slice H3),
-- for new items and, by re-projecting, for the live ones.
--
-- No new policy and no new grant: the columns are on rows that already have
-- row-level security. A learner reads only published problems, lessons and
-- tracks (and modules), of their own site; content_items and
-- content_upload_items stay staff-only.
--
-- 0079 is PLAN §3's number (Faisle 142j (5) keeps 0076-0087 for the plan).
-- Staging and production took the launch preview's 0088 and 0089 first; the
-- runner applies every file not yet applied, in name order (migrate.ts), so
-- there this one runs after them, and needs nothing of them.
--
-- Locks: one transaction, so each lock below is held until it commits. ADD
-- COLUMN with a constant default rewrites no table (PG 11+); each CHECK is
-- checked by one scan of its table under ACCESS EXCLUSIVE, which reads no
-- question or body (the new columns are not stored in the rows yet). The
-- staff-only content tables go first, with the one backfill that reads every
-- item; the four tables learners read are locked only for the statements after
-- it (staging, 3 Dec 2026: 2,839 problems, 120 lessons).

-- --- an item's languages ---------------------------------------------------------

-- An item's languages: its own (text_language) first, then those its
-- translations are in. Empty for an upload's item whose content was not kept
-- (its item is cleared once it has its report), until publishing writes it.
ALTER TABLE content_items        ADD COLUMN languages text[] NOT NULL DEFAULT '{}';
ALTER TABLE content_upload_items ADD COLUMN languages text[] NOT NULL DEFAULT '{}';

UPDATE content_items
   SET languages = ARRAY[COALESCE(item->>'text_language', 'en')]
       || ARRAY(SELECT k FROM jsonb_object_keys(CASE WHEN jsonb_typeof(item->'translations') = 'object' THEN item->'translations' ELSE '{}' END) AS k
                 WHERE k <> COALESCE(item->>'text_language', 'en') ORDER BY k);

-- The same content (hash) as the version kept: the same languages.
UPDATE content_upload_items u SET languages = c.languages
  FROM content_items c
 WHERE c.org_id = u.org_id AND c.namespace = u.namespace AND c.slug = u.slug AND c.hash = u.hash;

-- --- a learner's rows --------------------------------------------------------------

ALTER TABLE practice_problems
  ADD COLUMN text_language text  NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  ADD COLUMN translations  jsonb NOT NULL DEFAULT '{}',
  ADD CONSTRAINT practice_problems_translations_ok CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
              AND NOT (translations ? text_language)
              AND length(translations::text) <= 1000000
         ELSE false END);

-- One more title and body: a body is at most 200,000 characters (0019), each
-- one a line still fits once JSON writes it ("\n").
ALTER TABLE prep_lessons
  ADD COLUMN text_language text  NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  ADD COLUMN translations  jsonb NOT NULL DEFAULT '{}',
  ADD CONSTRAINT prep_lessons_translations_ok CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
              AND NOT (translations ? text_language)
              AND length(translations::text) <= 450000
         ELSE false END);

-- A title and a description (at most 20,000 characters, 0019).
ALTER TABLE prep_tracks
  ADD COLUMN text_language text  NOT NULL DEFAULT 'en' CHECK (text_language IN ('en', 'hi-Latn')),
  ADD COLUMN translations  jsonb NOT NULL DEFAULT '{}',
  ADD CONSTRAINT prep_tracks_translations_ok CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
              AND NOT (translations ? text_language)
              AND length(translations::text) <= 50000
         ELSE false END);

-- A title: {"hi-Latn": {"title": "..."}}. In its track's language, which the
-- store keeps out of it (prep-store.ts saveTrack).
ALTER TABLE prep_modules
  ADD COLUMN translations jsonb NOT NULL DEFAULT '{}',
  ADD CONSTRAINT prep_modules_translations_ok CHECK (
    CASE WHEN jsonb_typeof(translations) = 'object'
         THEN (translations - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
              AND length(translations::text) <= 2000
         ELSE false END);

-- Rows published from a Hinglish item say so, a lesson's quiz and hands-on
-- problems with it. Read from the version that is live (version =
-- published_version), never a newer draft kept on top of it, whose language
-- the live row does not have: such a row keeps 'en' until that version is
-- published, which writes its language. Not from content_upload_items (as
-- F1-A4 has it): its item is cleared once it has its report. languages[1] is
-- the item's own language, filled above, so no item is read again here. The
-- live S0-S5 content is all English: on staging this changes no row.
UPDATE practice_problems p SET text_language = 'hi-Latn'
  FROM (SELECT c.org_id, c.problem_id AS id FROM content_items c
         WHERE c.version = c.published_version AND c.languages[1] = 'hi-Latn' AND c.problem_id IS NOT NULL
        UNION
        SELECT c.org_id, k.id FROM content_items c CROSS JOIN LATERAL jsonb_each_text(c.children) AS k(slug, id)
         WHERE c.version = c.published_version AND c.languages[1] = 'hi-Latn') AS hinglish
 WHERE p.org_id = hinglish.org_id AND p.id = hinglish.id;
UPDATE prep_lessons l SET text_language = 'hi-Latn'
  FROM content_items c
 WHERE c.org_id = l.org_id AND c.lesson_id = l.id AND c.version = c.published_version AND c.languages[1] = 'hi-Latn';
-- Tracks keep 'en': a track's language is its manifest's, which publishing
-- writes when a stage's manifest is next imported (slice H3).
