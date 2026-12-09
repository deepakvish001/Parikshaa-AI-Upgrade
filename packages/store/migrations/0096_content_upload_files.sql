-- The picture files an upload brought, as uploaded, from its intake until the worker phase has encoded them (plan
-- P18; docs/learn/launch/F3-media.md §3.3 with F3-A8; lane 3A of docs/learn/launch/STAGING-FINISH.md).
--
-- The upload's request only reads a picture's header (M1-M5, content-media-inspect.ts) and hashes it: the decode
-- and the re-encode (M6) run in the worker phase, in a child process, one at a time per organisation, so a ZIP of 60
-- pictures is answered in under 2 s. Between the two the file has to be where every server can read it, through a
-- restart: here, one row per distinct file of the upload, named by its SHA-256 (content_upload_items.media names it
-- so). The worker reads it, the library (content_media, 0082) keeps the encoded picture, and an upload's files go
-- once none of its items waits any more (ContentStore.finishItem, supersedeWaiting): at most 18 MiB a console upload
-- (the bundle's limit, F3-A8) and 128 MiB a repository import (REPO_IMPORT_MAX_PICTURE_BYTES, content-media-refs.ts),
-- for minutes. Never read for a learner.
--
-- Staff only, as 0075 and 0082. Independent of the other planned migrations: it refers to content_uploads (0075)
-- only. Proctored contests take 0091-0095 (STAGING-FINISH §5, 8 Dec 2026); this one runs after whichever are there
-- (migrate.ts applies every file not yet applied, in name order).
--
-- Locks: a new table; its foreign key takes a SHARE ROW EXCLUSIVE lock on content_uploads until the file commits (one
-- transaction, migrate.ts): an upload being recorded waits, nothing else. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE content_upload_files (
  org_id        text        NOT NULL,
  upload_id     text        NOT NULL,
  -- SHA-256 of the file as uploaded: what content_upload_items.media names it by.
  source_sha256 char(64)    NOT NULL CHECK (source_sha256 ~ '^[0-9a-f]{64}$'),
  -- At most 5 MiB a file (M3).
  bytes         bytea       NOT NULL CHECK (octet_length(bytes) BETWEEN 1 AND 5242880),
  created_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, upload_id, source_sha256),
  FOREIGN KEY (org_id, upload_id) REFERENCES content_uploads (org_id, id) ON DELETE CASCADE
);

-- The 0075 pattern: tenant isolation, and staff only.
ALTER TABLE content_upload_files ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON content_upload_files AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY content_upload_files_staff ON content_upload_files
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');

GRANT SELECT, INSERT, DELETE ON content_upload_files TO parikshaa_app;
