WITH checked AS (
  SELECT l.account_id, a.holder, l.entry_id, l.posted_at,
         COALESCE(LAG(l.balance_after_paise) OVER (PARTITION BY l.account_id ORDER BY l.posted_at, l.entry_id), a.opening_paise) + l.amount_paise AS expected_paise,
         l.balance_after_paise AS stored_paise
  FROM ledger l
  JOIN accounts a ON a.account_id = l.account_id
),
bad AS (
  SELECT *,
         ROW_NUMBER() OVER (PARTITION BY account_id ORDER BY posted_at, entry_id) AS bad_no,
         COUNT(*) OVER (PARTITION BY account_id) AS bad_rows
  FROM checked
  WHERE stored_paise IS NOT expected_paise
)
SELECT account_id, holder, entry_id, posted_at, expected_paise, stored_paise,
       stored_paise - expected_paise AS drift_paise, bad_rows
FROM bad
WHERE bad_no = 1
ORDER BY account_id;
