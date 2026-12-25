The mess manager typed a tiffin sheet as comma separated lines. He wants rows to become columns. The sheet is untidy: some rows have fewer cells than others, and some cells are empty.

**Write the function `turn`.** It gets one file name, `$1`. Let `W` be the largest number of cells in any row. Print `W` lines: line `j` holds cell `j` of every row, from the first row to the last, joined with commas.

A cell that is empty, or that a short row does not have, is printed as `-`. Every other cell is printed exactly as it is. A cell `0` is a real value.
