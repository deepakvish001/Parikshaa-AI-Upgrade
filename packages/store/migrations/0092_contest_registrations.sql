-- Who takes a proctored contest, on which device, with which phone, and with
-- whose consent (docs/learn/CONTEST.md §4.1, §5.9, §6.6, §12.2; lane C0a).
--
-- contest_registrations: a Learn learner's one registration for one contest
-- (UNIQUE contest + learner). Entering the lobby makes an invitation for them
-- and redeems it (InvitationService.inviteSystem, redeem), and the attempt is
-- written back here: one learner, one contest, one attempt. The name shown on
-- the scoreboard is the one they choose, unique in the contest.
--
-- contest_devices: the device an attempt runs on (the session lock, §5.9).
-- One active device per attempt. The device's own id is never kept, only its
-- SHA-256; the address and browser as HMAC and hash for the lock and the
-- rules, and as they are only sealed under the attempt's data key
-- (origin_sealed, §6.1), for a reviewer, erased with the attempt.
--
-- contest_eye_links: the phone "third eye" pairing (§6.6): a one-time code of
-- five minutes, claimed by a phone, then confirmed on the laptop by the
-- candidate before any of its photos count.
--
-- contest_guardian_consents: owner, 8 Dec 2026 (§12.2): anyone may take a
-- contest; for a learner under 18 a guardian agrees, by a one-time code sent
-- to them, to their version of the contest's notice before the contest opens.
-- The code is kept only as its SHA-256.
--
-- Row-level security: staff manage everything. A learner reads and adds their
-- own registration, and changes it only while it is theirs to change (before
-- the lobby: no invitation, no attempt, never once disqualified); a learner
-- reads their own guardian consent, which the service writes. A candidate (an
-- attempt's token) reads and writes its own attempt's device and phone link.
--
-- New tables only. The foreign keys take a SHARE ROW EXCLUSIVE lock on
-- learners and attempts until the file commits; no lock is waited for over
-- 5 s: then the file rolls back and the deploy is run again.
SET LOCAL lock_timeout = '5s';

CREATE TABLE contest_registrations (
  org_id              text        NOT NULL,
  id                  text        NOT NULL,
  contest_id          text        NOT NULL,
  learner_id          text        NOT NULL REFERENCES learners (id),
  state               text        NOT NULL DEFAULT 'registered' CHECK (state IN ('registered', 'withdrawn', 'disqualified')),
  -- 2-40 letters, digits, spaces, '.', '-', '_' (core contest.ts displayNameProblem); no control,
  -- direction or zero-width character, no slash, no backslash, nothing around it.
  display_name        text        NOT NULL CHECK (
                        length(display_name) BETWEEN 2 AND 40
                        AND display_name = btrim(display_name)
                        AND display_name !~ '[[:cntrl:]/\\​-‏‪-‮⁠-⁩﻿]'),
  -- "I am 18 or older", as the learner said it. Not: they gave their year of
  -- birth, and the lobby asks a guardian's consent (contest_guardian_consents).
  adult_declared      boolean     NOT NULL,
  birth_year          integer     CHECK (birth_year IS NULL OR birth_year BETWEEN 1900 AND 2100),
  -- SHA-256 of the rules as shown when they registered.
  rules_version       char(64)    NOT NULL CHECK (rules_version ~ '^[0-9a-f]{64}$'),
  -- Why they may take it: 'open' | 'domain:<domain>' | 'list' | 'class:<id>' (core contest.ts eligibilityOf).
  eligibility_basis   text        NOT NULL CHECK (length(eligibility_basis) BETWEEN 1 AND 120),
  registered_at       timestamptz NOT NULL DEFAULT now(),
  withdrawn_at        timestamptz,
  -- The system check (§2.1 step 3), the latest one: when, and what it found.
  checked_at          timestamptz,
  check_result        jsonb       CHECK (check_result IS NULL OR (jsonb_typeof(check_result) = 'object' AND pg_column_size(check_result) <= 4096)),
  invitation_id       text,
  attempt_id          text,
  disqualified_by     text,
  disqualified_at     timestamptz,
  disqualified_reason text        CHECK (length(disqualified_reason) <= 1000),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, contest_id, learner_id),
  UNIQUE (org_id, attempt_id),
  FOREIGN KEY (org_id, contest_id) REFERENCES exam_contests (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (adult_declared OR birth_year IS NOT NULL),
  CHECK ((state = 'withdrawn') = (withdrawn_at IS NOT NULL)),
  CHECK ((state = 'disqualified') = (disqualified_at IS NOT NULL)),
  CHECK (attempt_id IS NULL OR invitation_id IS NOT NULL)
);
CREATE INDEX contest_registrations_contest_idx ON contest_registrations (org_id, contest_id, state);
CREATE INDEX contest_registrations_learner_idx ON contest_registrations (learner_id);
-- A name taken by anyone still registered (or disqualified) in the contest is taken.
CREATE UNIQUE INDEX contest_registrations_name ON contest_registrations (org_id, contest_id, lower(display_name)) WHERE state <> 'withdrawn';

-- One attempt, one device in use (§5.9). Never the device's id: its SHA-256.
CREATE TABLE contest_devices (
  org_id        text        NOT NULL,
  attempt_id    text        NOT NULL,
  device_hash   char(64)    NOT NULL,
  state         text        NOT NULL CHECK (state IN ('active', 'superseded', 'released')),
  first_seen_at timestamptz NOT NULL,
  last_seen_at  timestamptz NOT NULL,
  -- As ProxyService.recordOrigin keeps them: an HMAC of the address, a hash of the browser.
  ip_hmac       char(16)    NOT NULL,
  ua_hash       char(16)    NOT NULL,
  -- The latest beat's status (visible, full screen, camera, face...), for the live wall.
  status        jsonb       CHECK (status IS NULL OR (jsonb_typeof(status) = 'object' AND pg_column_size(status) <= 1024)),
  -- The address and the browser as they were, sealed under the attempt's data key (§6.1); NULL once erased.
  origin_sealed text,
  -- The place before the latest change of place, and when that change was: the same id from two places
  -- by turns within one beat is device_cloned (§5.9); one change alone is network_changed.
  last_ip_hmac  char(16),
  last_ua_hash  char(16),
  switched_at   timestamptz,
  switches      integer     NOT NULL DEFAULT 0 CHECK (switches >= 0),
  superseded_at timestamptz,
  PRIMARY KEY (org_id, attempt_id, device_hash),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (last_seen_at >= first_seen_at),
  CHECK ((state = 'superseded') = (superseded_at IS NOT NULL))
) WITH (fillfactor = 70);  -- a beat every 15 s updates the row: room to stay on its page (HOT)
CREATE UNIQUE INDEX contest_devices_one_active ON contest_devices (org_id, attempt_id) WHERE state = 'active';

-- The phone "third eye" (§6.6): a one-time code of 5 minutes; its photos count
-- only after the candidate says, on the laptop, that the phone is theirs.
CREATE TABLE contest_eye_links (
  org_id        text        NOT NULL,
  id            text        NOT NULL,
  attempt_id    text        NOT NULL,
  -- SHA-256 of the code; the code itself is never kept.
  code_hash     char(64)    NOT NULL UNIQUE,
  created_at    timestamptz NOT NULL DEFAULT now(),
  expires_at    timestamptz NOT NULL,
  claimed_at    timestamptz,
  phone_hash    char(64),
  phone_ua_hash char(16),
  -- The phone's browser as a person reads it ("Chrome on Android"), for the laptop to ask "is this yours?".
  phone_label   text        CHECK (length(phone_label) <= 80),
  last_photo_at timestamptz,
  confirmed_at  timestamptz,
  revoked_at    timestamptz,
  state         text        NOT NULL DEFAULT 'waiting' CHECK (state IN ('waiting', 'claimed', 'paired', 'lost', 'revoked', 'expired')),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, attempt_id) REFERENCES attempts (org_id, id),
  CHECK (expires_at > created_at AND expires_at <= created_at + interval '10 minutes'),
  CHECK (state = 'waiting' OR state = 'expired' OR state = 'revoked' OR claimed_at IS NOT NULL),
  CHECK (state NOT IN ('paired', 'lost') OR confirmed_at IS NOT NULL),
  CHECK ((state = 'revoked') = (revoked_at IS NOT NULL))
);
CREATE INDEX contest_eye_links_attempt_idx ON contest_eye_links (org_id, attempt_id, created_at);
CREATE UNIQUE INDEX contest_eye_links_one ON contest_eye_links (org_id, attempt_id) WHERE state IN ('claimed', 'paired', 'lost');

