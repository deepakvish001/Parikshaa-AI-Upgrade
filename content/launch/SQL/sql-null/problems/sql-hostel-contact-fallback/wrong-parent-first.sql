SELECT roll_no, name,
       COALESCE(parent_phone, own_phone, guardian_phone, 'no number') AS contact
FROM students
ORDER BY roll_no;
