SELECT roll_no, name,
       COALESCE(own_phone, parent_phone, guardian_phone, 'no number') AS contact
FROM students
ORDER BY roll_no;
