After a fire drill, the `n` patients of a ward lie in the wrong beds. There are `n` beds and one patient in each. The patient now in bed `i` belongs to bed `to[i]`, and no two patients belong to the same bed.

Only `k` patients are **urgent**: their medicine charts are fixed to their own beds. You are given the beds where they lie **now**.

In one **swap**, the staff exchange the patients of any two beds. **Find the smallest number of swaps after which every urgent patient lies in their own bed.** The other patients may end up anywhere.

Write the function `minSwaps(n, to, urgent)` (in Python and C: `min_swaps`) that returns this number.
