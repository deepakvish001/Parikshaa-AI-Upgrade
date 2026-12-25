A blood camp has `n` sample tubes in a line. Tube `i` has a code `a[i]`. The tubes go to the lab in **exactly `k` courier batches**. Every batch is a run of tubes next to each other, no batch is empty, the batches keep the line order, and every tube is in one batch.

The **check code** of a batch is the XOR of the codes of its tubes. The **seal** of the whole dispatch is the bitwise AND of the `k` check codes.

**Cut the line so that the seal is as large as possible, and return that largest seal.**

Write the function `bestSeal(n, k, a)` (in Python and C: `best_seal`).
