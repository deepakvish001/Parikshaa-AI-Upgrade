WITH
timed AS (
  SELECT event_id, user_id, kind, campaign,
         CAST(strftime('%s', happened_at) AS INTEGER) AS ts
  FROM app_events
),
gaps AS (
  SELECT *, ts - LAG(ts) OVER (PARTITION BY user_id ORDER BY ts, event_id) AS gap
  FROM timed
),
sessions AS (
  SELECT *,
         COUNT(CASE WHEN gap IS NULL OR gap > 1800 THEN 1 END)
           OVER (PARTITION BY user_id ORDER BY ts, event_id) AS session_no
  FROM gaps
),
picked AS (
  SELECT o.event_id, o.user_id, o.session_no,
         (SELECT t.event_id FROM sessions t
          WHERE t.user_id = o.user_id AND t.kind = 'touch' AND t.campaign IS NOT NULL
            AND t.ts <= o.ts
            AND (t.session_no = o.session_no OR o.ts - t.ts <= 86400)
          ORDER BY t.ts DESC, t.event_id DESC
          LIMIT 1) AS touch_id
  FROM sessions o
  WHERE o.kind = 'order'
)
SELECT p.event_id, p.user_id, p.session_no, t.campaign,
       CASE WHEN t.event_id IS NULL THEN 'none'
            WHEN t.session_no = p.session_no THEN 'same_session'
            ELSE 'last_24h' END AS credit
FROM picked p
LEFT JOIN sessions t ON t.event_id = p.touch_id
ORDER BY p.event_id;
