SELECT a.account_id,
       MIN(COALESCE(MIN(o.account_id), a.account_id), a.account_id) AS identity_id,
       COUNT(DISTINCT o.account_id) + 1 AS accounts_in_identity
FROM accounts AS a
LEFT JOIN account_identifiers AS m ON m.account_id = a.account_id
LEFT JOIN account_identifiers AS o
  ON o.kind = m.kind AND o.value = m.value AND o.account_id <> a.account_id
GROUP BY a.account_id
ORDER BY identity_id, a.account_id;
