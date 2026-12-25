SELECT MIN(book_id) AS book_id, title
FROM books
GROUP BY title
ORDER BY title
LIMIT 4 OFFSET 4;