-- A guardian's consent for a learner under 18 (§12.2). One live request per registration.
CREATE TABLE contest_guardian_consents (
  org_id          text        NOT NULL,
  id              text        NOT NULL,
  registration_id text        NOT NULL,
  learner_id      text        NOT NULL REFERENCES learners (id),
  -- How the guardian is reached; blanked ('') when the learner is erased.
  channel         text        NOT NULL CHECK (channel IN ('email', 'phone')),
  contact         text        NOT NULL CHECK (length(contact) <= 254),
  guardian_name   text        NOT NULL DEFAULT '' CHECK (length(guardian_name) <= 120),
  -- SHA-256 of the one-time code (never the code); NULL once used, refused or replaced.
  code_hash       char(64),
  code_expires_at timestamptz,
  tries           integer     NOT NULL DEFAULT 0 CHECK (tries BETWEEN 0 AND 10),
  sends           integer     NOT NULL DEFAULT 0 CHECK (sends BETWEEN 0 AND 10),
  last_sent_at    timestamptz,
  state           text        NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'given', 'refused', 'expired', 'revoked')),
  -- The guardian's notice as shown (version and SHA-256), as consent_given holds a candidate's.
  notice_version  integer,
  notice_hash     char(64)    CHECK (notice_hash IS NULL OR notice_hash ~ '^[0-9a-f]{64}$'),
  decided_at      timestamptz,
  created_at      timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  FOREIGN KEY (org_id, registration_id) REFERENCES contest_registrations (org_id, id),
  CHECK ((state = 'given') = (notice_hash IS NOT NULL AND notice_version IS NOT NULL)),
  CHECK ((state = 'pending') = (decided_at IS NULL)),
  CHECK (state = 'pending' OR code_hash IS NULL)
);
CREATE UNIQUE INDEX contest_guardian_consents_live ON contest_guardian_consents (org_id, registration_id) WHERE state IN ('pending', 'given');

