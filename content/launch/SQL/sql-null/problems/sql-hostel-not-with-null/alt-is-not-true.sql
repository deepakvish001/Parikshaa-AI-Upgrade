SELECT roll_no, name
FROM residents
WHERE (fee_due > 500 OR warnings >= 3) IS NOT TRUE
ORDER BY roll_no;
