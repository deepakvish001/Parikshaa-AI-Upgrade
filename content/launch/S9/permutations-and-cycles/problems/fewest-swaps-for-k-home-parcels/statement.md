There are `n` shelves and `n` parcels in a courier godown, one parcel on each shelf. The parcel on shelf `i` belongs on shelf `p[i]`, and the numbers `p[1..n]` are all different. A parcel is **home** when it is on the shelf it belongs on.

In one swap a worker exchanges the parcels of any two shelves. The truck leaves as soon as at least `k` parcels are home.

**Find the smallest number of swaps after which at least `k` parcels are home.**

Write the function `minSwaps(n, k, p)` (in Python and C: `min_swaps`) that returns this number.
