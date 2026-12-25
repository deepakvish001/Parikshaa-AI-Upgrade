## Problem

**Move all crates with the fewest carts of at most two crates, never two sealed ones together.**

```text
Input         Output
6 10          4
4 8 4 2 6 4
1 0 1 0 0 1
```

8 takes the normal 2. 6 takes a sealed 4. The other two sealed 4s cannot pair with each other, so 4 carts.

## Understand The Problem

- `w[i]` is the weight and `sealed[i]` marks chemicals.
- A cart has one or two crates.
- The answer is n minus the number of pairs.

> **Note:** Two sealed crates are never a pair, even if they are light.

## Coming Up With The Solution

### Example 1: the choice of partner

W = 10, crates 7 normal, 3 normal, 3 sealed, 6 normal. The 7 takes the sealed 3. The 6 takes the normal 3, so 2 carts. If the 7 took the normal 3, the 6 and the sealed 3 would pair too. But with a sealed 6 they could not.

**Why this example?** It shows that a sealed crate is harder to place, so use it first.

### Brute force

Try all ways to form pairs with a table over sets of crates. That works only for about 20 crates.

### Optimal

Sort the two kinds. Take the heaviest crate x left. A crate that fits beside x has weight at most W - x, so it also fits beside any other crate, since none is heavier than x. So all fitting partners are equal in weight terms, and only the kind matters. A sealed x can only take a normal one. A normal x should take a sealed one first, because sealed crates have fewer possible partners. Take the lightest of the chosen kind, which fits whenever any does. If none fits, x travels alone.

## Writing The Solution

Read the input, call `fewestCarts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-crates-a-cart-sealed-apart-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: using the usual two pointers on all weights and ignoring the seal.

**When all partners fit equally well, spend the fussiest one first.**
