WITH RECURSIVE o AS (
  SELECT category, dish, amount, date(ordered_on, 'start of month') AS m
  FROM orders
),
calendar(category, m) AS (
  SELECT category, MIN(m) FROM o GROUP BY category
  UNION ALL
  SELECT category, date(m, '+1 month') FROM calendar
  WHERE m < (SELECT MAX(m) FROM o)
),
monthly AS (
  SELECT c.category, c.m, COALESCE(SUM(o.amount), 0) AS revenue
  FROM calendar AS c
  LEFT JOIN o ON o.category = c.category AND o.m = c.m
  GROUP BY c.category, c.m
),
changes AS (
  SELECT category, m, revenue,
         LAG(revenue) OVER (PARTITION BY category ORDER BY m) AS prev,
         revenue - LAG(revenue) OVER (PARTITION BY category ORDER BY m) AS diff
  FROM monthly
),
dish_diff AS (
  SELECT category, m, dish, SUM(amount) AS diff
  FROM (
    SELECT category, m, dish, amount FROM o
    UNION ALL
    SELECT category, date(m, '+1 month'), dish, -amount FROM o
  )
  GROUP BY category, m, dish
),
drivers AS (
  SELECT d.category, d.m, d.dish,
         ROW_NUMBER() OVER (PARTITION BY d.category, d.m
                            ORDER BY ABS(d.diff) DESC, d.dish) AS pos
  FROM dish_diff AS d
  JOIN changes AS c ON c.category = d.category AND c.m = d.m
  WHERE (c.diff > 0 AND d.diff > 0) OR (c.diff < 0 AND d.diff < 0)
)
SELECT strftime('%Y-%m', c.m) AS month, c.category, c.revenue,
       c.diff AS change_amount,
       CASE WHEN c.prev > 0 THEN ROUND(100.0 * c.diff / c.prev, 1) END AS growth_pct,
       d.dish AS driver
FROM changes AS c
LEFT JOIN drivers AS d ON d.category = c.category AND d.m = c.m AND d.pos = 1
ORDER BY c.category, c.m;
