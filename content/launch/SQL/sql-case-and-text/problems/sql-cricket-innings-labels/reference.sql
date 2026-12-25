SELECT innings_id, player, runs,
       CASE
         WHEN runs IS NULL THEN 'did not bat'
         WHEN runs >= 100 THEN 'century'
         WHEN runs >= 50 THEN 'fifty'
         WHEN runs = 0 AND not_out = 0 THEN 'duck'
         ELSE 'other'
       END AS tag
FROM innings
ORDER BY innings_id;
