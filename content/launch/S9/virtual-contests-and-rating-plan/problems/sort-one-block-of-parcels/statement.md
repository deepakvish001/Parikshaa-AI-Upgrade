A godown shelf holds `n` parcels in a row. Parcel `i` has weight `a[i]`. A helper may tidy the shelf **at most once**: he picks one block of neighbouring places and puts the parcels of that block in order of weight, lightest on the left. The other parcels stay where they are.

The row is read as its list of weights, so parcels of equal weight cannot be told apart. **How many different rows can the shelf hold after the helper has finished?** The row in which nothing changed counts too.

Write the function `countRows(n, a)` (in Python and C: `count_rows`) that returns this number.
