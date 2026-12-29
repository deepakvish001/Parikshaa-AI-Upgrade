Count the different rows of weights you can get by sorting at most one block.

- There are `n` parcels in a row. Parcel `i` has weight `a[i]`.
- **At most once**, you may pick a block of neighbouring places and sort the parcels in it by weight, lightest on the left. Other parcels stay.

The row is read as its list of weights, so parcels of equal weight cannot be told apart.

**How many different rows are possible?** The unchanged row counts too.

Write the function `countRows(n, a)` (in Python and C: `count_rows`) that returns this number.
