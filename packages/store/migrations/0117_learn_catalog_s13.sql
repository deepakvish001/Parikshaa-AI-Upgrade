-- Stage S13 (CP 4: Candidate Master to Master) in the Learn catalogs copied from the built-in one before it had S13
-- (@parikshaa/core learn-catalog-default.ts; the console's "use the launch courses").
--
-- A course or a sheet of the track dsa-cp that has a section for S12 and none for S13 gets one after S12's, as published
-- as S12's; a course that ended at S12 ends at S13. The built-in words that count the stages or name the last rating are
-- brought up to date only where the site still has them word for word: what staff wrote stays theirs. A site with no
-- rows of its own is not touched: it is served the built-in catalog, which has S13.
--
-- Safe while the previous API serves: rows of one small table, in shapes it reads already.
SET LOCAL lock_timeout = '5s';

CREATE TEMP TABLE s13_owner ON COMMIT DROP AS
SELECT n.org_id, n.id AS owner_id, s.position, s.published
  FROM learn_catalog_nodes n
  JOIN learn_catalog_nodes s ON s.org_id = n.org_id AND s.parent_id = n.id AND s.kind = 'section' AND s.source ->> 'stage' = 'S12'
 WHERE n.kind IN ('course', 'sheet') AND n.source ->> 'type' = 'track' AND n.source ->> 'track' = 'dsa-cp'
   AND (n.source ->> 'to' IS NULL OR n.source ->> 'to' = 'S12')
   AND length(n.id) <= 60
   AND NOT EXISTS (SELECT 1 FROM learn_catalog_nodes x WHERE x.org_id = n.org_id AND ((x.parent_id = n.id AND x.source ->> 'stage' = 'S13') OR x.id = n.id || '-s13'));

-- Sections staff put after S12's stay after S13's.
UPDATE learn_catalog_nodes x SET position = x.position + 1, version = x.version + 1, updated_at = now()
  FROM s13_owner o WHERE x.org_id = o.org_id AND x.parent_id = o.owner_id AND x.position > o.position;

INSERT INTO learn_catalog_nodes (org_id, id, kind, parent_id, position, text_language, title, translations, source, published, updated_by)
SELECT DISTINCT ON (org_id, owner_id) org_id, owner_id || '-s13', 'section', owner_id, position + 1, 'en', 'CP 4: Candidate Master to Master (CF 2200-2500)',
       '{"hi-Latn": {"title": "CP 4: Candidate Master se Master (CF 2200-2500)"}}'::jsonb, '{"stage": "S13"}'::jsonb, published, 'built-in'
  FROM s13_owner ORDER BY org_id, owner_id, position DESC;

UPDATE learn_catalog_nodes n SET source = jsonb_set(n.source, '{to}', '"S13"'), version = n.version + 1, updated_at = now()
  FROM (SELECT DISTINCT org_id, owner_id FROM s13_owner) o
 WHERE n.org_id = o.org_id AND n.id = o.owner_id AND n.kind = 'course' AND n.source ->> 'to' = 'S12';

-- The built-in lines, in both languages, on the courses above and on the roadmap's steps.
WITH line (was, now) AS (VALUES
  ('All 13 stages in C++: from your first program to interviews, contests and ICPC.', 'All 14 stages in C++: from your first program to interviews, contests and ICPC.'),
  ('Saare 13 stage C++ me: pehle program se interview, contest aur ICPC tak.', 'Saare 14 stage C++ me: pehle program se interview, contest aur ICPC tak.'),
  ('All 13 stages in Java: from your first program to interviews, contests and ICPC.', 'All 14 stages in Java: from your first program to interviews, contests and ICPC.'),
  ('Saare 13 stage Java me: pehle program se interview, contest aur ICPC tak.', 'Saare 14 stage Java me: pehle program se interview, contest aur ICPC tak.'),
  ('Codeforces 1300 to 2200, contest craft and ICPC, in C++.', 'Codeforces 1300 to 2500, contest craft and ICPC, in C++.'),
  ('Codeforces 1300 se 2200, contest craft aur ICPC, C++ me.', 'Codeforces 1300 se 2500, contest craft aur ICPC, C++ me.'),
  ('Codeforces 1300 to 2200, contest craft and ICPC, in Java.', 'Codeforces 1300 to 2500, contest craft and ICPC, in Java.'),
  ('Codeforces 1300 se 2200, contest craft aur ICPC, Java me.', 'Codeforces 1300 se 2500, contest craft aur ICPC, Java me.'),
  ('Codeforces 1300 to 2200, contest craft and ICPC.', 'Codeforces 1300 to 2500, contest craft and ICPC.'),
  ('Codeforces 1300 se 2200, contest craft aur ICPC.', 'Codeforces 1300 se 2500, contest craft aur ICPC.'),
  ('All 13 stages in one course, in C++ or in Java.', 'All 14 stages in one course, in C++ or in Java.'),
  ('Saare 13 stage ek course me, C++ ya Java me.', 'Saare 14 stage ek course me, C++ ya Java me.')
), changed AS (
  SELECT n.org_id, n.id, a.now AS subtitle, b.now AS hinglish
    FROM learn_catalog_nodes n
    LEFT JOIN line a ON a.was = n.subtitle
    LEFT JOIN line b ON b.was = n.translations #>> '{hi-Latn,subtitle}'
   WHERE n.kind IN ('course', 'step') AND (a.now IS NOT NULL OR b.now IS NOT NULL)
     AND n.org_id IN (SELECT org_id FROM s13_owner)
)
UPDATE learn_catalog_nodes n
   SET subtitle = COALESCE(c.subtitle, n.subtitle),
       translations = CASE WHEN c.hinglish IS NULL THEN n.translations ELSE jsonb_set(n.translations, '{hi-Latn,subtitle}', to_jsonb(c.hinglish)) END,
       version = n.version + 1, updated_at = now()
  FROM changed c WHERE n.org_id = c.org_id AND n.id = c.id;
