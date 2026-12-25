-- Where a track's item says it goes in its module (its content's `placement[].position`; CONTENT-FORMAT.md §1).
--
-- `prep_items.position` is only the item's index in its module, counted again at each save. The content's own position
-- tells a problem's chapter: a chapter's problems have the positions after its lesson's. Until now the lesson before a
-- problem said it; Learn also shows the chapters whose lesson is not written yet, with their problems
-- (packages/api curriculum-places.ts). Null for an item no content placed there (staff put it by hand).
--
-- Safe while the previous API serves: a nullable column without a default. A track saved by the previous API while this
-- is rolled out loses its places until its next import: its problems then show in their module, under no chapter.
SET LOCAL lock_timeout = '5s';

ALTER TABLE prep_items ADD COLUMN place numeric;

UPDATE prep_items i SET place = w.place
  FROM (
    SELECT c.org_id, c.problem_id, c.lesson_id, p ->> 'track' AS track, p ->> 'module' AS module, (p ->> 'position')::numeric AS place
      FROM content_items c
     CROSS JOIN LATERAL jsonb_array_elements(CASE WHEN jsonb_typeof(c.item -> 'placement') = 'array' THEN c.item -> 'placement' ELSE '[]' END) p
     WHERE c.published_version IS NOT NULL AND jsonb_typeof(p -> 'position') = 'number'
  ) w
  JOIN prep_tracks t ON t.org_id = w.org_id AND t.slug = w.track
  JOIN prep_modules m ON m.org_id = t.org_id AND m.track_id = t.id AND m.title = w.module
 WHERE i.org_id = m.org_id AND i.module_id = m.id
   AND ((i.problem_id IS NOT NULL AND i.problem_id = w.problem_id) OR (i.lesson_id IS NOT NULL AND i.lesson_id = w.lesson_id));
