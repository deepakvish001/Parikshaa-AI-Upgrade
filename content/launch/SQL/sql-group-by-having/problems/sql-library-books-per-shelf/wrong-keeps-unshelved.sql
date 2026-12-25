SELECT shelf, COUNT(*) AS books, COUNT(DISTINCT title) AS different_titles
FROM copies
GROUP BY shelf
ORDER BY shelf;
