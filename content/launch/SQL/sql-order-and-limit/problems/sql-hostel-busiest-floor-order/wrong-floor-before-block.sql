SELECT block, floor_no, residents, washrooms
FROM floors
ORDER BY residents * 1.0 / washrooms DESC, floor_no, block;
