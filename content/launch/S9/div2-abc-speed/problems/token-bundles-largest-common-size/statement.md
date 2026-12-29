You have exactly `S` tokens. Split **all** of them into exactly `k` bundles. Every bundle needs at least `1` token and can hold at most `M` tokens.

**Find the largest number `g` that can divide the size of every bundle, and show one way to split the tokens.** If no split into `k` bundles is possible at all, the answer is `-1`.

Write the function `splitTokens(S, k, M)` (in Python and C: `split_tokens`) that gives `g` and the `k` bundle sizes.
