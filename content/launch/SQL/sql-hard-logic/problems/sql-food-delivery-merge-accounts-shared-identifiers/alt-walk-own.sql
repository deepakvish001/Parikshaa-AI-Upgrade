WITH RECURSIVE links AS (
  SELECT DISTINCT a.account_id AS from_id, b.account_id AS to_id
  FROM account_identifiers AS a
  JOIN account_identifiers AS b ON b.kind = a.kind AND b.value = a.value
),
reach(start_id, account_id) AS (
  SELECT account_id, account_id FROM accounts
  UNION
  SELECT r.start_id, l.to_id
  FROM reach AS r
  JOIN links AS l ON l.from_id = r.account_id
),
own AS (
  SELECT start_id AS account_id, MIN(account_id) AS identity_id
  FROM reach
  GROUP BY start_id
)
SELECT account_id, identity_id,
       COUNT(*) OVER (PARTITION BY identity_id) AS accounts_in_identity
FROM own
ORDER BY identity_id, account_id;
