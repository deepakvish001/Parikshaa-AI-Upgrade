-- One username for one person, on every site of the platform (docs/learn/PROOF-BUILD.md P1): the public profile is
-- `/u/<username>`, which names no site. Until now a username was unique inside one organisation alone (0044).
--
-- prep_usernames: every name anyone has or had. `left_at` null: the name its learner goes by now (prep_profiles.username
-- says the same). A name left for another stays that learner's: its address leads to the new one, they may take it back,
-- and nobody else ever can. When the account is deleted the name stays here alone, without whose it was.
-- Only the two triggers on prep_profiles write it, so whatever writes a profile, a server of the version before this one
-- too, keeps to it. The app reads it through prep_username_owner() and prep_username_here().
--
-- The names already chosen. Of two learners with one name, it stays with the one whose profile is open to others; then
-- with the older account. The other gets the name with a number after it (`asha` -> `asha-2`), and so does the owner of a
-- name that is now reserved. Their older address, `/practice/<site>/u/<name>`, keeps finding them (`site_username`), and
-- they may choose another name at once: `username_changed_at` stays null.
--
-- Locks: prep_profiles is held ACCESS EXCLUSIVE (a row a learner who chose a username: small) until the file commits.
SET LOCAL lock_timeout = '5s';

ALTER TABLE prep_profiles
  ADD COLUMN username_changed_at timestamptz,
  ADD COLUMN site_username       text;
CREATE UNIQUE INDEX prep_profiles_site_username ON prep_profiles (org_id, site_username) WHERE site_username IS NOT NULL;

CREATE TABLE prep_usernames (
  username   text        PRIMARY KEY CHECK (username ~ '^[a-z0-9][a-z0-9_-]{2,29}$'),
  org_id     text        REFERENCES organisations (id),
  learner_id text        REFERENCES learners (id),
  taken_at   timestamptz NOT NULL DEFAULT now(),
  left_at    timestamptz,
  CHECK ((org_id IS NULL) = (learner_id IS NULL)),
  CHECK (learner_id IS NOT NULL OR left_at IS NOT NULL)
);
CREATE UNIQUE INDEX prep_usernames_now ON prep_usernames (org_id, learner_id) WHERE left_at IS NULL;
CREATE INDEX prep_usernames_learner ON prep_usernames (org_id, learner_id) WHERE learner_id IS NOT NULL;

DO $$
DECLARE
  reserved CONSTANT text[] := ARRAY[
    'abuse', 'admin', 'administrator', 'ceo', 'founder', 'help', 'helpdesk', 'info', 'legal', 'mod', 'moderator', 'official', 'owner', 'postmaster',
    'root', 'security', 'staff', 'support', 'system', 'team', 'webmaster', 'pariksha', 'pramaan', 'sahayak', 'verified', 'about', 'account', 'accounts',
    'api', 'app', 'assets', 'auth', 'blog', 'card', 'careers', 'community', 'company', 'companies', 'console', 'contact', 'contest', 'contests',
    'course', 'courses', 'dashboard', 'demo', 'download', 'edit', 'exam', 'exams', 'faq', 'false', 'favicon', 'hall-of-fame', 'hire', 'home', 'icons',
    'index', 'jobs', 'leaderboard', 'learn', 'login', 'logout', 'mail', 'me', 'new', 'news', 'null', 'page', 'plans', 'practice', 'press', 'pricing',
    'privacy', 'privacy-policy', 'profile', 'profiles', 'public', 'refund-policy', 'register', 'robots', 'search', 'settings', 'signin', 'signout',
    'signup', 'site', 'sitemap', 'status', 'terms', 'test', 'true', 'undefined', 'user', 'username', 'users', 'well-known', 'www'];
  r record;
  n integer;
  made text;
BEGIN
  FOR r IN
    SELECT p.org_id, p.learner_id, p.username, p.updated_at,
           replace(p.username, '_', '-') = ANY (reserved) OR replace(replace(p.username, '-', ''), '_', '') LIKE '%parikshaa%' AS barred
      FROM prep_profiles p
      JOIN learners l ON l.id = p.learner_id
      LEFT JOIN learn_profiles q ON q.org_id = p.org_id AND q.learner_id = p.learner_id
     ORDER BY ((p.public OR coalesce(q.public, false)) AND q.hidden_at IS NULL) DESC, l.created_at, p.org_id, p.learner_id
  LOOP
    made := r.username;
    IF r.barred OR EXISTS (SELECT 1 FROM prep_usernames u WHERE u.username = made) THEN
      n := 1;
      LOOP
        n := n + 1;
        made := rtrim(left(r.username, 29 - length(n::text)), '-_') || '-' || n;
        EXIT WHEN NOT EXISTS (SELECT 1 FROM prep_usernames u WHERE u.username = made)
              AND NOT EXISTS (SELECT 1 FROM prep_profiles p WHERE p.username = made)
              AND replace(replace(made, '-', ''), '_', '') NOT LIKE '%parikshaa%';
        -- A name that is our own however it is numbered.
        IF n > 50 THEN
          made := 'learner-' || substr(md5(r.org_id || '/' || r.learner_id), 1, 12);
          EXIT;
        END IF;
      END LOOP;
      UPDATE prep_profiles SET username = made, site_username = r.username WHERE org_id = r.org_id AND learner_id = r.learner_id;
    END IF;
    INSERT INTO prep_usernames (username, org_id, learner_id, taken_at) VALUES (made, r.org_id, r.learner_id, r.updated_at);
  END LOOP;
