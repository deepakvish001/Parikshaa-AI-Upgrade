A godown shelf has `n` slots in a row, shown as a string: `.` is a free slot and `#` is a blocked one. Two workers take turns. In one turn a worker places one crate that covers exactly `k` **neighbouring free slots**; those slots are then blocked. The worker who cannot place a crate loses. Both play as well as they can.

**Find the leftmost slot where the first worker can start their first crate and still surely win.** Slots are numbered from `1`, and the start of a crate is its leftmost slot. If the first worker cannot surely win, the answer is `-1`.

Write the function `firstCrate(shelf, k)` (in Python and C: `first_crate`).
