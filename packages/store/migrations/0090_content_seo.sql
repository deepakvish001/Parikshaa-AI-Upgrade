-- Search fields for a published problem's and lesson's page (tracker 142w,
-- docs/content/CONTENT-FORMAT.md §2j; lane 2A of
-- docs/learn/launch/STAGING-FINISH.md).
--
-- An item's `seo` ({"title", "description", "keywords"}, English only) was kept
-- with the item alone until now (content_items.item). Publishing writes it to
-- the row it publishes the item to (content-uploads.ts SiteWriter,
-- content-store.ts setSeo), and the learner API serves it with the page (lane
-- 2C). NULL: the item gives none (every S0-S5 item today), or the row was not
-- published from an item (a starter pack, the console).
--
-- No new policy and no new grant: the column is on rows that already have
-- row-level security, and search fields are for the public page. A learner
-- reads a published problem's or lesson's, as its title.
--
-- The CHECK holds the shape the store writes (content-store.ts contentSeo: a
-- title of 10-60 characters, a description of 120-155, 4-8 keywords of up to
-- 60): an object of those three keys alone, its JSON at most 4 KB (60 + 155 +
-- 8 x 60 characters, 4 bytes each at most, and the keys), so a bug cannot put
-- a page's worth in every row.
--
-- 0090 is the number lane 2A's plan gives it; it needs nothing after 0089 and
-- runs after it (migrate.ts applies every file not yet applied, in name order).
--
-- Locks: one transaction (migrate.ts). ADD COLUMN without a default rewrites
-- no table; each CHECK is checked by one scan of its table, every value NULL
-- (staging, 3 Dec 2026: 2,839 problems, 120 lessons). The two tables learners
-- read are locked together, so no lock is waited for over 5 s: then the file
-- rolls back and the deploy is run again (0079).
SET LOCAL lock_timeout = '5s';

LOCK TABLE practice_problems, prep_lessons IN ACCESS EXCLUSIVE MODE;

ALTER TABLE practice_problems
  ADD COLUMN seo jsonb,
  ADD CONSTRAINT practice_problems_seo_ok CHECK (
    seo IS NULL
    OR (jsonb_typeof(seo) = 'object'
        AND (seo - ARRAY['title', 'description', 'keywords']) = '{}'::jsonb
        AND octet_length(seo::text) <= 4096));

ALTER TABLE prep_lessons
  ADD COLUMN seo jsonb,
  ADD CONSTRAINT prep_lessons_seo_ok CHECK (
    seo IS NULL
    OR (jsonb_typeof(seo) = 'object'
        AND (seo - ARRAY['title', 'description', 'keywords']) = '{}'::jsonb
        AND octet_length(seo::text) <= 4096));
