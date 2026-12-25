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
kept(grp, rn, charge_id, secs) AS (
  SELECT grp, rn, charge_id, secs
  FROM ordered
  WHERE rn = 1
  UNION ALL
  SELECT o.grp, o.rn, o.charge_id, o.secs
  FROM kept AS k
  JOIN ordered AS o
    ON o.grp = k.grp
   AND o.rn = (
         SELECT MIN(n.rn)
         FROM ordered AS n
         WHERE n.grp = k.grp AND n.secs > k.secs + 120
       )
),
sizes AS (
  SELECT grp, COUNT(*) AS n
  FROM ordered
  GROUP BY grp
),
spans AS (
  SELECT k.charge_id,
         COALESCE(LEAD(k.rn) OVER (PARTITION BY k.grp ORDER BY k.rn), s.n + 1) - k.rn - 1 AS dropped
  FROM kept AS k
  JOIN sizes AS s ON s.grp = k.grp
)
SELECT c.charge_id, c.card_id, c.merchant, c.amount, c.charged_at, p.dropped
FROM spans AS p
JOIN charges AS c ON c.charge_id = p.charge_id
ORDER BY c.charge_id;
