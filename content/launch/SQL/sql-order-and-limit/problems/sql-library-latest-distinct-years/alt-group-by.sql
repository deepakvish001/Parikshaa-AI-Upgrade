SELECT published_year
FROM books
GROUP BY published_year
ORDER BY published_year DESC
LIMIT 3;
