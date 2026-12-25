A dispatch counter in Surat has a pile of parcels. Couriers Asha and Bala take turns to carry away one batch. The allowed batch sizes are the `m` different numbers in `sizes`. There is one extra rule: **a courier may not take the same size that the other courier took just before.** The courier who has no allowed batch on their turn loses. Both play as well as they can.

You get `q` situations. Each has `n`, the parcels left, and `last`, the size taken just before (`0` if nothing was taken yet). **For each situation, find the smallest batch size the courier to move can take and still surely win.** If no batch does that, the answer is `-1`.

Write the function `bestBatch(sizes, queries)` (in Python and C: `best_batch`).
