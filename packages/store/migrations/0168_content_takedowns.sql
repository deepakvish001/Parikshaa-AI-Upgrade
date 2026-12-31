-- Takedowns (docs/OPERATIONS.md "Taking content down"; PREP-TRACKER 220; plan R12, P41): a problem, a lesson, a project
-- or a lab taken away from learners at once, whatever still points at it, and put back as it was.
--
-- `published = false` was not enough: a hidden problem was still asked by the quizzes, sets, contests, stage tests and
-- battles that name it, whose reads run in the staff's scope, and the next import of its item published it again.
--
-- 1. taken_down_at on the four tables: when it was taken down; null, it is not. Nothing else of the row changes, so
--    putting it back is clearing this.
-- 2. A restrictive policy on each: no read finds a row taken down, in any scope, unless the transaction says it may
--    (`parikshaa.takedowns` = 'seen': publishing content, and the takedowns themselves). So a new version can be
--    published while an item is down, and stays down with it.
-- 3. content_takedowns: what was taken down, why, by whom, and when it was put back. Staff only. No complainant's name
--    or address belongs here: `reference` says which mail or letter it was.
-- 4. An open picture of a problem taken down is not served (content_media_open runs as the tables' owner, past 2).
--
-- Safe while the previous API serves: with nothing taken down, every policy lets every row through. Locks: the four
-- tables are held ACCESS EXCLUSIVE for the moment a column with no default and a policy are added; no row is written.
-- No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['practice_problems', 'prep_lessons', 'learn_projects', 'learn_labs'] LOOP
    EXECUTE format('ALTER TABLE %I ADD COLUMN taken_down_at timestamptz', t);
    EXECUTE format($p$CREATE POLICY %s_taken_down ON %I AS RESTRICTIVE FOR SELECT
      USING (taken_down_at IS NULL OR current_setting('parikshaa.takedowns', true) = 'seen')$p$, t, t);
  END LOOP;
END $$;

CREATE TABLE content_takedowns (
  org_id         text        NOT NULL REFERENCES organisations (id),
  id             text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  kind           text        NOT NULL CHECK (kind IN ('problem', 'lesson', 'project', 'lab')),
  target_id      text        NOT NULL CHECK (length(target_id) BETWEEN 1 AND 200),
  slug           text        NOT NULL CHECK (length(slug) BETWEEN 1 AND 200),
  title          text        NOT NULL,
  -- A lesson's quiz and hands-on problems, taken down with it.
  with_problems  text[]      NOT NULL DEFAULT '{}',
  reason         text        NOT NULL CHECK (reason IN ('copyright', 'wrong', 'unlawful', 'other')),
  note           text        NOT NULL DEFAULT '' CHECK (length(note) <= 1000),
  reference      text        NOT NULL DEFAULT '' CHECK (length(reference) <= 200),
  taken_down_at  timestamptz NOT NULL,
  taken_down_by  text        NOT NULL CHECK (length(taken_down_by) BETWEEN 1 AND 200),
  put_back_at    timestamptz,
  put_back_by    text        CHECK (length(put_back_by) BETWEEN 1 AND 200),
  put_back_note  text        NOT NULL DEFAULT '' CHECK (length(put_back_note) <= 1000),
  PRIMARY KEY (org_id, id),
  CHECK ((put_back_at IS NULL) = (put_back_by IS NULL))
);
-- Down once at a time.
CREATE UNIQUE INDEX content_takedowns_down_idx ON content_takedowns (org_id, kind, target_id) WHERE put_back_at IS NULL;
CREATE INDEX content_takedowns_when_idx ON content_takedowns (org_id, taken_down_at DESC);

ALTER TABLE content_takedowns ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON content_takedowns AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY content_takedowns_staff ON content_takedowns
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, UPDATE ON content_takedowns TO parikshaa_app;

-- As 0082 wrote it, and not of a problem taken down. The same signature, so its grants stay.
CREATE OR REPLACE FUNCTION content_media_open(wanted char(64), small boolean DEFAULT false)
  RETURNS TABLE (sha256 char(64), mime text, object_key text, inline_bytes bytea)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp
AS $$
  SELECT CASE WHEN small AND m.small_sha256 IS NOT NULL THEN m.small_sha256 ELSE m.sha256 END,
         m.mime,
         CASE WHEN small AND m.small_sha256 IS NOT NULL THEN m.small_object_key ELSE m.object_key END,
         CASE WHEN small AND m.small_sha256 IS NOT NULL THEN m.small_inline_bytes ELSE m.inline_bytes END
    FROM content_media m
   WHERE m.sha256 = wanted AND m.blocked_at IS NULL
     AND EXISTS (
       SELECT 1 FROM content_media_uses u
         JOIN practice_problems p ON p.org_id = u.org_id AND p.id = u.problem_id
        WHERE u.org_id = m.org_id AND u.sha256 = m.sha256
          AND u.locked_with = 'statement' AND u.tier = 'public' AND u.hidden_at IS NULL
          AND p.published AND p.taken_down_at IS NULL
          AND NOT EXISTS (
            SELECT 1 FROM content_items l, jsonb_each_text(l.children) c
             WHERE l.org_id = u.org_id AND l.namespace = 'lesson' AND c.value = u.problem_id))
   LIMIT 1
$$;
