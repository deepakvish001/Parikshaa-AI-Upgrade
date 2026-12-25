WITH genres AS (
  SELECT DISTINCT genre FROM tracks WHERE genre IS NOT NULL
),
totals AS (
  SELECT t.genre, p.listener, SUM(p.seconds) AS total_seconds
  FROM plays p
  JOIN tracks t ON t.track_id = p.track_id
  WHERE t.genre IS NOT NULL AND p.seconds IS NOT NULL
  GROUP BY t.genre, p.listener
),
ordered AS (
  SELECT genre, total_seconds,
         ROW_NUMBER() OVER (PARTITION BY genre ORDER BY total_seconds, listener) AS from_bottom,
         ROW_NUMBER() OVER (PARTITION BY genre ORDER BY total_seconds DESC, listener DESC) AS from_top
  FROM totals
),
ranked AS (
  SELECT genre, total_seconds, ABS(from_bottom - from_top) <= 1 AS is_middle
  FROM ordered
),
stats AS (
  SELECT genre, COUNT(*) AS n, SUM(total_seconds) AS sum_seconds,
         MIN(CASE WHEN is_middle THEN total_seconds END)
           + MAX(CASE WHEN is_middle THEN total_seconds END) AS twice_median
  FROM ranked
  GROUP BY genre
)
SELECT g.genre, COALESCE(s.n, 0) AS listeners,
       s.twice_median / 2.0 AS median_seconds,
       ROUND(s.sum_seconds * 1.0 / s.n, 1) AS mean_seconds,
       CASE
         WHEN s.n IS NULL THEN NULL
         WHEN 2 * s.sum_seconds > s.twice_median * s.n THEN 'right-skewed'
         WHEN 2 * s.sum_seconds < s.twice_median * s.n THEN 'left-skewed'
         ELSE 'balanced'
       END AS skew
FROM genres g
LEFT JOIN stats s ON s.genre = g.genre
ORDER BY g.genre;
