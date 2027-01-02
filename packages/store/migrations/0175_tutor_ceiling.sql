-- What learners' AI may spend in a month, apart from the organisation's whole budget (docs/PREP-TRACKER.md).
--
-- prep_settings.tutor_ceiling_micro_usd: the most the tutor (Sahayak) and its helper in projects may spend in a calendar
-- month (UTC), in micro-dollars, as organisations.monthly_spend_cap_micro_usd is. They stop at it, and at the whole budget
-- too; grading and everything else an exam needs stop at the whole budget alone. Null: none set, and they do not answer.
--
-- A practice site whose tutor is on now goes on answering, with a ceiling of 25 dollars a month; or, where its organisation
-- has a budget, a quarter of it if that is less. A site whose tutor spent more than that in its busiest month so far gets
-- that month's spend, but never over half of the budget. A site whose tutor is off gets none: staff set one to turn it on.
--
-- Safe while the previous API serves: it does not name the column, and a site it opens meanwhile has none until staff set
-- it. Locks: prep_settings is held ACCESS EXCLUSIVE until the file commits, with one row written for each practice site (few);
-- model_usage is only read. No lock is waited for over 5 s.
SET LOCAL lock_timeout = '5s';

ALTER TABLE prep_settings ADD COLUMN tutor_ceiling_micro_usd bigint CHECK (tutor_ceiling_micro_usd > 0);

WITH busiest AS (
  SELECT org_id, max(spent) AS most
    FROM (SELECT org_id, sum(cost_micro_usd) AS spent FROM model_usage WHERE route = 'tutor' GROUP BY org_id, date_trunc('month', at AT TIME ZONE 'UTC')) months
   GROUP BY org_id
), sites AS (
  SELECT s.org_id, o.monthly_spend_cap_micro_usd::numeric AS budget, coalesce(b.most, 0) AS most
    FROM practice_sites s
    JOIN organisations o ON o.id = s.org_id
    LEFT JOIN prep_settings p ON p.org_id = s.org_id
    LEFT JOIN busiest b ON b.org_id = s.org_id
   WHERE coalesce(p.tutor_enabled, true)
)
INSERT INTO prep_settings (org_id, tutor_ceiling_micro_usd)
SELECT org_id,
       -- To the next whole cent, and at least one: a budget of nothing stops everything by itself.
       greatest(1, ceil(CASE WHEN budget IS NULL THEN greatest(25000000, most)
                             ELSE least(budget / 2, greatest(least(25000000, budget / 4), most)) END / 10000)) * 10000
  FROM sites
ON CONFLICT (org_id) DO UPDATE SET tutor_ceiling_micro_usd = excluded.tutor_ceiling_micro_usd;
