SELECT student_id, student
FROM contacts
WHERE NULLIF(phone, '') IS NULL
ORDER BY student_id;
