-- Learn's announcements (TUF-PARITY-PLAN §2 item 4, §4 TP0; Learn owns 0097-0109): one quiet line at the top of
-- Learn's pages, written by staff in English, Hinglish and Hindi (English required, the others may wait and are
-- flagged as missing), shown from `starts_at` until `ends_at`, to everyone or only to signed-in learners, and closable
-- by a learner when `dismissible`. The shape is @parikshaa/core learn-announcement.ts; the API checks it before
-- saving. Not the exam's `announcements` (0008), which an invigilator sends to one sitting.
--
-- Every learner's Learn reads the live ones (GET /practice/:site/announcement, open), so anyone in the
-- organisation's scope may read them; only staff write them. A learner's "closed" is theirs alone
-- (learn_announcement_dismissals): written and read in their own scope, gone with the announcement, and with them
-- (PracticeStore.eraseLearner).
--
-- Locks: two new tables; their foreign keys take SHARE ROW EXCLUSIVE locks on organisations and learners until the
-- file commits (one transaction, migrate.ts): an organisation or a learner being created waits, nothing else. No lock
-- is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_announcements (
  org_id      text        NOT NULL REFERENCES organisations (id),
  id          text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  -- {"en": "...", "hg": "...", "hi": "..."}; "" where a language is not written yet.
  text        jsonb       NOT NULL CHECK (jsonb_typeof(text) = 'object' AND octet_length(text::text) <= 4096),
  -- null, or {"href": "/…" | "https://…", "label": {"en", "hg", "hi"}}.
  link        jsonb       CHECK (link IS NULL OR (jsonb_typeof(link) = 'object' AND octet_length(link::text) <= 2048)),
  starts_at   timestamptz,
  ends_at     timestamptz CHECK (ends_at IS NULL OR starts_at IS NULL OR ends_at > starts_at),
  audience    text        NOT NULL CHECK (audience IN ('all', 'signed_in')),
  dismissible boolean     NOT NULL,
  enabled     boolean     NOT NULL,
  -- Bumped by every save: the console's save carries the version it read.
  version     integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by  text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  created_at  timestamptz NOT NULL DEFAULT now(),
  updated_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id)
);

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_announcements TO parikshaa_app;

-- Tenant isolation (the 0075 pattern); read in any scope of the organisation, written by staff only.
ALTER TABLE learn_announcements ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_announcements AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_announcements_read ON learn_announcements FOR SELECT USING (true);
CREATE POLICY learn_announcements_staff_insert ON learn_announcements FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_announcements_staff_update ON learn_announcements FOR UPDATE
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY learn_announcements_staff_delete ON learn_announcements FOR DELETE
  USING (current_setting('parikshaa.actor', true) = 'staff');

CREATE TABLE learn_announcement_dismissals (
  org_id          text        NOT NULL,
  announcement_id text        NOT NULL,
  learner_id      text        NOT NULL REFERENCES learners (id),
  dismissed_at    timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id, announcement_id),
  FOREIGN KEY (org_id, announcement_id) REFERENCES learn_announcements (org_id, id) ON DELETE CASCADE
);
-- The cascade from a deleted announcement.
CREATE INDEX learn_announcement_dismissals_announcement_idx ON learn_announcement_dismissals (org_id, announcement_id);

GRANT SELECT, INSERT, DELETE ON learn_announcement_dismissals TO parikshaa_app;

ALTER TABLE learn_announcement_dismissals ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON learn_announcement_dismissals AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY learn_announcement_dismissals_staff ON learn_announcement_dismissals
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
-- A learner closes their own, and reads which they closed.
CREATE POLICY learn_announcement_dismissals_own ON learn_announcement_dismissals
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
