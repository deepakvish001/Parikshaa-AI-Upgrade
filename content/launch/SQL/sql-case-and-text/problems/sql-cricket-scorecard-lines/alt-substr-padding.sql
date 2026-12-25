SELECT batter_id,
       '#' || substr('00' || shirt_no, -3) || ' ' || initials || ' ' || last_name || ' ' || score AS card_line
FROM (
  SELECT batter_id, shirt_no, last_name,
         rtrim(substr(first_name, 1, 1) || '.' || substr(COALESCE(middle_name, ''), 1, 1) || '.', '.') || '.' AS initials,
         COALESCE(runs || substr('*', 1, 1 - is_out) || ' (' || balls || ')', 'DNB') AS score
  FROM batters
)
ORDER BY shirt_no;
