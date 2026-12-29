-- Battles (docs/learn/BATTLES.md): one published problem, two sides, one clock of the server's.
--
-- 1. prep_battles: a battle from its asking (`waiting`: for anyone, or for whoever opens its link) to its end. A quick
--    battle that waits is the queue itself: the next learner who asks for the same joins it.
-- 2. prep_battle_players: its one or two sides. Against the computer there is one: the computer's tries are worked out
--    from the battle's id (core learn-battles.ts), so nothing of them is stored. `open`: a learner is in one at a time.
-- 3. prep_battle_submissions: what was submitted in it, kept as it came in. What passes is also written among the
--    learner's practice submissions by the service, so a problem solved in a battle is solved.
--
-- Safe while the previous API serves: new tables only.
-- Locks: organisations, learners and practice_problems are held SHARE ROW EXCLUSIVE for the new foreign keys. No lock is
-- waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE prep_battles (
  org_id       text        NOT NULL REFERENCES organisations (id),
  id           text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  kind         text        NOT NULL CHECK (kind IN ('quick', 'friend', 'computer')),
  status       text        NOT NULL CHECK (status IN ('waiting', 'running', 'over', 'cancelled')),
  -- One of the site's patterns by its name (Learn's settings); null for any.
  topic        text        CHECK (length(topic) BETWEEN 1 AND 80),
  difficulty   text        NOT NULL CHECK (difficulty IN ('easy', 'medium', 'hard')),
  minutes      integer     NOT NULL CHECK (minutes BETWEEN 5 AND 120),
  -- How fast the computer goes.
  pace         text        CHECK (pace IN ('relaxed', 'steady', 'fast')),
  -- A friend's link: `battles/join/<code>`.
  code         text        CHECK (code ~ '^[a-z0-9]{10}$'),
  -- The battle this is a rematch of.
  rematch_of   text,
  -- Where the learner who waited here went: another battle that waited, found first.
  moved_to     text,
  problem_id   text,
  -- How many tests its problem has, for the two rows of tests.
  tests        integer     CHECK (tests >= 1),
  created_at   timestamptz NOT NULL,
  -- The problem opens for both at `starts_at`.
  starts_at    timestamptz,
  ends_at      timestamptz,
  finished_at  timestamptz,
  -- The side that won, 1 or 2 (against the computer the learner is 1); 0 for a draw.
  winner       smallint    CHECK (winner BETWEEN 0 AND 2),
  ended_by     text        CHECK (ended_by IN ('solved', 'time', 'quit', 'away')),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, problem_id) REFERENCES practice_problems (org_id, id) ON DELETE CASCADE,
  CHECK ((kind = 'computer') = (pace IS NOT NULL)),
  CHECK ((kind = 'friend') = (code IS NOT NULL)),
  CHECK (status NOT IN ('running', 'over') OR (problem_id IS NOT NULL AND tests IS NOT NULL AND starts_at IS NOT NULL AND ends_at > starts_at)),
  CHECK ((status = 'over') = (finished_at IS NOT NULL) AND (finished_at IS NULL) = (winner IS NULL) AND (winner IS NULL) = (ended_by IS NULL))
);
CREATE UNIQUE INDEX prep_battles_code_idx ON prep_battles (org_id, code) WHERE code IS NOT NULL;
CREATE INDEX prep_battles_waiting_idx ON prep_battles (org_id, created_at) WHERE status = 'waiting';
CREATE INDEX prep_battles_running_idx ON prep_battles (org_id, ends_at) WHERE status = 'running';
CREATE INDEX prep_battles_rematch_idx ON prep_battles (org_id, rematch_of) WHERE rematch_of IS NOT NULL;
CREATE INDEX prep_battles_problem_idx ON prep_battles (org_id, problem_id);

CREATE TABLE prep_battle_players (
  org_id        text        NOT NULL,
  battle_id     text        NOT NULL,
  side          smallint    NOT NULL CHECK (side IN (1, 2)),
  -- Null once the learner has deleted their account.
  learner_id    text        REFERENCES learners (id),
  -- What the other one reads: their public username, or a name of numbers made for them.
  name          text        NOT NULL CHECK (length(name) BETWEEN 1 AND 60),
  -- In a battle that waits or runs.
  open          boolean     NOT NULL DEFAULT true,
  -- When their page last asked: who has been away too long has left.
  seen_at       timestamptz NOT NULL,
  quit_at       timestamptz,
  -- The battle rating as it started, and after it: only a quick battle between two learners moves it.
  rating        integer     NOT NULL,
  rating_after  integer,
  -- One of the words a learner may send (core BATTLE_WORDS), and when.
  said          smallint    CHECK (said BETWEEN 0 AND 20),
  said_at       timestamptz,
  -- They would swap codes once it is over: shown when both would.
  swap          boolean     NOT NULL DEFAULT false,
  PRIMARY KEY (org_id, battle_id, side),
  FOREIGN KEY (org_id, battle_id) REFERENCES prep_battles (org_id, id) ON DELETE CASCADE
);
-- One at a time: a second start, sent twice or from another tab, finds the first.
CREATE UNIQUE INDEX prep_battle_players_open_idx ON prep_battle_players (org_id, learner_id) WHERE open;
CREATE INDEX prep_battle_players_mine_idx ON prep_battle_players (org_id, learner_id, battle_id);

CREATE TABLE prep_battle_submissions (
  org_id      text        NOT NULL,
  id          text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  battle_id   text        NOT NULL,
  side        smallint    NOT NULL,
  language    text,
  answer      text        NOT NULL CHECK (length(answer) <= 262144),
  -- 'pending' from the moment it came in until the judge has given its verdict.
  status      text        NOT NULL,
  passed      integer     NOT NULL,
  total       integer     NOT NULL,
  time_ms     integer,
  memory_kb   integer,
  -- When it came in, not when the judge had finished: what decides who was first.
  created_at  timestamptz NOT NULL,
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, battle_id, side) REFERENCES prep_battle_players (org_id, battle_id, side) ON DELETE CASCADE
);
CREATE INDEX prep_battle_submissions_battle_idx ON prep_battle_submissions (org_id, battle_id, side, created_at);

GRANT SELECT, INSERT, UPDATE, DELETE ON prep_battles, prep_battle_players, prep_battle_submissions TO parikshaa_app;

-- Read and written by the service alone, which tells each side only what it may know.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['prep_battles', 'prep_battle_players', 'prep_battle_submissions'] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
END $$;
