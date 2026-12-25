WITH
timed AS (
  SELECT event_id, user_id, kind, campaign,
         CAST(strftime('%s', happened_at) AS INTEGER) AS ts
  FROM app_events
),
marked AS (
  SELECT *,
         CASE WHEN ts - LAG(ts) OVER (PARTITION BY user_id ORDER BY ts, event_id) <= 1800
              THEN 0 ELSE 1 END AS starts
  FROM timed
),
sessions AS (
  SELECT *,
         SUM(starts) OVER (PARTITION BY user_id ORDER BY ts, event_id) AS session_no
  FROM marked
),
candidates AS (
  SELECT o.event_id, o.user_id, o.session_no, t.campaign,
         CASE WHEN t.event_id IS NULL THEN 'none'
              WHEN t.session_no = o.session_no THEN 'same_session'
              ELSE 'last_24h' END AS credit,
         ROW_NUMBER() OVER (PARTITION BY o.event_id ORDER BY t.ts DESC, t.event_id DESC) AS rn
  FROM sessions o
  LEFT JOIN sessions t
    ON t.user_id = o.user_id
   AND t.kind = 'touch'
   AND t.campaign IS NOT NULL
   AND t.ts <= o.ts
   AND (t.session_no = o.session_no OR t.ts >= o.ts - 86400)
  WHERE o.kind = 'order'
)
SELECT event_id, user_id, session_no, campaign, credit
FROM candidates
WHERE rn = 1
ORDER BY event_id;
