-- Pictures in Learn content: problem statements, MCQ stems and options,
-- explanations, editorials and lessons (plan P11; docs/learn/launch/F3-media.md
-- §3.4 with amendments F3-A1, A2, A4, A7, A11, A15; plan D1 for the library
-- columns; lane 2H of docs/learn/launch/STAGING-FINISH.md).
--
-- A picture comes in a content bundle, is checked by its header and
-- re-encoded (content-media-inspect.ts, content-media-encode.ts) to WebP at
-- most 1600 px a side, with an 800 px copy when it is larger than that. The
-- bytes go to the private bucket learn-media (Postgres only when there is no
-- bucket: development and CI); this table is the library, one row per picture
-- per organisation, by the SHA-256 of the bytes served.
--
-- Staff only, like 0075 and 0081: there is no learner policy, so a learner's
-- scope reads nothing here. A learner gets a picture through the API, which
-- calls one of the two functions at the end of this file: content_media_open
-- for a picture anyone who can see the page may fetch (the statement of a
-- published public problem), content_media_signed after it has checked a
-- signature it minted behind the same lock as the text.
--
-- Independent of the other planned migrations (docs/learn/launch/PLAN.md §3):
-- it refers to organisations, practice_problems, prep_lessons, content_items
-- and content_upload_items (0075) only. It does not need 0077 (lesson
-- children) or 0080 (content_versions), which are not built: a lesson's quiz
-- and hands-on problems are found through content_items.children instead.
-- Staging took 0088 to 0090 first; this one runs after them (migrate.ts applies
-- every file not yet applied, in name order).
--
-- Locks: the foreign keys take a SHARE ROW EXCLUSIVE lock on
-- practice_problems and prep_lessons, and the two new columns and the index
-- an ACCESS EXCLUSIVE then a SHARE lock on content_items and
-- content_upload_items, until the file commits (one transaction, migrate.ts).
-- The columns have constant defaults, so no table is rewritten. No lock is
-- waited for over 5 s: then the file rolls back and the deploy is run again.
SET LOCAL lock_timeout = '5s';

-- --- the library --------------------------------------------------------------------------------

