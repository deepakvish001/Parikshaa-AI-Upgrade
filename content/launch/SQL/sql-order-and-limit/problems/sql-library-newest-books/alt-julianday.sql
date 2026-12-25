SELECT title, added_on
FROM books
ORDER BY julianday(added_on) DESC;
