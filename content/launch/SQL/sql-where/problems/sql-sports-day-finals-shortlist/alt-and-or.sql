SELECT entry_id, athlete, event
FROM heats
WHERE (event = '100m' OR event = '200m' OR event = 'Long Jump')
  AND house <> 'Yellow'
  AND house <> 'Black'
  AND NOT (heat_place <> 1 AND points < 80)
ORDER BY entry_id;
