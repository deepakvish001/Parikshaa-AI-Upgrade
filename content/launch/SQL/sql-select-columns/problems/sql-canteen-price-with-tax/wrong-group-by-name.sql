SELECT name, price + price * 5 / 100 AS price_with_tax
FROM menu
GROUP BY name;
