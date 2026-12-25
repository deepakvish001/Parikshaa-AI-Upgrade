SELECT student_id, student
FROM contacts
WHERE phone IS NULL AND alt_phone IS NULL
ORDER BY student_id;
