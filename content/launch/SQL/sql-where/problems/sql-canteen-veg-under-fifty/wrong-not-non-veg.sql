SELECT name, price
FROM menu
WHERE food_type <> 'non-veg' AND price < 50;
