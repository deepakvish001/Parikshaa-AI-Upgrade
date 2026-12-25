WITH clean AS (
  SELECT a.rider_id, a.logged_at, a.status
  FROM rider_log a
  WHERE a.log_id IN (
    SELECT MAX(log_id) FROM rider_log WHERE status IS NOT NULL GROUP BY rider_id, logged_at
  )
),
numbered AS (
  SELECT rider_id, logged_at, status,
         ROW_NUMBER() OVER (PARTITION BY rider_id ORDER BY logged_at)
         - ROW_NUMBER() OVER (PARTITION BY rider_id, status ORDER BY logged_at) AS grp
  FROM clean
),
islands AS (
  SELECT rider_id, status, MIN(logged_at) AS started_at
  FROM numbered
  GROUP BY rider_id, status, grp
),
spells AS (
  SELECT rider_id, status, started_at,
         COUNT(*) OVER (PARTITION BY rider_id ORDER BY started_at) AS spell_no,
         LEAD(started_at) OVER (PARTITION BY rider_id ORDER BY started_at) AS ended_at
  FROM islands
)
SELECT rider_id, spell_no, status, started_at, ended_at,
       CAST((strftime('%s', ended_at) - strftime('%s', started_at)) / 60 AS INTEGER) AS minutes
FROM spells
ORDER BY rider_id, spell_no;
