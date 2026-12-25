WITH timed AS (
  SELECT charge_id, CAST(strftime('%s', charged_at) AS INTEGER) AS secs,
         DENSE_RANK() OVER (
           ORDER BY card_id, merchant, amount, CASE WHEN card_id IS NULL THEN charge_id END
         ) AS grp
  FROM charges
),
bucketed AS (
  SELECT charge_id, secs, grp, (secs - MIN(secs) OVER (PARTITION BY grp)) / 121 AS bucket
  FROM timed
),
marked AS (
  SELECT charge_id,
         ROW_NUMBER() OVER (PARTITION BY grp, bucket ORDER BY secs, charge_id) AS rn,
         COUNT(*) OVER (PARTITION BY grp, bucket) AS n
  FROM bucketed
)
SELECT c.charge_id, c.card_id, c.merchant, c.amount, c.charged_at, m.n - 1 AS dropped
FROM marked AS m
JOIN charges AS c ON c.charge_id = m.charge_id
WHERE m.rn = 1
ORDER BY c.charge_id;
