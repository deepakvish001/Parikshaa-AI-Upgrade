SELECT name, price, grams
FROM snacks
ORDER BY grams * 1.0 / price DESC, price, name
LIMIT 3;
