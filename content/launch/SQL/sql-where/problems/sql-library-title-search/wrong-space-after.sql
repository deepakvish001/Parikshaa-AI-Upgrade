SELECT book_id, title, shelf_code
FROM books
WHERE title LIKE '%data %'
  AND shelf_code LIKE 'CS-__'
ORDER BY book_id;
