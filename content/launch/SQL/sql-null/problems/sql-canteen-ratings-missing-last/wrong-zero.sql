SELECT dish_id, dish, price, rating
FROM dishes
WHERE COALESCE(rating, 0) < 4
ORDER BY COALESCE(rating, 0), price DESC, dish_id;
