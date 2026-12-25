SELECT name, price, grams
FROM snacks
ORDER BY CAST(price AS REAL) / grams, price, name
LIMIT 3;
