-- What learners show each other: the leaderboard, opt-in and off by default, and discussion (replies, likes, spoilers,
-- reports, lessons), off by default (docs/learn/launch/tp2/TP2-PLAN.md §4.2). Uses nothing of 0101, 0106 or 0107.
-- Locks: practice_comments and learn_reactions are held ACCESS EXCLUSIVE while columns and checks are added and
-- scanned; the new foreign keys lock learners and prep_lessons SHARE ROW EXCLUSIVE. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

-- The people who look after what learners show each other (docs/learn/launch/tp-all/SEAM.md: the same in 0101, 0102, 0104).
ALTER TABLE staff_users DROP CONSTRAINT IF EXISTS staff_users_role_check;
ALTER TABLE staff_users ADD CONSTRAINT staff_users_role_check
  CHECK (role IN ('owner', 'author', 'invigilator', 'reviewer', 'viewer', 'recruiter', 'hiring_manager',
                  'content_editor', 'content_reviewer', 'finance', 'moderator', 'support'));

-- What staff set for both (the switches themselves are Learn's features, 0097). No row: the defaults in core learn-social.ts.
CREATE TABLE learn_social_settings (
  org_id      text        PRIMARY KEY REFERENCES organisations (id),
  -- Fewer visible members than this: the board names nobody.
  min_members integer     NOT NULL CHECK (min_members BETWEEN 3 AND 1000),
  -- Threads are shown, and nobody may write.
  read_only   boolean     NOT NULL,
  house_rules text        NOT NULL CHECK (length(house_rules) <= 600),
  version     integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  updated_by  text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at  timestamptz NOT NULL DEFAULT now()
);

-- --- the leaderboard -------------------------------------------------------------------------------------------------------
-- A learner who chose to be on it. No row: not on it, and shown nowhere. Leaving deletes the name and the points. The row
-- stays, as 'Learner', while a moderator's hide stands (or leaving would undo it) and until 30 days after the name was
-- chosen (or leaving would get around "once in 30 days"); then the hourly sweep deletes it.
CREATE TABLE learn_board_members (
  org_id          text        NOT NULL REFERENCES organisations (id),
  learner_id      text        NOT NULL REFERENCES learners (id),
  -- Typed for the board, checked by core boardNameProblem; never filled in from the account's name or email.
  name            text        NOT NULL CHECK (name = btrim(name) AND name IS NFC NORMALIZED AND char_length(name) BETWEEN 2 AND 40),
  name_key        text        NOT NULL CHECK (char_length(name_key) BETWEEN 1 AND 120),
  name_changed_at timestamptz NOT NULL DEFAULT now(),
  -- A moderator asked for another name: it may change at once.
  rename_asked_at timestamptz,
  -- "I am 18 or older", and the version of the words they agreed to.
  adult_at        timestamptz NOT NULL,
  notice_version  integer     NOT NULL CHECK (notice_version >= 1),
  joined_at       timestamptz NOT NULL DEFAULT now(),
  -- Set when they left, and a hash of the name they had: enough to let them back under it, and not to read it.
  left_at         timestamptz,
  left_key        text        CHECK (left_key ~ '^[0-9a-f]{64}$'),
  hidden_at       timestamptz,
  hidden_by       text        CHECK (length(hidden_by) BETWEEN 1 AND 200),
  hidden_reason   text        CHECK (length(hidden_reason) BETWEEN 1 AND 300),
  PRIMARY KEY (org_id, learner_id),
  CHECK ((hidden_at IS NULL) = (hidden_by IS NULL) AND (hidden_at IS NULL) = (hidden_reason IS NULL)),
  CHECK ((left_at IS NULL) = (left_key IS NULL))
);
CREATE UNIQUE INDEX learn_board_members_name_idx ON learn_board_members (org_id, name_key);

-- Points by day (IST), for members only, worked out again from the day's work each time it changes.
CREATE TABLE learn_board_points (
  org_id     text     NOT NULL,
  learner_id text     NOT NULL,
  day        date     NOT NULL,
  points     smallint NOT NULL CHECK (points BETWEEN 1 AND 100),
  PRIMARY KEY (org_id, learner_id, day),
  FOREIGN KEY (org_id, learner_id) REFERENCES learn_board_members (org_id, learner_id) ON DELETE CASCADE
);
CREATE INDEX learn_board_points_day_idx ON learn_board_points (org_id, day);

-- --- discussion --------------------------------------------------------------------------------------------------------------
ALTER TABLE practice_comments
  ALTER COLUMN problem_id DROP NOT NULL,
  ADD COLUMN lesson_id     text,
  -- A reply's thread. One level: the trigger below.
  ADD COLUMN parent_id     text,
  ADD COLUMN spoiler       boolean     NOT NULL DEFAULT false,
  -- Its author's profile was public when they posted, and the composer said the username would show. Only then may it.
  ADD COLUMN as_profile    boolean     NOT NULL DEFAULT false,
  ADD COLUMN like_count    integer     NOT NULL DEFAULT 0 CHECK (like_count >= 0),
  ADD COLUMN reply_count   integer     NOT NULL DEFAULT 0 CHECK (reply_count >= 0),
  ADD COLUMN edited_at     timestamptz,
  -- By its author. The row always stays (replies and reports hang from it, and the app may not delete one); its text
  -- does not, unless a report is open: then it waits, seen by moderators only, for their decision.
  ADD COLUMN deleted_at    timestamptz,
  -- Out of sight until a moderator decides: enough reports, or one for personal details.
  ADD COLUMN held_at       timestamptz,
  ADD COLUMN hidden_by     text        CHECK (length(hidden_by) BETWEEN 1 AND 200),
  ADD COLUMN hidden_reason text        CHECK (length(hidden_reason) BETWEEN 1 AND 300),
  -- The sender's own key for one press of "Post": a slow phone's second try finds the first.
  ADD COLUMN client_key    text        CHECK (length(client_key) BETWEEN 8 AND 64),
  ADD CONSTRAINT practice_comments_target_ok CHECK ((problem_id IS NULL) <> (lesson_id IS NULL)),
  ADD CONSTRAINT practice_comments_lesson_fk FOREIGN KEY (org_id, lesson_id) REFERENCES prep_lessons (org_id, id),
  ADD CONSTRAINT practice_comments_parent_fk FOREIGN KEY (org_id, parent_id) REFERENCES practice_comments (org_id, id);

CREATE FUNCTION learn_comment_parent_ok() RETURNS trigger
LANGUAGE plpgsql SET search_path = public, pg_temp AS $$
BEGIN
  IF NEW.parent_id IS NOT NULL AND NOT EXISTS (
    SELECT 1 FROM practice_comments p
     WHERE p.org_id = NEW.org_id AND p.id = NEW.parent_id AND p.parent_id IS NULL
       AND p.problem_id IS NOT DISTINCT FROM NEW.problem_id AND p.lesson_id IS NOT DISTINCT FROM NEW.lesson_id) THEN
    RAISE EXCEPTION 'learn_comment_parent_ok: a reply belongs to a thread of the same page';
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER practice_comments_parent_ok BEFORE INSERT OR UPDATE OF parent_id, problem_id, lesson_id ON practice_comments
  FOR EACH ROW EXECUTE FUNCTION learn_comment_parent_ok();

CREATE UNIQUE INDEX practice_comments_client_key_idx ON practice_comments (org_id, learner_id, client_key) WHERE client_key IS NOT NULL;
CREATE INDEX practice_comments_problem_threads_idx ON practice_comments (org_id, problem_id, created_at DESC, id) WHERE parent_id IS NULL AND problem_id IS NOT NULL;
CREATE INDEX practice_comments_lesson_threads_idx ON practice_comments (org_id, lesson_id, created_at DESC, id) WHERE parent_id IS NULL AND lesson_id IS NOT NULL;
CREATE INDEX practice_comments_replies_idx ON practice_comments (org_id, parent_id, created_at, id) WHERE parent_id IS NOT NULL;
CREATE INDEX practice_comments_author_idx ON practice_comments (org_id, learner_id, created_at DESC) WHERE learner_id IS NOT NULL;
CREATE INDEX practice_comments_newest_idx ON practice_comments (org_id, created_at DESC, id);

-- A learner sees what is up, and their own whatever its state (they are told why it was hidden).
DROP POLICY practice_comments_learner_read ON practice_comments;
CREATE POLICY practice_comments_learner_read ON practice_comments FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND ((hidden_at IS NULL AND held_at IS NULL AND deleted_at IS NULL)
              OR learner_id = nullif(current_setting('parikshaa.learner_id', true), '')));
