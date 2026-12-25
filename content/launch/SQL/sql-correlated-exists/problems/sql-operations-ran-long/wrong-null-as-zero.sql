SELECT o.op_id, o.op_type, o.surgeon, o.minutes,
       ROUND(o.minutes - (SELECT AVG(COALESCE(p.minutes, 0)) FROM operations AS p
                          WHERE p.op_type = o.op_type AND p.status = 'done'), 1) AS extra_minutes
FROM operations AS o
WHERE o.status = 'done'
  AND o.minutes > (SELECT AVG(COALESCE(p.minutes, 0)) FROM operations AS p
                   WHERE p.op_type = o.op_type AND p.status = 'done')
ORDER BY extra_minutes DESC, o.op_id;
