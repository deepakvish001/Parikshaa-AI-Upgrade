WITH flagged AS (
  SELECT charge_id, secs, grp,
         CASE WHEN secs - LAG(secs) OVER (PARTITION BY grp ORDER BY secs, charge_id) <= 120 THEN 0 ELSE 1 END AS starts
  FROM (
    SELECT charge_id, CAST(strftime('%s', charged_at) AS INTEGER) AS secs,
           DENSE_RANK() OVER (
             ORDER BY card_id, merchant, amount, CASE WHEN card_id IS NULL THEN charge_id END
           ) AS grp
    FROM charges
  )
),
blocks AS (
  SELECT charge_id, grp, SUM(starts) OVER (PARTITION BY grp ORDER BY secs, charge_id) AS block, starts
  FROM flagged
)
SELECT c.charge_id, c.card_id, c.merchant, c.amount, c.charged_at, COUNT(*) - 1 AS dropped
FROM (
  SELECT MAX(CASE WHEN starts = 1 THEN charge_id END) AS first_id
  FROM blocks
  GROUP BY grp, block
) AS f
JOIN blocks AS a ON a.charge_id = f.first_id
JOIN blocks AS b ON b.grp = a.grp AND b.block = a.block
JOIN charges AS c ON c.charge_id = f.first_id
GROUP BY c.charge_id
ORDER BY c.charge_id;
