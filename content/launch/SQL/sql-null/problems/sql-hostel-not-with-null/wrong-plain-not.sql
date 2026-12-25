SELECT roll_no, name
FROM residents
WHERE NOT (fee_due > 500 OR warnings >= 3)
ORDER BY roll_no;
