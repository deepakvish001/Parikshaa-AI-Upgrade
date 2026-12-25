SELECT block, floor_no, residents, washrooms
FROM floors
ORDER BY CAST(residents AS REAL) / washrooms DESC, block ASC, floor_no ASC;