ALTER TABLE contest_registrations     ENABLE ROW LEVEL SECURITY;
ALTER TABLE contest_devices           ENABLE ROW LEVEL SECURITY;
ALTER TABLE contest_eye_links         ENABLE ROW LEVEL SECURITY;
ALTER TABLE contest_guardian_consents ENABLE ROW LEVEL SECURITY;

CREATE POLICY tenant_isolation ON contest_registrations AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY tenant_isolation ON contest_devices AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY tenant_isolation ON contest_eye_links AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY tenant_isolation ON contest_guardian_consents AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));

CREATE POLICY contest_registrations_staff ON contest_registrations
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY contest_devices_staff ON contest_devices
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY contest_eye_links_staff ON contest_eye_links
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');
CREATE POLICY contest_guardian_consents_staff ON contest_guardian_consents
  USING (current_setting('parikshaa.actor', true) = 'staff')
  WITH CHECK (current_setting('parikshaa.actor', true) = 'staff');

-- A signed-in learner: their own registration only.
CREATE POLICY contest_registrations_learner_read ON contest_registrations FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));
CREATE POLICY contest_registrations_learner_add ON contest_registrations FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
              AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
              AND state = 'registered' AND invitation_id IS NULL AND attempt_id IS NULL AND disqualified_at IS NULL);
-- Withdraw, register again, the system check, the name: before the lobby, and never out of disqualified.
CREATE POLICY contest_registrations_learner_change ON contest_registrations FOR UPDATE
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
         AND state IN ('registered', 'withdrawn') AND invitation_id IS NULL AND attempt_id IS NULL)
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
              AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
              AND state IN ('registered', 'withdrawn') AND invitation_id IS NULL AND attempt_id IS NULL AND disqualified_at IS NULL);
CREATE POLICY contest_guardian_consents_learner ON contest_guardian_consents FOR SELECT
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''));

-- A candidate: their own attempt's device and phone link, to read, add and change; never to delete (only
-- staff erase them), so a device in use cannot be made to disappear from under the lock.
DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['contest_devices', 'contest_eye_links'] LOOP
    EXECUTE format($p$CREATE POLICY %I ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'candidate'
             AND attempt_id = current_setting('parikshaa.attempt_id', true))$p$, t || '_candidate_read', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR INSERT
      WITH CHECK (current_setting('parikshaa.actor', true) = 'candidate'
                  AND attempt_id = current_setting('parikshaa.attempt_id', true))$p$, t || '_candidate_add', t);
    EXECUTE format($p$CREATE POLICY %I ON %I FOR UPDATE
      USING (current_setting('parikshaa.actor', true) = 'candidate'
             AND attempt_id = current_setting('parikshaa.attempt_id', true))
      WITH CHECK (current_setting('parikshaa.actor', true) = 'candidate'
                  AND attempt_id = current_setting('parikshaa.attempt_id', true))$p$, t || '_candidate_change', t);
  END LOOP;
END $$;

-- Every column but the row's identity may change (the service's staff scope sets the invitation,
-- the attempt, a disqualification); the learner's policy above holds what a learner may.
GRANT SELECT, INSERT ON contest_registrations TO parikshaa_app;
GRANT UPDATE (state, display_name, adult_declared, birth_year, rules_version, eligibility_basis, registered_at, withdrawn_at,
              checked_at, check_result, invitation_id, attempt_id, disqualified_by, disqualified_at, disqualified_reason)
  ON contest_registrations TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON contest_devices, contest_eye_links, contest_guardian_consents TO parikshaa_app;
