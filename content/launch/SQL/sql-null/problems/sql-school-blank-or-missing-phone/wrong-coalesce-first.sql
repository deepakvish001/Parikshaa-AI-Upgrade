SELECT student_id, student
FROM contacts
WHERE COALESCE(phone, alt_phone) IS NULL
   OR COALESCE(phone, alt_phone) = ''
ORDER BY student_id;