CREATE TABLE content_media (
  org_id              text        NOT NULL REFERENCES organisations (id),
  -- SHA-256 of the bytes served (the 1600 px rendition): the picture's name everywhere.
  sha256              char(64)    NOT NULL CHECK (sha256 ~ '^[0-9a-f]{64}$'),
  -- SHA-256 of the file as uploaded: the same upload is never encoded twice,
  -- and a picture taken down stays down (content_media_blocklist).
  source_sha256       char(64)    NOT NULL CHECK (source_sha256 ~ '^[0-9a-f]{64}$'),
  -- The encoder's settings version (content-media-encode.ts MEDIA_PIPELINE).
  pipeline            smallint    NOT NULL CHECK (pipeline >= 1),
  mime                text        NOT NULL CHECK (mime = 'image/webp'),
  width               integer     NOT NULL CHECK (width BETWEEN 1 AND 1600),
  height              integer     NOT NULL CHECK (height BETWEEN 1 AND 1600),
  -- At most 600 KB out (plan O12, F3-A15).
  bytes               integer     NOT NULL CHECK (bytes BETWEEN 1 AND 614400),
  -- In the bucket (object_key) or, without one, here (inline_bytes): never both.
  object_key          text,
  inline_bytes        bytea,
  -- The 800 px rendition, for phones (F3-A15): only when the picture is
  -- larger than 800 px on its long side, else every small_ column is NULL and
  -- the 1600 px one is served for both.
  small_sha256        char(64)    CHECK (small_sha256 ~ '^[0-9a-f]{64}$'),
  small_width         integer     CHECK (small_width BETWEEN 1 AND 800),
  small_height        integer     CHECK (small_height BETWEEN 1 AND 800),
  small_bytes         integer     CHECK (small_bytes BETWEEN 1 AND 614400),
  small_object_key    text,
  small_inline_bytes  bytea,
  -- The library's own name for it (the first file name), and the alt the
  -- console's picker fills in (plan D1); a use has its own alt.
  name                text        NOT NULL CHECK (length(name) BETWEEN 1 AND 200),
  default_alt         jsonb       NOT NULL DEFAULT '{}' CONSTRAINT content_media_default_alt_ok CHECK (
                        CASE WHEN jsonb_typeof(default_alt) = 'object'
                             THEN (default_alt - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
                                  AND (NOT default_alt ? 'en' OR (jsonb_typeof(default_alt->'en') = 'string' AND length(default_alt->>'en') BETWEEN 1 AND 300))
                                  AND (NOT default_alt ? 'hi-Latn' OR (jsonb_typeof(default_alt->'hi-Latn') = 'string' AND length(default_alt->>'hi-Latn') BETWEEN 1 AND 300))
                             ELSE false END),
  -- The upload it came with; NULL when it was added in the console.
  first_upload_id     text,
  created_by_id       text        NOT NULL CHECK (length(created_by_id) BETWEEN 1 AND 200),
  created_by_name     text        NOT NULL CHECK (length(created_by_name) BETWEEN 1 AND 200),
  created_at          timestamptz NOT NULL DEFAULT now(),
  -- When its last use went away; NULL while a published item or a current
  -- version uses it. The sweep deletes it 30 days later.
  released_at         timestamptz DEFAULT now(),
  -- Retired: kept for what uses it, refused to anything new (M10).
  retired_at          timestamptz,
  retired_by_id       text        CHECK (length(retired_by_id) BETWEEN 1 AND 200),
  retired_by_name     text        CHECK (length(retired_by_name) BETWEEN 1 AND 200),
  -- Taken down (two people, plan P33): served to no one, and its source is on the blocklist.
  blocked_at          timestamptz,
  blocked_approval_id text        CHECK (length(blocked_approval_id) BETWEEN 1 AND 200),
  PRIMARY KEY (org_id, sha256),
  UNIQUE (org_id, source_sha256, pipeline),
  -- An object key is the organisation and the hash, so what a key holds can be
  -- checked against the hash on every read (F3-A4), and two organisations
  -- never share an object.
  CONSTRAINT content_media_one_place CHECK ((object_key IS NULL) <> (inline_bytes IS NULL)),
  CONSTRAINT content_media_object_key_ok CHECK (object_key IS NULL OR object_key = org_id || '/' || sha256 || '.webp'),
  CONSTRAINT content_media_inline_size CHECK (inline_bytes IS NULL OR octet_length(inline_bytes) = bytes),
  CONSTRAINT content_media_small_all_or_none CHECK (
    (small_sha256 IS NULL) = (small_width IS NULL) AND (small_sha256 IS NULL) = (small_height IS NULL)
    AND (small_sha256 IS NULL) = (small_bytes IS NULL)),
  CONSTRAINT content_media_small_place CHECK (
    CASE WHEN small_sha256 IS NULL THEN small_object_key IS NULL AND small_inline_bytes IS NULL
         ELSE (small_object_key IS NULL) = (object_key IS NULL) AND (small_inline_bytes IS NULL) = (inline_bytes IS NULL) END),
  CONSTRAINT content_media_small_key_ok CHECK (small_object_key IS NULL OR small_object_key = org_id || '/' || sha256 || '-800.webp'),
  CONSTRAINT content_media_small_inline_size CHECK (small_inline_bytes IS NULL OR octet_length(small_inline_bytes) = small_bytes),
  CONSTRAINT content_media_small_smaller CHECK (small_width IS NULL OR (greatest(width, height) > 800 AND greatest(small_width, small_height) <= 800)),
  CONSTRAINT content_media_retired_by CHECK ((retired_at IS NULL) = (retired_by_id IS NULL) AND (retired_at IS NULL) = (retired_by_name IS NULL))
);
-- The sweep's look-up: what was released, and when.
CREATE INDEX content_media_released_idx ON content_media (org_id, released_at) WHERE released_at IS NOT NULL;
-- The serving functions look a picture up by its hash alone, in any organisation.
CREATE INDEX content_media_sha_idx ON content_media (sha256);
-- The library's list, newest first (keyset by created_at, sha256).
CREATE INDEX content_media_recent_idx ON content_media (org_id, created_at DESC, sha256 DESC);

-- --- where a published problem or lesson shows a picture -------------------------------------
-- Written at publish (P20b), in the publish's transaction, like 0081's visuals.
-- locked_with says which lock opens it: a problem's statement (open when the
-- problem is published and public), its editorial, or a lesson. A lesson's
-- picture is never open (F3-A1), nor one of a lesson's quiz or hands-on
-- problems, which take the lesson's lock (F3-A2): their uses say 'lesson'.
CREATE TABLE content_media_uses (
  org_id         text        NOT NULL REFERENCES organisations (id),
  id             text        NOT NULL CHECK (length(id) BETWEEN 1 AND 80),
  problem_id     text,
  lesson_id      text,
  -- The item's key for it: [[img:<key>]], or stem-1 to stem-4 for an MCQ's images.
  ref_key        text        NOT NULL CHECK (ref_key ~ '^[a-z0-9-]{1,40}$'),
  sha256         char(64)    NOT NULL,
  locked_with    text        NOT NULL CHECK (locked_with IN ('statement', 'editorial', 'lesson')),
  tier           text        NOT NULL CHECK (tier IN ('public', 'premium')),
  -- {"en": "...", "hi-Latn": "..."}: at least one, 1 to 300 characters each (the gate wants 15).
  alt            jsonb       NOT NULL CONSTRAINT content_media_uses_alt_ok CHECK (
                   CASE WHEN jsonb_typeof(alt) = 'object'
                        THEN alt <> '{}'::jsonb
                             AND (alt - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
                             AND (NOT alt ? 'en' OR (jsonb_typeof(alt->'en') = 'string' AND length(alt->>'en') BETWEEN 1 AND 300))
                             AND (NOT alt ? 'hi-Latn' OR (jsonb_typeof(alt->'hi-Latn') = 'string' AND length(alt->>'hi-Latn') BETWEEN 1 AND 300))
                        ELSE false END),
  caption        jsonb       NOT NULL DEFAULT '{}' CONSTRAINT content_media_uses_caption_ok CHECK (
                   CASE WHEN jsonb_typeof(caption) = 'object'
                        THEN (caption - ARRAY['en', 'hi-Latn']) = '{}'::jsonb
                             AND (NOT caption ? 'en' OR (jsonb_typeof(caption->'en') = 'string' AND length(caption->>'en') BETWEEN 1 AND 300))
                             AND (NOT caption ? 'hi-Latn' OR (jsonb_typeof(caption->'hi-Latn') = 'string' AND length(caption->>'hi-Latn') BETWEEN 1 AND 300))
                        ELSE false END),
  -- The content item and version it was published from.
  item_slug      text        NOT NULL CHECK (item_slug ~ '^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$'),
  item_version   integer     NOT NULL CHECK (item_version >= 1),
  -- Staff hid it: learners get the alt text. A new version does not show it again; only staff do.
  hidden_at      timestamptz,
  hidden_by_id   text        CHECK (length(hidden_by_id) BETWEEN 1 AND 200),
  hidden_by_name text        CHECK (length(hidden_by_name) BETWEEN 1 AND 200),
  hidden_reason  text        CHECK (length(hidden_reason) BETWEEN 1 AND 300),
  updated_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, problem_id, ref_key),
  UNIQUE (org_id, lesson_id, ref_key),
  CONSTRAINT content_media_uses_one_owner CHECK ((problem_id IS NULL) <> (lesson_id IS NULL)),
  -- A lesson's own pictures open with the lesson; a problem's with its statement, its editorial, or its lesson (a quiz or hands-on problem).
  CONSTRAINT content_media_uses_lock_of_owner CHECK (lesson_id IS NULL OR locked_with = 'lesson'),
  CONSTRAINT content_media_uses_hidden_by CHECK (
    (hidden_at IS NULL) = (hidden_by_id IS NULL) AND (hidden_at IS NULL) = (hidden_by_name IS NULL)
    AND (hidden_at IS NOT NULL OR hidden_reason IS NULL)),
  -- RESTRICT: a picture something shows cannot be deleted.
  FOREIGN KEY (org_id, sha256) REFERENCES content_media (org_id, sha256),
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id) ON DELETE CASCADE,
  FOREIGN KEY (org_id, lesson_id) REFERENCES prep_lessons (org_id, id) ON DELETE CASCADE
);
-- A picture's uses (the open check, "where is it used", the release bookkeeping).
CREATE INDEX content_media_uses_sha_idx ON content_media_uses (org_id, sha256);

