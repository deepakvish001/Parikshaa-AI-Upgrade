WITH clean AS (
  SELECT rider_id, logged_at, status,
         ROW_NUMBER() OVER (PARTITION BY rider_id, logged_at ORDER BY log_id DESC) AS rn
  FROM rider_log
  WHERE status IS NOT NULL
),
flagged AS (
  SELECT rider_id, logged_at, status,
         LAG(status) OVER (PARTITION BY rider_id ORDER BY logged_at) AS prev_status
  FROM clean
  WHERE rn = 1
),
starts AS (
  SELECT rider_id, logged_at, status
  FROM flagged
  WHERE status IS NOT prev_status
),
spells AS (
  SELECT rider_id,
         ROW_NUMBER() OVER (PARTITION BY rider_id ORDER BY logged_at) AS spell_no,
         status,
         logged_at AS started_at,
         LEAD(logged_at) OVER (PARTITION BY rider_id ORDER BY logged_at) AS ended_at
  FROM starts
)
SELECT rider_id, spell_no, status, started_at, ended_at,
       CAST(ROUND((strftime('%s', ended_at) - strftime('%s', started_at)) / 60.0) AS INTEGER) AS minutes
FROM spells
ORDER BY rider_id, spell_no;
