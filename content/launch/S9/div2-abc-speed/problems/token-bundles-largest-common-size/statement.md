A clerk has exactly `S` platform tokens. He must split **all** of them into exactly `k` bundles, one for each counter. Every bundle needs at least `1` token and can hold at most `M` tokens.

Counting is quick only when there is a large number `g` that divides the size of every bundle. **Make `g` as large as possible, and show one way to split the tokens.** If no split into `k` bundles is possible at all, the answer is `-1`.

Write the function `splitTokens(S, k, M)` (in Python and C: `split_tokens`) that gives `g` and the `k` bundle sizes.