-- --- drafts and uploads ------------------------------------------------------------------------
-- The current version's pictures (draft or published), so cleanup never takes a draft's.
ALTER TABLE content_items ADD COLUMN media char(64)[] NOT NULL DEFAULT '{}';
CREATE INDEX content_items_media_idx ON content_items USING gin (media);
-- Pictures resolved at intake, carried to the worker with the item:
-- {"<key>": {"sha256", "source_sha256", "width", "height"}, ...}.
ALTER TABLE content_upload_items ADD COLUMN media jsonb NOT NULL DEFAULT '{}'
  CONSTRAINT content_upload_items_media_ok CHECK (jsonb_typeof(media) = 'object' AND octet_length(media::text) <= 65536);

-- --- cleanup and takedown ------------------------------------------------------------------------
-- Objects to delete from the learn-media bucket (the proctor trash, 0066, is
-- for the other bucket and its sealed photos: kept apart on purpose).
CREATE TABLE content_media_trash (
  org_id     text        NOT NULL REFERENCES organisations (id),
  object_key text        NOT NULL CHECK (length(object_key) BETWEEN 1 AND 300),
  trashed_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, object_key)
);

-- Sources taken down (F3-A7): an upload of the same file is refused ("this
-- picture was taken down"), whatever the encoder makes of it.
CREATE TABLE content_media_blocklist (
  org_id         text        NOT NULL REFERENCES organisations (id),
  source_sha256  char(64)    NOT NULL CHECK (source_sha256 ~ '^[0-9a-f]{64}$'),
  approval_id    text        CHECK (length(approval_id) BETWEEN 1 AND 200),
  reason         text        CHECK (length(reason) BETWEEN 1 AND 300),
  blocked_by_id   text       NOT NULL CHECK (length(blocked_by_id) BETWEEN 1 AND 200),
  blocked_by_name text       NOT NULL CHECK (length(blocked_by_name) BETWEEN 1 AND 200),
  blocked_at     timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, source_sha256)
);

