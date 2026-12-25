SELECT roll_no, name,
       IFNULL(own_phone, IFNULL(parent_phone, IFNULL(guardian_phone, 'no number'))) AS contact
FROM students
ORDER BY roll_no;
