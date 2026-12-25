SELECT package_code, season_year, prev_price AS old_price, price AS new_price,
       price - prev_price AS rise
FROM (
  SELECT package_code, season_year, price,
         LAG(price) OVER w AS prev_price,
         LAG(season_year) OVER w AS prev_year
  FROM fares
  WINDOW w AS (PARTITION BY package_code ORDER BY season_year)
)
WHERE prev_year = season_year - 1 AND price > prev_price
ORDER BY package_code, season_year;
