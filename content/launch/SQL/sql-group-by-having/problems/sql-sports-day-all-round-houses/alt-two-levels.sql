SELECT house, COUNT(*) AS medal_events, SUM(in_event) AS medals
FROM (
  SELECT house, event, COUNT(*) AS in_event
  FROM results
  WHERE position IN (1, 2, 3)
  GROUP BY house, event
) AS per_event
GROUP BY house
HAVING COUNT(*) >= 3
ORDER BY medal_events DESC, house;
