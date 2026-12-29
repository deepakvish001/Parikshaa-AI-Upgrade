You have a list of `n` codes. All have the same length `k` and use capital letters `A-Z` and digits `0-9`.

One code can turn into another by a **typing slip**, which is one of these two:

- change **exactly one** character into a different character, or
- swap **two neighbouring** characters that are different.

**Count the pairs of places `i < j` in the list whose codes are one slip apart.** The same code may appear many times; each place counts on its own. Two equal codes are not a slip apart.

Write the function `slipPairs(n, k, codes)` (in Python and C: `slip_pairs`) that returns the count.