END $$;

-- A profile's name, taken for its learner: the one they had is left, and one of their own taken back. Somebody else's is
-- refused as any unique key is (23505); of two who ask at once, the second waits for the first.
CREATE FUNCTION prep_username_take() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
BEGIN
  UPDATE prep_usernames SET left_at = now() WHERE org_id = NEW.org_id AND learner_id = NEW.learner_id AND left_at IS NULL AND username <> NEW.username;
  INSERT INTO prep_usernames (username, org_id, learner_id) VALUES (NEW.username, NEW.org_id, NEW.learner_id) ON CONFLICT (username) DO NOTHING;
  UPDATE prep_usernames SET left_at = NULL WHERE username = NEW.username AND org_id = NEW.org_id AND learner_id = NEW.learner_id;
  IF NOT FOUND THEN
    RAISE EXCEPTION 'prep_usernames: that username is taken' USING ERRCODE = 'unique_violation';
  END IF;
  RETURN NULL;
END $$;
CREATE TRIGGER prep_profiles_username_made AFTER INSERT ON prep_profiles FOR EACH ROW EXECUTE FUNCTION prep_username_take();
CREATE TRIGGER prep_profiles_username_changed AFTER UPDATE OF username ON prep_profiles FOR EACH ROW WHEN (OLD.username <> NEW.username) EXECUTE FUNCTION prep_username_take();

-- The account's profile is deleted: its names stay taken, and nothing says whose they were.
CREATE FUNCTION prep_username_free() RETURNS trigger
LANGUAGE plpgsql SECURITY DEFINER SET search_path = public, pg_temp AS $$
BEGIN
  UPDATE prep_usernames SET org_id = NULL, learner_id = NULL, left_at = coalesce(left_at, now()) WHERE org_id = OLD.org_id AND learner_id = OLD.learner_id;
  RETURN NULL;
END $$;
CREATE TRIGGER prep_profiles_username_deleted AFTER DELETE ON prep_profiles FOR EACH ROW EXECUTE FUNCTION prep_username_free();
REVOKE ALL ON FUNCTION prep_username_take(), prep_username_free() FROM PUBLIC;

-- Whose a name is, on whatever site, and what they go by now. It says nothing of whether their profile is open: the
-- caller reads that in the site's own scope before it answers anyone.
CREATE FUNCTION prep_username_owner(p_username text) RETURNS TABLE (org_id text, learner_id text, username text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp AS $$
  SELECT u.org_id, u.learner_id, p.username FROM prep_usernames u
    JOIN prep_profiles p ON p.org_id = u.org_id AND p.learner_id = u.learner_id
   WHERE u.username = p_username
$$;
-- The same for a site's own older address: the name its learner had there first, before anyone else's of that name.
CREATE FUNCTION prep_username_here(p_org text, p_username text) RETURNS TABLE (org_id text, learner_id text, username text)
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public, pg_temp AS $$
  SELECT p.org_id, p.learner_id, p.username FROM prep_profiles p WHERE p.org_id = p_org AND p.site_username = p_username
  UNION ALL
  SELECT o.org_id, o.learner_id, o.username FROM prep_username_owner(p_username) o
   WHERE o.org_id = p_org AND NOT EXISTS (SELECT 1 FROM prep_profiles p WHERE p.org_id = p_org AND p.site_username = p_username)
$$;
REVOKE ALL ON FUNCTION prep_username_owner(text), prep_username_here(text, text) FROM PUBLIC;
GRANT EXECUTE ON FUNCTION prep_username_owner(text), prep_username_here(text, text) TO parikshaa_app;

ALTER TABLE prep_usernames ENABLE ROW LEVEL SECURITY;
CREATE POLICY tenant_isolation ON prep_usernames AS RESTRICTIVE
  USING (org_id = current_setting('parikshaa.org_id', true))
  WITH CHECK (org_id = current_setting('parikshaa.org_id', true));
CREATE POLICY prep_usernames_staff ON prep_usernames FOR SELECT USING (current_setting('parikshaa.actor', true) = 'staff');
GRANT SELECT ON prep_usernames TO parikshaa_app;
