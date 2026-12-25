WITH RECURSIVE ordered AS (
  SELECT user_id, debit_id, spent_on, amount,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY spent_on, debit_id) AS n
  FROM debits
),
ranked AS (
  SELECT credit_id, user_id, credited_on, amount, expires_on,
         ROW_NUMBER() OVER (PARTITION BY user_id
                            ORDER BY COALESCE(expires_on, '9999-12-31'), credit_id) AS k
  FROM credits
),
walk(user_id, n, k, paid, state) AS (
  SELECT u.user_id, 1, 0, 0,
         (SELECT json_group_object(c.credit_id, c.amount)
          FROM credits AS c WHERE c.user_id = u.user_id)
  FROM (SELECT DISTINCT user_id FROM debits) AS u
  UNION ALL
  SELECT w.user_id,
         CASE WHEN r.k IS NULL THEN w.n + 1 ELSE w.n END,
         CASE WHEN r.k IS NULL THEN 0 ELSE r.k END,
         CASE WHEN r.k IS NULL THEN 0
              WHEN r.credited_on <= o.spent_on AND COALESCE(r.expires_on, '9999-12-31') >= o.spent_on
              THEN w.paid + MIN(o.amount - w.paid, json_extract(w.state, '$."' || r.credit_id || '"'))
              ELSE w.paid END,
         CASE WHEN r.k IS NOT NULL
                   AND r.credited_on <= o.spent_on AND COALESCE(r.expires_on, '9999-12-31') >= o.spent_on
              THEN json_set(w.state, '$."' || r.credit_id || '"',
                     json_extract(w.state, '$."' || r.credit_id || '"')
                       - MIN(o.amount - w.paid, json_extract(w.state, '$."' || r.credit_id || '"')))
              ELSE w.state END
  FROM walk AS w
  JOIN ordered AS o ON o.user_id = w.user_id AND o.n = w.n
  LEFT JOIN ranked AS r ON r.user_id = w.user_id AND r.k = w.k + 1
)
SELECT w.user_id, o.debit_id, o.spent_on, o.amount,
       w.paid AS from_wallet,
       o.amount - w.paid AS from_card,
       (SELECT COALESCE(SUM(json_extract(w.state, '$."' || r.credit_id || '"')), 0)
        FROM ranked AS r
        WHERE r.user_id = w.user_id AND r.credited_on <= o.spent_on
          AND COALESCE(r.expires_on, '9999-12-31') >= o.spent_on) AS balance_after
FROM walk AS w
JOIN ordered AS o ON o.user_id = w.user_id AND o.n = w.n
WHERE w.k = (SELECT COUNT(*) FROM ranked AS r WHERE r.user_id = w.user_id)
ORDER BY w.user_id, o.spent_on, o.debit_id;
