WITH RECURSIVE
ordered AS (
  SELECT charge_id, secs, grp,
         ROW_NUMBER() OVER (PARTITION BY grp ORDER BY secs, charge_id) AS rn
  FROM (
    SELECT charge_id, CAST(strftime('%s', charged_at) AS INTEGER) AS secs,
           DENSE_RANK() OVER (
             ORDER BY card_id, merchant, amount, CASE WHEN card_id IS NULL THEN charge_id END
           ) AS grp
    FROM charges
  )
),
walk(grp, rn, charge_id, kept_id, kept_secs) AS (
  SELECT grp, rn, charge_id, charge_id, secs
  FROM ordered
  WHERE rn = 1
  UNION ALL
  SELECT o.grp, o.rn, o.charge_id,
         CASE WHEN o.secs - w.kept_secs <= 120 THEN w.kept_id ELSE o.charge_id END,
         CASE WHEN o.secs - w.kept_secs <= 120 THEN w.kept_secs ELSE o.secs END
  FROM walk AS w
  JOIN ordered AS o ON o.grp = w.grp AND o.rn = w.rn + 1
)
SELECT c.charge_id, c.card_id, c.merchant, c.amount, c.charged_at, COUNT(*) - 1 AS dropped
FROM walk AS w
JOIN charges AS c ON c.charge_id = w.kept_id
GROUP BY c.charge_id
ORDER BY c.charge_id;
