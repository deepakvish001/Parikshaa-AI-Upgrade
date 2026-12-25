SELECT printf('%d x %s = Rs %d', qty, item, qty * unit_price) AS bill_line
FROM bill_lines;
