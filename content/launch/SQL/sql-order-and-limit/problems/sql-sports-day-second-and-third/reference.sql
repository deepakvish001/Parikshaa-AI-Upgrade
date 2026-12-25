SELECT bib_no, runner, time_ms
FROM finishers
ORDER BY time_ms, bib_no
LIMIT 2 OFFSET 1;