DROP POLICY practice_comments_learner_write ON practice_comments;
CREATE POLICY practice_comments_learner_write ON practice_comments FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
              AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
              AND staff_user_id IS NULL AND hidden_at IS NULL AND held_at IS NULL AND deleted_at IS NULL AND NOT as_profile
              AND like_count = 0 AND reply_count = 0);

-- The account's name was copied onto every comment and shown to visitors. Learn works out what to show when it reads;
-- staff see the account through learner_id. What erased accounts wrote goes with them.
UPDATE practice_comments SET author_name = 'Learner' WHERE learner_id IS NOT NULL;
-- A learner's comment on a problem with a block of code in it is a solution, as the composer takes one to be (core
-- hasCodeBlock): nobody could mark one before.
UPDATE practice_comments SET spoiler = true
 WHERE learner_id IS NOT NULL AND problem_id IS NOT NULL AND body ~ '(^|\n) {0,3}(```|~~~)';
UPDATE practice_comments c SET body = 'Deleted', deleted_at = now() FROM learners l
 WHERE l.id = c.learner_id AND l.erased_at IS NOT NULL;

-- Likes: learn_reactions (0100) learns a third kind; a comment is liked or not.
ALTER TABLE learn_reactions DROP CONSTRAINT learn_reactions_kind_check;
ALTER TABLE learn_reactions
  ADD CONSTRAINT learn_reactions_kind_check CHECK (kind IN ('problem', 'lesson', 'comment')),
  ADD CONSTRAINT learn_reactions_comment_like CHECK (kind <> 'comment' OR value = 1);

