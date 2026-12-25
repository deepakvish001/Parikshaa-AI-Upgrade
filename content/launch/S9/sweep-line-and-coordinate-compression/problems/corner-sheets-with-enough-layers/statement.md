A godown floor gets damp near one corner. Take that corner as the point `(0, 0)`. Workers spread `n` rectangular plastic sheets. Every sheet has one of its own corners at `(0, 0)`: sheet `i` covers `x` from `0` to `x_i` and `y` from `0` to `y_i`, with its sides straight along the two axes.

Parcels may be kept only where the floor is protected by **at least `k` sheets**, one over another.

**Find the total area of the floor that lies under at least `k` sheets.**

Write the function `sheetArea(sheets, k)` (in Python and C: `sheet_area`) that returns this area.
