SELECT transfer_id, amount,
       CASE WHEN reference IS NULL OR reference = '' THEN 'missing' ELSE 'malformed' END AS problem
FROM transfers
WHERE reference IS NULL
   OR reference NOT LIKE 'TXN-_______'
ORDER BY transfer_id;
