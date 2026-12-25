SELECT entry_id, athlete, event
FROM heats
WHERE event IN ('100m', '200m', 'Long Jump')
  AND house NOT IN ('Yellow', 'Black')
  AND (heat_place = 1 OR points >= 80)
ORDER BY entry_id;
