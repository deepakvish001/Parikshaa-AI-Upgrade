SELECT batter_id,
       printf('#%03d ', shirt_no)
       || substr(first_name, 1, 1) || '.'
       || COALESCE(substr(middle_name, 1, 1) || '.', '')
       || ' ' || last_name || ' '
       || CASE
            WHEN COALESCE(runs, 0) = 0 THEN 'DNB'
            ELSE runs || CASE WHEN is_out = 0 THEN '*' ELSE '' END || ' (' || balls || ')'
          END AS card_line
FROM batters
ORDER BY shirt_no;
