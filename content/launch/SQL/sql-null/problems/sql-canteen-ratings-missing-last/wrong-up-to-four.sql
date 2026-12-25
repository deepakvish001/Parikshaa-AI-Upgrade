SELECT dish_id, dish, price, rating
FROM dishes
WHERE rating <= 4 OR rating IS NULL
ORDER BY rating IS NULL, rating, price DESC, dish_id;
