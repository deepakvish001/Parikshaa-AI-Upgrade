SELECT DISTINCT published_year
FROM books
WHERE published_year >= (SELECT MAX(published_year) FROM books) - 2
ORDER BY published_year DESC;
