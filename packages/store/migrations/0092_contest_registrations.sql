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
-- The code is kept only as an HMAC under the server's key of the row's id and
-- the code (as candidate_codes, 0070): a short code's plain hash is reversed
-- in moments. A registration that is not an adult's is never let in (its
-- invitation linked) without a consent given: the database holds that too.
--
-- Row-level security: staff manage everything. A learner reads and adds their
-- own registration, and changes it only while it is theirs to change (before
-- the lobby: no invitation, no attempt, never once disqualified), and then only
-- its state, name and system check: never their age, the rules they agreed to,
-- why they may take it, or when they registered. A guardian's consent is staff's
-- alone: the service tells the learner where it stands, never the code's HMAC
-- or the guardian's contact. A candidate (an attempt's token) reads and writes
-- its own attempt's device and phone link.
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
  -- 2-40 letters, digits, spaces, '.', '-', '_' (core contest.ts displayNameProblem, which the service
  -- asks first). Held here too: nothing around it, composed (NFC: two names that look alike are the same
  -- text, so the unique index below sees them), and no control, direction, zero-width, filler or other
  -- invisible character (Unicode's default-ignorables), no space but the plain one, no slash or backslash.
  display_name        text        NOT NULL CHECK (
                        length(display_name) BETWEEN 2 AND 40
                        AND display_name = btrim(display_name)
                        AND display_name IS NFC NORMALIZED
                        AND display_name !~ '[\u0001-\u001f\u007f-\u00a0\u00ad\u034f\u061c\u115f\u1160\u1680\u17b4\u17b5\u180b-\u180f\u2000-\u200f\u2028-\u202f\u205f-\u206f\u3000\u3164\ufe00-\ufe0f\ufeff\uffa0\ufff0-\ufffb\U0001bca0-\U0001bca3\U0001d173-\U0001d17a\U000e0000-\U000e0fff/\\]'),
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
  -- How the guardian is reached; blanked ('') when the learner is erased (ContestStore.forgetLearner).
  channel         text        NOT NULL CHECK (channel IN ('email', 'phone')),
  contact         text        NOT NULL CHECK (length(contact) <= 254),
  guardian_name   text        NOT NULL DEFAULT '' CHECK (length(guardian_name) <= 120),
  -- HMAC-SHA256 (server key) of the row's id and the one-time code, in hex; never the code, never its
  -- plain hash. NULL once used, refused or replaced.
  code_hash       char(64)    CHECK (code_hash IS NULL OR code_hash ~ '^[0-9a-f]{64}$'),
  code_expires_at timestamptz,
  -- Wrong codes, across every resend of the request: at 5 it is locked.
  tries           integer     NOT NULL DEFAULT 0 CHECK (tries BETWEEN 0 AND 5),
  sends           integer     NOT NULL DEFAULT 0 CHECK (sends BETWEEN 0 AND 5),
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
-- Registered, nothing else yet: no system check (the check writes that), no invitation, no disqualification.
CREATE POLICY contest_registrations_learner_add ON contest_registrations FOR INSERT
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
              AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
              AND state = 'registered' AND invitation_id IS NULL AND attempt_id IS NULL
              AND checked_at IS NULL AND check_result IS NULL
              AND disqualified_at IS NULL AND disqualified_by IS NULL AND disqualified_reason IS NULL);
-- Withdraw, register again, the system check, the name: before the lobby, and never out of disqualified.
CREATE POLICY contest_registrations_learner_change ON contest_registrations FOR UPDATE
  USING (current_setting('parikshaa.actor', true) = 'learner'
         AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
         AND state IN ('registered', 'withdrawn') AND invitation_id IS NULL AND attempt_id IS NULL)
  WITH CHECK (current_setting('parikshaa.actor', true) = 'learner'
              AND learner_id = nullif(current_setting('parikshaa.learner_id', true), '')
              AND state IN ('registered', 'withdrawn') AND invitation_id IS NULL AND attempt_id IS NULL AND disqualified_at IS NULL);

-- Which columns a learner may change: the policy above says which rows, and the column grant below is the
-- application role's, shared with staff. State, withdrawn_at, the system check and the name only (§4.1):
-- re-registering with another age, rules or basis goes through the service's staff scope, after its checks.
CREATE FUNCTION contest_registrations_learner_columns() RETURNS trigger
  LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  IF current_setting('parikshaa.actor', true) = 'learner'
     AND (NEW.org_id, NEW.id, NEW.contest_id, NEW.learner_id, NEW.adult_declared, NEW.birth_year, NEW.rules_version,
          NEW.eligibility_basis, NEW.registered_at, NEW.invitation_id, NEW.attempt_id, NEW.disqualified_by,
          NEW.disqualified_at, NEW.disqualified_reason)
         IS DISTINCT FROM
         (OLD.org_id, OLD.id, OLD.contest_id, OLD.learner_id, OLD.adult_declared, OLD.birth_year, OLD.rules_version,
          OLD.eligibility_basis, OLD.registered_at, OLD.invitation_id, OLD.attempt_id, OLD.disqualified_by,
          OLD.disqualified_at, OLD.disqualified_reason) THEN
    RAISE EXCEPTION 'contest_registrations_learner_columns: a learner changes only the state, withdrawn_at, the system check and the name'
      USING ERRCODE = 'insufficient_privilege';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER contest_registrations_learner_columns
  BEFORE UPDATE ON contest_registrations
  FOR EACH ROW EXECUTE FUNCTION contest_registrations_learner_columns();

-- Guardian sahmati na de to contest nahi khulta (§12.2): a registration that is not an adult's gets its
-- invitation (the lobby's first step to an attempt) only with a guardian's consent given. The service refuses
-- first (403 guardian_consent_required); this holds it whatever writes the row.
CREATE FUNCTION contest_registrations_guardian_gate() RETURNS trigger
  LANGUAGE plpgsql SET search_path = '' AS $$
BEGIN
  IF NEW.invitation_id IS NOT NULL AND NOT NEW.adult_declared
     AND (TG_OP = 'INSERT' OR OLD.invitation_id IS NULL)
     AND NOT EXISTS (SELECT 1 FROM public.contest_guardian_consents g
                      WHERE g.org_id = NEW.org_id AND g.registration_id = NEW.id AND g.state = 'given') THEN
    RAISE EXCEPTION 'guardian_consent_required: registration % is not an adult''s and has no guardian''s consent', NEW.id
      USING ERRCODE = 'check_violation';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER contest_registrations_guardian_gate
  BEFORE INSERT OR UPDATE OF invitation_id ON contest_registrations
  FOR EACH ROW EXECUTE FUNCTION contest_registrations_guardian_gate();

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

-- Every column but the row's identity may change in the service's staff scope (the invitation, the attempt,
-- a disqualification, a registration made again); what a learner may is the policy and the trigger above.
GRANT SELECT, INSERT ON contest_registrations TO parikshaa_app;
GRANT UPDATE (state, display_name, adult_declared, birth_year, rules_version, eligibility_basis, registered_at, withdrawn_at,
              checked_at, check_result, invitation_id, attempt_id, disqualified_by, disqualified_at, disqualified_reason)
  ON contest_registrations TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON contest_devices, contest_eye_links, contest_guardian_consents TO parikshaa_app;
