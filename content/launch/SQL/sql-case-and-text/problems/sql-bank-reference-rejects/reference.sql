SELECT transfer_id, amount,
       CASE WHEN reference IS NULL OR reference = '' THEN 'missing' ELSE 'malformed' END AS problem
FROM transfers
WHERE reference IS NULL
   OR reference NOT GLOB 'TXN-[0-9][0-9][0-9][0-9][0-9][0-9][A-Z]'
ORDER BY transfer_id;
