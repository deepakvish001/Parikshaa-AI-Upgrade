-- Learn's outside pages, blog, hall of fame and referral (TUF-PARITY-PLAN §2 rows 84-88, §4 TP8; Learn owns 0097-0111;
-- docs/learn/launch/tp-all/SEAM.md, lane H). Everything here is behind a switch that is off (learn-config: the feature
-- `landing`, `termsPage`, `privacyPage` and `refundPage`, the screens `blog`, `pricing`, `referral`, `hall-of-fame`).
--
-- learn_public_pages: the words of the landing page and of the other pages staff write, as a draft and as published. The
-- shape is @parikshaa/core learn-public.ts; the API checks it before saving. A row appears with the first save.
--
-- learn_blog_posts: a post as a draft and as published. What a list shows is in columns of its own (`card`), so a list
-- never opens a body. A published post keeps its slug (the API sees to it).
--
-- learn_hall_entries: a learner's yes to show their published success story (prep_stories, 0045) on the open web: which
-- words they agreed to, when, and the name they chose. No row: not shown. Taking it back deletes the row; so does
-- deleting the account (LEARN_PUBLIC_DATA) or the story.
--
-- learn_referral_codes: one invite code per learner. Each is also a coupon (prep_coupons, 0033) that takes the friend's
-- share off, so `?ref=<code>` and the checkout work as they do for any coupon.
--
-- learn_referral_rewards: what an inviter earned from a friend's first paid order: one row per order, so counting twice
-- changes nothing. It names the order, never the friend. Paid outside the site, by hand; staff record it.
--
-- learn_callbacks: a learner's own request that the team rings them about a plan: the number they typed for this, and
-- nothing else is done with it. One open request a learner; it goes with the account, when they take it back, and some
-- time after it was answered (LearnPublic.sweep).
--
-- Locks: six new tables; their foreign keys take SHARE ROW EXCLUSIVE locks on organisations, learners, prep_stories,
-- prep_coupons and prep_orders until the file commits. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

CREATE TABLE learn_public_pages (
  org_id       text        NOT NULL REFERENCES organisations (id),
  id           text        NOT NULL CHECK (id IN ('landing', 'blog', 'pricing', 'hall-of-fame', 'referral', 'terms', 'privacy', 'refund')),
  draft        jsonb       NOT NULL CHECK (jsonb_typeof(draft) = 'object' AND octet_length(draft::text) <= 400000),
  live         jsonb       CHECK (live IS NULL OR (jsonb_typeof(live) = 'object' AND octet_length(live::text) <= 400000)),
  -- Bumped by every save, publish and unpublish; `live_version`: the version that was published.
  version      integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  live_version integer,
  updated_by   text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at   timestamptz NOT NULL DEFAULT now(),
  published_by text,
  published_at timestamptz,
  PRIMARY KEY (org_id, id),
  CHECK ((live IS NULL) = (live_version IS NULL) AND (live IS NULL) = (published_at IS NULL))
);

CREATE TABLE learn_blog_posts (
  org_id             text        NOT NULL REFERENCES organisations (id),
  id                 text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  slug               text        NOT NULL CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' AND length(slug) <= 80),
  -- The draft without its body, and the body: {"en"}.
  draft              jsonb       NOT NULL CHECK (jsonb_typeof(draft) = 'object' AND octet_length(draft::text) <= 20000),
  draft_body         jsonb       NOT NULL CHECK (jsonb_typeof(draft_body) = 'object' AND octet_length(draft_body::text) <= 600000),
  -- As published: the same two, and what lists and filters read.
  card               jsonb       CHECK (card IS NULL OR (jsonb_typeof(card) = 'object' AND octet_length(card::text) <= 20000)),
  live_body          jsonb       CHECK (live_body IS NULL OR octet_length(live_body::text) <= 600000),
  tags               text[]      NOT NULL DEFAULT '{}',
  featured           boolean     NOT NULL DEFAULT false,
  version            integer     NOT NULL DEFAULT 1 CHECK (version >= 1),
  live_version       integer,
  -- Times it was read in Learn; shown through the site's floor.
  views              integer     NOT NULL DEFAULT 0 CHECK (views >= 0),
  first_published_at timestamptz,
  published_at       timestamptz,
  published_by       text,
  updated_by         text        NOT NULL CHECK (length(updated_by) BETWEEN 1 AND 200),
  updated_at         timestamptz NOT NULL DEFAULT now(),
  created_at         timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (org_id, id),
  UNIQUE (org_id, slug),
  CHECK ((card IS NULL) = (live_body IS NULL) AND (card IS NULL) = (live_version IS NULL)),
  CHECK (card IS NULL OR first_published_at IS NOT NULL)
);
CREATE INDEX learn_blog_posts_live_idx ON learn_blog_posts (org_id, first_published_at DESC, id) WHERE card IS NOT NULL;

