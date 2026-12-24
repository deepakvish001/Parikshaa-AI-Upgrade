-- Replies are told to the learner (tracker rows 146(3) and 147, lane N): what is new for them, counted in Learn, and one
-- message by e-mail and browser push. Uses nothing of the other lanes' files.
--
-- learn_notice_prefs: which kinds a learner wants; no row: the help desk's alone. learn_notices: one thing to tell one
-- learner, by the ids of what it is about and never its words, which are read when the message goes (so nothing of a post
-- hidden since goes with it). learn_notice_mails: one message, which may hold several of them; a learner's messages of a
-- day are counted here. learn_thread_follows: a discussion a learner wrote in that somebody else has replied in, with when
-- they last read it.
--
-- New tables, and one nullable column. The foreign keys lock organisations, learners and practice_comments SHARE ROW EXCLUSIVE until the
-- file commits; no lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_notice_prefs (
  org_id      text        NOT NULL REFERENCES organisations (id),
  learner_id  text        NOT NULL REFERENCES learners (id),
  help        boolean     NOT NULL DEFAULT true,
  replies     boolean     NOT NULL DEFAULT false,
  decisions   boolean     NOT NULL DEFAULT false,
  editorials  boolean     NOT NULL DEFAULT false,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, learner_id)
);

CREATE TABLE learn_notice_mails (
  org_id      text        NOT NULL REFERENCES organisations (id),
  -- The outbox item that sends it (0006).
  id          text        NOT NULL CHECK (length(id) BETWEEN 1 AND 300),
  learner_id  text        NOT NULL REFERENCES learners (id),
  -- The day in India it was put together on: the limit is a day's.
  day         date        NOT NULL,
  -- Set just before each way is tried, and cleared when it is refused: a second try sends only what the first did not.
  pushed_at   timestamptz,
  emailed_at  timestamptz,
  created_at  timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id)
);
CREATE INDEX learn_notice_mails_day ON learn_notice_mails (org_id, learner_id, day);

CREATE TABLE learn_notices (
  org_id      text        NOT NULL REFERENCES organisations (id),
  learner_id  text        NOT NULL REFERENCES learners (id),
  -- Made from what happened, so the same thing is one notice however often it is written.
  id          text        NOT NULL CHECK (length(id) BETWEEN 1 AND 300),
  kind        text        NOT NULL CHECK (kind IN ('help', 'replies', 'decisions', 'editorials')),
  about       text        NOT NULL CHECK (about IN ('message', 'status', 'post', 'comment', 'experience', 'story', 'solution', 'proctored', 'practice')),
  ref_id      text        NOT NULL CHECK (length(ref_id) BETWEEN 1 AND 200),
  -- For a decision, what it was; for a status, the new one.
  outcome     text        CHECK (length(outcome) BETWEEN 1 AND 40),
  created_at  timestamptz NOT NULL,
  -- The message that took it, whether or not there was still something to say. Null: waiting.
  mail_id     text        CHECK (length(mail_id) BETWEEN 1 AND 300),
  PRIMARY KEY (org_id, learner_id, id)
);
CREATE INDEX learn_notices_waiting ON learn_notices (org_id, learner_id) WHERE mail_id IS NULL;

CREATE TABLE learn_thread_follows (
  org_id      text        NOT NULL,
  learner_id  text        NOT NULL REFERENCES learners (id),
  thread_id   text        NOT NULL,
  -- Up to the reply they have read; and when somebody else last replied.
  seen_at     timestamptz NOT NULL,
  news_at     timestamptz NOT NULL,
  PRIMARY KEY (org_id, learner_id, thread_id),
  FOREIGN KEY (org_id, thread_id) REFERENCES practice_comments (org_id, id)
);
CREATE INDEX learn_thread_follows_news ON learn_thread_follows (org_id, learner_id) WHERE news_at > seen_at;

-- A notification now carries the first line of an answer, so a browser gets none after its session is signed out: which
-- session asked for it (learner_sessions.token_hash). Null: a subscription from before this file, which goes on.
ALTER TABLE prep_push_subscriptions ADD COLUMN session_hash text;

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_notice_prefs, learn_notice_mails, learn_notices, learn_thread_follows TO parikshaa_app;

DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_notice_prefs', 'learn_notice_mails', 'learn_notices', 'learn_thread_follows'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
END $$;
-- A learner sets what they are told, and reads no one else's.
CREATE POLICY learn_notice_prefs_own ON learn_notice_prefs
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
