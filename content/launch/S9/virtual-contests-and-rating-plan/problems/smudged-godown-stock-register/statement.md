A godown starts the day empty. Then `n` scans happen one by one. At each scan exactly one parcel comes in or exactly one parcel goes out, and the godown can never hold fewer than 0 parcels.

After every scan the clerk wrote the number of parcels inside. Rain has smudged some entries. A smudged entry is `-1`.

**Fill every smudged entry so that the register is possible and the sum of all `n` entries is as large as possible. Find that sum.** If no filling makes the register possible, the answer is `-1`.

Write the function `totalStock(n, seen)` (in Python and C: `total_stock`).