CREATE TABLE learn_hall_entries (
  org_id          text        NOT NULL REFERENCES organisations (id),
  story_id        text        NOT NULL,
  learner_id      text        NOT NULL REFERENCES learners (id),
  -- As the learner chose to be named.
  shown_name      text        NOT NULL CHECK (length(shown_name) BETWEEN 1 AND 80),
  consent_version integer     NOT NULL CHECK (consent_version >= 1),
  consent_at      timestamptz NOT NULL,
  status          text        NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'shown', 'hidden')),
  position        integer     NOT NULL DEFAULT 0,
  decided_by      text        CHECK (decided_by IS NULL OR length(decided_by) BETWEEN 1 AND 200),
  decided_at      timestamptz,
  PRIMARY KEY (org_id, story_id),
  FOREIGN KEY (org_id, story_id) REFERENCES prep_stories (org_id, id) ON DELETE CASCADE,
  CHECK ((status = 'waiting') = (decided_at IS NULL))
);
CREATE INDEX learn_hall_entries_shown_idx ON learn_hall_entries (org_id, position, consent_at DESC) WHERE status = 'shown';
CREATE INDEX learn_hall_entries_learner_idx ON learn_hall_entries (org_id, learner_id);

CREATE TABLE learn_referral_codes (
  org_id     text        NOT NULL REFERENCES organisations (id),
  learner_id text        NOT NULL REFERENCES learners (id),
  code       text        NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  -- Staff stopped it: the code takes nothing off and earns nothing more.
  stopped_at timestamptz,
  stopped_by text        CHECK (stopped_by IS NULL OR length(stopped_by) BETWEEN 1 AND 200),
  PRIMARY KEY (org_id, learner_id),
  UNIQUE (org_id, code),
  FOREIGN KEY (org_id, code) REFERENCES prep_coupons (org_id, code),
  CHECK ((stopped_at IS NULL) = (stopped_by IS NULL))
);

CREATE TABLE learn_referral_rewards (
  org_id       text        NOT NULL REFERENCES organisations (id),
  order_id     text        NOT NULL,
  -- Who earned it; null once their account is deleted.
  learner_id   text        REFERENCES learners (id),
  amount_paise integer     NOT NULL CHECK (amount_paise >= 0),
  state        text        NOT NULL DEFAULT 'pending' CHECK (state IN ('pending', 'due', 'paid', 'void')),
  earned_at    timestamptz NOT NULL,
  due_at       timestamptz NOT NULL,
  -- Why it was cancelled, or how it was paid. Never a bank account.
  note         text        NOT NULL DEFAULT '' CHECK (length(note) <= 200),
  decided_by   text        CHECK (decided_by IS NULL OR length(decided_by) BETWEEN 1 AND 200),
  decided_at   timestamptz,
  PRIMARY KEY (org_id, order_id),
  FOREIGN KEY (org_id, order_id) REFERENCES prep_orders (org_id, id)
);
CREATE INDEX learn_referral_rewards_learner_idx ON learn_referral_rewards (org_id, learner_id, earned_at DESC);
CREATE INDEX learn_referral_rewards_open_idx ON learn_referral_rewards (org_id, state, due_at) WHERE state IN ('pending', 'due');

CREATE TABLE learn_callbacks (
  org_id     text        NOT NULL REFERENCES organisations (id),
  id         text        NOT NULL CHECK (length(id) BETWEEN 1 AND 64),
  learner_id text        NOT NULL REFERENCES learners (id),
  name       text        NOT NULL CHECK (length(name) BETWEEN 1 AND 80),
  -- An Indian mobile number: +91 and ten digits.
  phone      text        NOT NULL CHECK (phone ~ '^\+91[6-9][0-9]{9}$'),
  question   text        NOT NULL DEFAULT '' CHECK (length(question) <= 500),
  asked_at   timestamptz NOT NULL,
  done_at    timestamptz,
  done_by    text        CHECK (done_by IS NULL OR length(done_by) BETWEEN 1 AND 200),
  PRIMARY KEY (org_id, id),
  CHECK ((done_at IS NULL) = (done_by IS NULL))
);
CREATE UNIQUE INDEX learn_callbacks_open_idx ON learn_callbacks (org_id, learner_id) WHERE done_at IS NULL;
CREATE INDEX learn_callbacks_asked_idx ON learn_callbacks (org_id, asked_at);

GRANT SELECT, INSERT, UPDATE ON learn_public_pages, learn_referral_rewards TO parikshaa_app;
GRANT SELECT, INSERT, UPDATE, DELETE ON learn_blog_posts, learn_hall_entries, learn_referral_codes, learn_callbacks TO parikshaa_app;

-- Tenant isolation (the 0075 pattern). The server reads and writes in the staff scope, for a visitor too: it sends only
-- what is published. A learner's own scope reads what names them.
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY['learn_public_pages', 'learn_blog_posts', 'learn_hall_entries', 'learn_referral_codes', 'learn_referral_rewards', 'learn_callbacks']
  LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I AS RESTRICTIVE
      USING (org_id = current_setting('parikshaa.org_id', true))
      WITH CHECK (org_id = current_setting('parikshaa.org_id', true))$p$, t);
    EXECUTE format($p$CREATE POLICY %s_staff ON %I
      USING (current_setting('parikshaa.actor', true) = 'staff')
      WITH CHECK (current_setting('parikshaa.actor', true) = 'staff')$p$, t, t);
  END LOOP;
  FOREACH t IN ARRAY ARRAY['learn_hall_entries', 'learn_referral_codes', 'learn_referral_rewards', 'learn_callbacks']
  LOOP
    EXECUTE format($p$CREATE POLICY %s_own ON %I FOR SELECT
      USING (current_setting('parikshaa.actor', true) = 'learner'
             AND learner_id = nullif(current_setting('parikshaa.learner_id', true), ''))$p$, t, t);
  END LOOP;
END $$;
