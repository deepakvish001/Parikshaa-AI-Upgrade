SELECT roll_no, name
FROM residents
WHERE COALESCE(fee_due, 0) <= 500
  AND COALESCE(warnings, 0) < 3
ORDER BY roll_no;
