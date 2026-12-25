SELECT bib_no, runner, time_ms
FROM finishers
ORDER BY time_ms, runner
LIMIT 2 OFFSET 1;
