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
dish_month AS (
  SELECT category, m, dish, SUM(amount) AS total
  FROM o
  GROUP BY category, m, dish
),
dish_diff AS (
  SELECT n.category, n.m, n.dish, n.total - COALESCE(p.total, 0) AS diff
  FROM dish_month AS n
  LEFT JOIN dish_month AS p
    ON p.category = n.category AND p.dish = n.dish AND p.m = date(n.m, '-1 month')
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
