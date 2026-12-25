SELECT dish_id, dish, price, rating
FROM dishes
WHERE COALESCE(rating, 0) < 4
ORDER BY rating ASC NULLS LAST, price DESC, dish_id;