CREATE TABLE learn_comment_reports (
  org_id      text        NOT NULL REFERENCES organisations (id),
  comment_id  text        NOT NULL,
  learner_id  text        NOT NULL REFERENCES learners (id),
  reason      text        NOT NULL CHECK (reason IN ('personal_details', 'rude', 'gives_answer', 'spam', 'other')),
  note        text        NOT NULL DEFAULT '' CHECK (length(note) <= 300),
  created_at  timestamptz NOT NULL DEFAULT now(),
  resolved_at timestamptz,
  resolved_by text        CHECK (length(resolved_by) BETWEEN 1 AND 200),
  outcome     text        CHECK (outcome IN ('kept', 'hidden')),
  PRIMARY KEY (org_id, comment_id, learner_id),
  FOREIGN KEY (org_id, comment_id) REFERENCES practice_comments (org_id, id),
  CHECK ((resolved_at IS NULL) = (resolved_by IS NULL) AND (resolved_at IS NULL) = (outcome IS NULL))
);
CREATE INDEX learn_comment_reports_open_idx ON learn_comment_reports (org_id, created_at) WHERE resolved_at IS NULL;
CREATE INDEX learn_comment_reports_learner_idx ON learn_comment_reports (org_id, learner_id, created_at DESC);

-- A learner who may not post for a while, and why (they are told both).
CREATE TABLE learn_mutes (
  org_id     text        NOT NULL REFERENCES organisations (id),
  id         text        NOT NULL,
  learner_id text        NOT NULL REFERENCES learners (id),
  reason     text        NOT NULL CHECK (length(reason) BETWEEN 10 AND 300),
  starts_at  timestamptz NOT NULL DEFAULT now(),
  ends_at    timestamptz NOT NULL CHECK (ends_at > starts_at),
  created_by text        NOT NULL CHECK (length(created_by) BETWEEN 1 AND 200),
  lifted_at  timestamptz,
  lifted_by  text        CHECK (length(lifted_by) BETWEEN 1 AND 200),
  PRIMARY KEY (org_id, id),
  CHECK ((lifted_at IS NULL) = (lifted_by IS NULL))
);
CREATE INDEX learn_mutes_learner_idx ON learn_mutes (org_id, learner_id, ends_at DESC) WHERE lifted_at IS NULL;

GRANT SELECT, INSERT, UPDATE, DELETE ON learn_board_members, learn_board_points, learn_comment_reports, learn_mutes TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE ON learn_social_settings TO parikshaa_app;

-- --- row-level security ------------------------------------------------------------------------------------------------------
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_social_settings', 'learn_board_members', 'learn_board_points', 'learn_comment_reports', 'learn_mutes']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  -- A learner reads their own; the server writes them. learn_board_members' own policy never widens: other members are
  -- read by the server in the staff scope, with every condition of who appears in the query itself (TP2-PLAN §8.3).
  FOREACH t IN ARRAY ARRAY['learn_board_members', 'learn_board_points', 'learn_comment_reports', 'learn_mutes']
  LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
  CREATE POLICY learn_social_settings_learner ON learn_social_settings FOR SELECT USING (current_setting('parikshaa.actor', true) = 'learner');
END $$;
