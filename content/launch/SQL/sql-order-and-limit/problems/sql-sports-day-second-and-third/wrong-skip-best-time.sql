SELECT bib_no, runner, time_ms
FROM finishers
WHERE time_ms > (SELECT MIN(time_ms) FROM finishers)
ORDER BY time_ms, bib_no
LIMIT 2;
