-- Hire: what the room of an AI interview saw as an answer was written (H5b; docs/HIRE-V2.md §10 P8).
-- Kept beside the transcript, outside its hash chain: it is what a browser
-- said, which can be wrong, and never the candidate's words.
CREATE TABLE ai_interview_signals (
  org_id        text        NOT NULL,
  interview_id  text        NOT NULL,
  -- The candidate's turn it is about.
  seq           integer     NOT NULL CHECK (seq >= 0),
  pastes        integer     NOT NULL CHECK (pastes BETWEEN 0 AND 10000),
  pasted_chars  integer     NOT NULL CHECK (pasted_chars BETWEEN 0 AND 1000000),
  away_ms       integer     NOT NULL CHECK (away_ms BETWEEN 0 AND 86400000),
  -- Counted by the server: how much was written that was not pasted, and in how long.
  typed_chars   integer     NOT NULL CHECK (typed_chars >= 0),
  took_ms       integer     NOT NULL CHECK (took_ms >= 0),
  PRIMARY KEY (org_id, interview_id, seq),
  FOREIGN KEY (org_id, interview_id) REFERENCES ai_interviews (org_id, id) ON DELETE CASCADE
);
ALTER TABLE ai_interview_signals ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON ai_interview_signals AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY ai_interview_signals_staff ON ai_interview_signals
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT, INSERT, DELETE ON ai_interview_signals TO parikshaa_app;
