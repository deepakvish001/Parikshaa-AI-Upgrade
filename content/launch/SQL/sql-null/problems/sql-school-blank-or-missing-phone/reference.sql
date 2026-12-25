SELECT student_id, student
FROM contacts
WHERE COALESCE(NULLIF(phone, ''), NULLIF(alt_phone, '')) IS NULL
ORDER BY student_id;
