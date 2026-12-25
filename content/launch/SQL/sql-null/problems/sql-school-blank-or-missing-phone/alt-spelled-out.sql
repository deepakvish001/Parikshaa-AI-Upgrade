SELECT student_id, student
FROM contacts
WHERE (phone IS NULL OR phone = '')
  AND (alt_phone IS NULL OR alt_phone = '')
ORDER BY student_id;
