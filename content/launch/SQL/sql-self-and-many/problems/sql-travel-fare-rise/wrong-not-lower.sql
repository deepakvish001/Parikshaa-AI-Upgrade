SELECT n.package_code, n.season_year, o.price AS old_price, n.price AS new_price,
       n.price - o.price AS rise
FROM fares n
JOIN fares o
  ON o.package_code = n.package_code AND o.season_year = n.season_year - 1
WHERE n.price >= o.price
ORDER BY n.package_code, n.season_year;
