SELECT roll_no, name
FROM residents
WHERE (fee_due IS NULL OR fee_due <= 500)
  AND (warnings IS NULL OR warnings < 3)
ORDER BY roll_no;
