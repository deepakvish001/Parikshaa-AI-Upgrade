Fill the missing entries of a stock register so that the sum of all entries is as large as possible, and find that sum.

- A godown starts empty. Then `n` scans happen. At each scan exactly one parcel comes in or exactly one goes out. The count can never be below 0.
- After every scan the clerk wrote the count. A smudged (unreadable) entry is `-1`.

**Fill every `-1` so the register is possible and the sum of all `n` entries is as large as possible. Find that sum.** If no filling makes it possible, the answer is `-1`.

Write the function `totalStock(n, seen)` (in Python and C: `total_stock`).
