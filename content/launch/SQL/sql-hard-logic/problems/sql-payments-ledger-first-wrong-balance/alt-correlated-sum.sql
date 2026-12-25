WITH checked AS (
  SELECT l.account_id, a.holder, l.entry_id, l.posted_at, l.balance_after_paise AS stored_paise,
         a.opening_paise + (
           SELECT SUM(p.amount_paise) FROM ledger p
           WHERE p.account_id = l.account_id AND (p.posted_at, p.entry_id) <= (l.posted_at, l.entry_id)
         ) AS expected_paise
  FROM ledger l
  JOIN accounts a ON a.account_id = l.account_id
),
bad AS (
  SELECT * FROM checked WHERE stored_paise IS NOT expected_paise
)
SELECT b.account_id, b.holder, b.entry_id, b.posted_at, b.expected_paise, b.stored_paise,
       b.stored_paise - b.expected_paise AS drift_paise,
       (SELECT COUNT(*) FROM bad c WHERE c.account_id = b.account_id) AS bad_rows
FROM bad b
WHERE NOT EXISTS (
  SELECT 1 FROM bad e
  WHERE e.account_id = b.account_id AND (e.posted_at, e.entry_id) < (b.posted_at, b.entry_id)
)
ORDER BY b.account_id;
