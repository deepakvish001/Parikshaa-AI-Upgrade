-- What Learn's lists, counts and search read of a problem and a lesson, kept beside the row (Learn speed, 23 Dec 2026).
--
-- A problem's kind, languages and its titles in other languages stood only inside `question` and `translations`,
-- which are large (staging: 19 MB of translations, compressed, over 2,839 problems). Postgres cannot read one key of
-- a stored jsonb without fetching and decompressing the whole value, so a search that looked at three titles did it
-- up to six times a row: 2.6 s for one search, 0.9 s for a count of code problems, all of it processor time.
--
-- Each column below is GENERATED ... STORED: the database works it out from the row's own JSON on every write,
-- whoever writes (the API, the import, an older API after a rollback, a restore: pg_dump leaves generated columns'
-- values out and the restore computes them), and nobody can write one directly, so none can drift from the JSON. They
-- are the expressions the queries used before, unchanged:
--   question_kind       question ->> 'kind'
--   question_language   question ->> 'language'
--   question_languages  question -> 'languages', a JSON null as no value (as jsonb_to_record gave it)
--   title_en, title_hinglish   translations -> <language> ->> 'title': null when the row has no text in it (the
--                       row's own language is never in its translations, 0079: its title is `title`)
--   title_words         the words of the title and its Hinglish ('simple', no stemming, as 0100's indexes had them)
-- No trigger, and no second table to keep in step, whose rows would need their own row-level security.
--
-- No new policy and no new grant: the columns are on rows that already have row-level security, and hold nothing the
-- row did not.
--
-- The two title indexes of 0100 go: no plan could use them (the words are one arm of an OR with ILIKE), and every
-- write of a problem paid for them. No index takes their place: a site has a few thousand problems, and reading
-- their rows without the JSON takes milliseconds.
--
-- Locks: a stored generated column rewrites its table, under ACCESS EXCLUSIVE, so learners' reads of problems and
-- lessons wait while this runs; the large values are copied as they are stored, not compressed again. On 2,839
-- problems and 156 lessons of about staging's sizes (54 MB) it took 0.9 s on local Postgres 16
-- (scripts/learn-speed-bench.mjs prints it); staging's processor is some five times slower. Both tables are locked
-- first, in one statement, and no lock is waited for over 5 s; nor may one statement run over 60 s (a site much
-- larger than any today): then the file rolls back and the deploy is run again at a quiet hour. One ALTER per table,
-- so each is rewritten once, and the indexes are dropped first, so they are not built again.
SET LOCAL lock_timeout = '5s';
SET LOCAL statement_timeout = '60s';

LOCK TABLE practice_problems, prep_lessons IN ACCESS EXCLUSIVE MODE;

DROP INDEX IF EXISTS practice_problems_search_idx;
DROP INDEX IF EXISTS prep_lessons_search_idx;

ALTER TABLE practice_problems
  ADD COLUMN question_kind      text     GENERATED ALWAYS AS (question ->> 'kind') STORED,
  ADD COLUMN question_language  text     GENERATED ALWAYS AS (question ->> 'language') STORED,
  ADD COLUMN question_languages jsonb    GENERATED ALWAYS AS (nullif(question -> 'languages', 'null'::jsonb)) STORED,
  ADD COLUMN title_en           text     GENERATED ALWAYS AS (translations -> 'en' ->> 'title') STORED,
  ADD COLUMN title_hinglish     text     GENERATED ALWAYS AS (translations -> 'hi-Latn' ->> 'title') STORED,
  ADD COLUMN title_words        tsvector GENERATED ALWAYS AS (to_tsvector('simple'::regconfig, title || ' ' || coalesce(translations -> 'hi-Latn' ->> 'title', ''))) STORED;

ALTER TABLE prep_lessons
  ADD COLUMN title_en       text     GENERATED ALWAYS AS (translations -> 'en' ->> 'title') STORED,
  ADD COLUMN title_hinglish text     GENERATED ALWAYS AS (translations -> 'hi-Latn' ->> 'title') STORED,
  ADD COLUMN title_words    tsvector GENERATED ALWAYS AS (to_tsvector('simple'::regconfig, title || ' ' || coalesce(translations -> 'hi-Latn' ->> 'title', ''))) STORED;

-- The new columns have no statistics yet, and the planner would guess until autovacuum comes by.
ANALYZE practice_problems, prep_lessons;
