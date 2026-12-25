SELECT shelf, COUNT(*) AS books, COUNT(title) AS different_titles
FROM copies
WHERE shelf IS NOT NULL
GROUP BY shelf
ORDER BY shelf;
