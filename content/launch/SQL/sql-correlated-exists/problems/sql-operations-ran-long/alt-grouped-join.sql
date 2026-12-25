WITH typical AS (
  SELECT op_type, AVG(minutes) AS avg_min
  FROM operations
  WHERE status = 'done'
  GROUP BY op_type
)
SELECT o.op_id, o.op_type, o.surgeon, o.minutes,
       ROUND(o.minutes - t.avg_min, 1) AS extra_minutes
FROM operations AS o
JOIN typical AS t ON t.op_type = o.op_type
WHERE o.status = 'done' AND o.minutes > t.avg_min
ORDER BY extra_minutes DESC, o.op_id;
