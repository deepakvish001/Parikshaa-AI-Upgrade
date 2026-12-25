SELECT transfer_id, amount,
       CASE WHEN COALESCE(reference, '') = '' THEN 'missing' ELSE 'malformed' END AS problem
FROM transfers
WHERE NOT COALESCE(
        length(reference) = 11
        AND substr(reference, 1, 4) = 'TXN-'
        AND substr(reference, 5, 6) NOT GLOB '*[^0-9]*'
        AND substr(reference, 11, 1) BETWEEN 'A' AND 'Z',
      0)
ORDER BY transfer_id;
