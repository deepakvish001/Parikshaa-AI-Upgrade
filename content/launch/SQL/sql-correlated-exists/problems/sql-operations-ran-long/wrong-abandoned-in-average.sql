SELECT o.op_id, o.op_type, o.surgeon, o.minutes,
       ROUND(o.minutes - (SELECT AVG(p.minutes) FROM operations AS p
                          WHERE p.op_type = o.op_type), 1) AS extra_minutes
FROM operations AS o
WHERE o.status = 'done'
  AND o.minutes > (SELECT AVG(p.minutes) FROM operations AS p
                   WHERE p.op_type = o.op_type)
ORDER BY extra_minutes DESC, o.op_id;
