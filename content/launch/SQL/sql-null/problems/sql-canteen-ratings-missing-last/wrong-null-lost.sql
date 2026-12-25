SELECT dish_id, dish, price, rating
FROM dishes
WHERE rating < 4
ORDER BY rating, price DESC, dish_id;
