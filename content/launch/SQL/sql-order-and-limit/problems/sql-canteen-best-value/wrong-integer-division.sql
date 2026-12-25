SELECT name, price, grams
FROM snacks
ORDER BY grams / price DESC, price, name
LIMIT 3;
