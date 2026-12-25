SELECT n.package_code, n.season_year, COALESCE(o.price, 0) AS old_price, n.price AS new_price,
       n.price - COALESCE(o.price, 0) AS rise
FROM fares n
JOIN fares o
  ON o.package_code = n.package_code AND o.season_year = n.season_year - 1
WHERE n.price > COALESCE(o.price, 0)
ORDER BY n.package_code, n.season_year;
