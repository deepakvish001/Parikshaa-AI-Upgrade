WITH seen AS (
  SELECT item_id, counted_on, closing_qty, report_date,
         SUM(closing_qty > 0) OVER (PARTITION BY item_id ORDER BY counted_on) AS restocks
  FROM stock_counts
  CROSS JOIN report
  WHERE closing_qty IS NOT NULL AND counted_on <= report_date
),
spells AS (
  SELECT item_id, restocks, MIN(counted_on) AS out_from, report_date
  FROM seen
  WHERE closing_qty <= 0
  GROUP BY item_id, restocks, report_date
),
ended AS (
  SELECT p.item_id, p.out_from, p.report_date,
         (SELECT MIN(s.counted_on) FROM seen s
          WHERE s.item_id = p.item_id AND s.closing_qty > 0 AND s.counted_on > p.out_from) AS restocked_on
  FROM spells p
)
SELECT e.item_id, i.name, e.out_from, e.restocked_on,
       CAST(julianday(COALESCE(e.restocked_on, date(e.report_date, '+1 day'))) - julianday(e.out_from) AS INTEGER) AS days_out
FROM ended e
JOIN items i ON i.item_id = e.item_id
ORDER BY e.item_id, e.out_from;