-- The 0075 pattern: tenant isolation, and staff only, on all four.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['content_media', 'content_media_uses', 'content_media_trash', 'content_media_blocklist']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
END $$;

GRANT SELECT, INSERT, UPDATE, DELETE ON content_media, content_media_uses TO parikshaa_app;
GRANT SELECT, INSERT, DELETE ON content_media_trash TO parikshaa_app;
GRANT SELECT, INSERT ON content_media_blocklist TO parikshaa_app;

-- --- serving -----------------------------------------------------------------------------------
-- What the API needs to serve one rendition: the hash its bytes must have
-- (checked after every bucket read, F3-A4), where they are, and their type.
-- small asks for the 800 px one; a picture without one gives its only one.

-- Open pictures (F3-A1, A2, A7): the statement of a published, public problem
-- that is not one of a lesson's quiz or hands-on problems, not hidden, and a
-- picture not taken down. Anyone may fetch these by hash: they are on a page
-- anyone may read. Never a lesson's, an editorial's, a premium or a draft's.
CREATE FUNCTION content_media_open(wanted char(64), small boolean DEFAULT false)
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
          AND p.published
          AND NOT EXISTS (
            SELECT 1 FROM content_items l, jsonb_each_text(l.children) c
             WHERE l.org_id = u.org_id AND l.namespace = 'lesson' AND c.value = u.problem_id))
   LIMIT 1
$$;

-- Any picture not taken down, by hash: the API calls it only after it has
-- checked a signature it minted behind the text's own lock (F3-A9).
CREATE FUNCTION content_media_signed(wanted char(64), small boolean DEFAULT false)
  RETURNS TABLE (sha256 char(64), mime text, object_key text, inline_bytes bytea)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp
AS $$
  SELECT CASE WHEN small AND m.small_sha256 IS NOT NULL THEN m.small_sha256 ELSE m.sha256 END,
         m.mime,
         CASE WHEN small AND m.small_sha256 IS NOT NULL THEN m.small_object_key ELSE m.object_key END,
         CASE WHEN small AND m.small_sha256 IS NOT NULL THEN m.small_inline_bytes ELSE m.inline_bytes END
    FROM content_media m
   WHERE m.sha256 = wanted AND m.blocked_at IS NULL
   LIMIT 1
$$;

-- An exam's picture by hash (0012) is not served when the same bytes were
-- taken down as a Learn picture (F3-A7): as served, or as uploaded. The same
-- signature, so its grants stay.
CREATE OR REPLACE FUNCTION question_media_by_hash(wanted char(64)) RETURNS TABLE (mime text, bytes bytea)
  LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp
AS $$
  SELECT q.mime, q.bytes FROM question_media q
   WHERE q.sha256 = wanted
     AND NOT EXISTS (SELECT 1 FROM content_media m WHERE m.org_id = q.org_id AND m.sha256 = q.sha256 AND m.blocked_at IS NOT NULL)
     AND NOT EXISTS (SELECT 1 FROM content_media_blocklist b WHERE b.org_id = q.org_id AND b.source_sha256 = q.sha256)
   LIMIT 1
$$;

-- Only the app may call them (F3-A11): not PUBLIC, and not Supabase's API
-- roles, which 0056 and 0058 lock out of everything else.
REVOKE ALL ON FUNCTION content_media_open(char, boolean), content_media_signed(char, boolean) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION content_media_open(char, boolean), content_media_signed(char, boolean) TO parikshaa_app;
DO $$
DECLARE r text;
BEGIN
  FOREACH r IN ARRAY ARRAY['anon', 'authenticated', 'service_role'] LOOP
    IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname = r) THEN
      EXECUTE format('REVOKE ALL ON FUNCTION content_media_open(char, boolean), content_media_signed(char, boolean), question_media_by_hash(char) FROM %I', r);
      EXECUTE format('REVOKE ALL ON content_media, content_media_uses, content_media_trash, content_media_blocklist FROM %I', r);
    END IF;
  END LOOP;
END $$;
