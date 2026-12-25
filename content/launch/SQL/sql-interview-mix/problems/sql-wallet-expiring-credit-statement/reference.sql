WITH RECURSIVE ordered AS (
  SELECT user_id, debit_id, spent_on, amount,
         ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY spent_on, debit_id) AS n
  FROM debits
),
walk AS (
  SELECT u.user_id, 0 AS n, 0 AS debit_id, '' AS spent_on, 0 AS amount, 0 AS available,
         (SELECT json_group_object(c.credit_id, c.amount)
          FROM credits AS c WHERE c.user_id = u.user_id) AS state
  FROM (SELECT DISTINCT user_id FROM debits) AS u
  UNION ALL
  SELECT w.user_id, o.n, o.debit_id, o.spent_on, o.amount,
         (SELECT COALESCE(SUM(s.value), 0)
          FROM json_each(w.state) AS s
          JOIN credits AS c ON c.credit_id = CAST(s.key AS INTEGER)
          WHERE c.credited_on <= o.spent_on
            AND (c.expires_on IS NULL OR c.expires_on >= o.spent_on)),
         (SELECT json_group_object(t.credit_id,
                   t.rem - CASE WHEN t.usable
                                THEN MAX(0, MIN(t.rem, o.amount - t.ahead))
                                ELSE 0 END)
          FROM (SELECT c.credit_id, s.value AS rem,
                       c.credited_on <= o.spent_on
                         AND (c.expires_on IS NULL OR c.expires_on >= o.spent_on) AS usable,
                       COALESCE(SUM(CASE WHEN c.credited_on <= o.spent_on
                                          AND (c.expires_on IS NULL OR c.expires_on >= o.spent_on)
                                         THEN s.value ELSE 0 END)
                                OVER (ORDER BY c.expires_on IS NULL, c.expires_on, c.credit_id
                                      ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING), 0) AS ahead
                FROM json_each(w.state) AS s
                JOIN credits AS c ON c.credit_id = CAST(s.key AS INTEGER)) AS t)
  FROM walk AS w
  JOIN ordered AS o ON o.user_id = w.user_id AND o.n = w.n + 1
)
SELECT user_id, debit_id, spent_on, amount,
       MIN(amount, available) AS from_wallet,
       amount - MIN(amount, available) AS from_card,
       available - MIN(amount, available) AS balance_after
FROM walk
WHERE n > 0
ORDER BY user_id, spent_on, debit_id;
