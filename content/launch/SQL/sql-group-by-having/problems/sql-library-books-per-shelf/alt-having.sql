SELECT shelf,
       COUNT(copy_id) AS books,
       COUNT(DISTINCT title) AS different_titles
FROM copies
GROUP BY shelf
HAVING shelf IS NOT NULL
ORDER BY shelf;
