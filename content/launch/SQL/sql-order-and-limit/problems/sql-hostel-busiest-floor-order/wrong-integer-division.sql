SELECT block, floor_no, residents, washrooms
FROM floors
ORDER BY residents / washrooms DESC, block, floor_no;
