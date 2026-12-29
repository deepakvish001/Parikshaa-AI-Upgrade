-- Friends in Battles (docs/learn/BATTLES.md, "Dost"): who asked whom, what friends write to each other, and a battle
-- offered to one friend.
--
-- 1. learn_friend_people: what a learner has here: the code others ask by, whether they agreed to write (18 or older),
--    and whether a moderator stopped them. Made the first time they open the page.
-- 2. learn_friends: one row for two learners, the smaller id first: asked, then friends.
-- 3. learn_friend_blocks: one way. While it stands neither can ask, write to or challenge the other.
-- 4. learn_friend_messages: kept 90 days (the hourly sweep), and gone with either account.
-- 5. learn_friend_reports: a message somebody reported, copied as it was: what the moderator reads, and nothing else of
--    the two's talk. Deleted 180 days after the decision.
-- 6. prep_battles.invited: a friend's battle offered to one learner by name, beside its link.
--
-- Safe while the previous API serves: new tables, and a column it does not name.
-- Locks: organisations and learners are held SHARE ROW EXCLUSIVE for the new foreign keys, prep_battles ACCESS EXCLUSIVE
-- for its columns. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_friend_people (
  org_id         text        NOT NULL REFERENCES organisations (id),
  learner_id     text        NOT NULL REFERENCES learners (id) ON DELETE CASCADE,
  code           text        NOT NULL CHECK (code ~ '^[a-z0-9]{10}$'),
  -- Their page last asked for news: "online".
  seen_at        timestamptz,
  -- "I am 18 or older", and the version of the words they agreed to.
  agreed_at      timestamptz,
  notice_version integer     CHECK (notice_version >= 1),
  stopped_at     timestamptz,
  stopped_by     text        CHECK (length(stopped_by) BETWEEN 1 AND 200),
  PRIMARY KEY (org_id, learner_id),
  UNIQUE (org_id, code),
  CHECK ((agreed_at IS NULL) = (notice_version IS NULL)),
  CHECK ((stopped_at IS NULL) = (stopped_by IS NULL))
);

CREATE TABLE learn_friends (
  org_id     text        NOT NULL REFERENCES organisations (id),
  a          text        NOT NULL REFERENCES learners (id) ON DELETE CASCADE,
  b          text        NOT NULL REFERENCES learners (id) ON DELETE CASCADE,
  -- Who asked; `since` once the other said yes.
  asked_by   text        NOT NULL,
  asked_at   timestamptz NOT NULL,
  since      timestamptz,
  PRIMARY KEY (org_id, a, b),
  CHECK (a < b),
  CHECK (asked_by IN (a, b))
);
CREATE INDEX learn_friends_b_idx ON learn_friends (org_id, b);

CREATE TABLE learn_friend_blocks (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id) ON DELETE CASCADE,
  blocked_id text        NOT NULL REFERENCES learners (id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL,
  PRIMARY KEY (org_id, learner_id, blocked_id),
  CHECK (learner_id <> blocked_id)
);
CREATE INDEX learn_friend_blocks_blocked_idx ON learn_friend_blocks (org_id, blocked_id);

CREATE TABLE learn_friend_messages (
  org_id     text        NOT NULL REFERENCES organisations (id),
  id         text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  from_id    text        NOT NULL REFERENCES learners (id) ON DELETE CASCADE,
  to_id      text        NOT NULL REFERENCES learners (id) ON DELETE CASCADE,
  body       text        NOT NULL CHECK (char_length(body) BETWEEN 1 AND 500),
  -- The sender's own key for one press of "Send": a slow phone's second try finds the first.
  client_key text        NOT NULL CHECK (length(client_key) BETWEEN 8 AND 64),
  created_at timestamptz NOT NULL,
  read_at    timestamptz,
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, from_id, client_key),
  CHECK (from_id <> to_id)
);
CREATE INDEX learn_friend_messages_pair_idx ON learn_friend_messages (org_id, least(from_id, to_id), greatest(from_id, to_id), created_at DESC, id);
CREATE INDEX learn_friend_messages_unread_idx ON learn_friend_messages (org_id, to_id, from_id) WHERE read_at IS NULL;
CREATE INDEX learn_friend_messages_old_idx ON learn_friend_messages (created_at);

CREATE TABLE learn_friend_reports (
  org_id      text        NOT NULL REFERENCES organisations (id),
  id          text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  message_id  text        NOT NULL,
  -- Null once that account is gone.
  reporter_id text        REFERENCES learners (id) ON DELETE SET NULL,
  against_id  text        REFERENCES learners (id) ON DELETE SET NULL,
  body        text        NOT NULL CHECK (char_length(body) BETWEEN 1 AND 500),
  sent_at     timestamptz NOT NULL,
  reason      text        NOT NULL CHECK (reason IN ('personal_details', 'rude', 'spam', 'other')),
  created_at  timestamptz NOT NULL,
  decided_at  timestamptz,
  decided_by  text        CHECK (length(decided_by) BETWEEN 1 AND 200),
  decision    text        CHECK (decision IN ('fine', 'stopped')),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, message_id),
  CHECK ((decided_at IS NULL) = (decided_by IS NULL) AND (decided_at IS NULL) = (decision IS NULL))
);
CREATE INDEX learn_friend_reports_open_idx ON learn_friend_reports (org_id, created_at) WHERE decided_at IS NULL;

ALTER TABLE prep_battles
  ADD COLUMN invited     text        REFERENCES learners (id) ON DELETE SET NULL,
  ADD COLUMN declined_at timestamptz;
CREATE INDEX prep_battles_invited_idx ON prep_battles (org_id, invited) WHERE invited IS NOT NULL AND status = 'waiting';

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_friend_people, learn_friends, learn_friend_blocks, learn_friend_messages, learn_friend_reports TO parikshaa_app;

-- Read and written by the service alone, which tells each side only what it may know.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_friend_people', 'learn_friends', 'learn_friend_blocks', 'learn_friend_messages', 'learn_friend_reports'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
END $$;
