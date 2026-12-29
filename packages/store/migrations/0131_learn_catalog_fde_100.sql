-- The "FDE 100" study plan (track plan-fde-100) in the Learn catalogs copied from the built-in one before it had it
-- (@parikshaa/core learn-catalog-default.ts; the console's "use the launch courses"), as 0123 did for Machine Learning.
--
-- A site whose catalog has another of our study plans (a sheet of a track plan-…) gets it after its last sheet,
-- published: a sheet shows only once its track has something published (learn-catalog.ts). One that has a sheet at its
-- address, or a node with its id, keeps its own. A site with no rows is served the built-in catalog, which has it.
--
-- Safe while the previous API serves: rows of one small table, in shapes it reads already.
SET LOCAL lock_timeout = '5s';

WITH site AS (
  SELECT org_id, max(position) AS last FROM learn_catalog_nodes WHERE kind = 'sheet' GROUP BY org_id
  HAVING bool_or(source ->> 'type' = 'track' AND source ->> 'track' LIKE 'plan-%')
)
INSERT INTO learn_catalog_nodes (org_id, id, kind, slug, position, text_language, title, subtitle, translations, meta, source, published, updated_by)
SELECT s.org_id, 'sheet-plan-fde-100', 'sheet', 'fde-100', s.last + 1, 'en', 'FDE 100', 'The forward deployed engineer''s list: data, APIs, AI features, bugs and the customer.', '{"hi-Latn":{"title":"FDE 100","subtitle":"Forward deployed engineer ki list: data, API, AI features, bugs aur customer."}}'::jsonb,
       '{"group":"plan-interview","codeLang":null,"tone":"teal","motif":"waves","label":"FDE","badge":null,"stats":{"minutes":null},"default":false,"pinnable":true,"faq":[],"levels":[{"tier":1,"label":"Warm-up","difficulties":["easy"]},{"tier":2,"label":"Steady","difficulties":["medium"]},{"tier":3,"label":"Stretch","difficulties":["hard"]}],"opening":"list"}'::jsonb,
       '{"type":"track","track":"plan-fde-100","from":null,"to":null}'::jsonb, true, 'built-in'
  FROM site s
 WHERE NOT EXISTS (SELECT 1 FROM learn_catalog_nodes x WHERE x.org_id = s.org_id AND (x.id = 'sheet-plan-fde-100' OR (x.kind = 'sheet' AND x.slug = 'fde-100')));
