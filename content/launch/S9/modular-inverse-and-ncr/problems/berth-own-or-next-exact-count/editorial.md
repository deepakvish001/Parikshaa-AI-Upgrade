## Problem

**Count the seatings where exactly `k` passengers sit on their own berth or the next one.**

```text
Input   Output
4 0     3
```

With `n = 4` and `k = 0`, the sum over `j` is 24 - 42 + 30 - 10 + 1 = 3.

## Understand The Problem

- Passenger `i` is close on berth `i` or `i + 1`.
- Passenger `n` is close only on berth `n`.
- `k` is exact, so seatings with more close people do not count.

> **Note:** The good cells are not independent: two cells may share a passenger or a berth.

## Coming Up With The Solution

### Example 1: two berths

Take `n = 2`. The two seatings are (1,2), where both are close, and (2,1), where only passenger 1 is close, on berth 2. So `k = 1` gives 1, `k = 2` gives 1 and `k = 0` gives 0.

**Why this example?** With two berths there are three good cells, and the chain is already visible.

### Brute force

Try all `n!` seatings. It stops being possible near 12 berths.

### Optimal

List the good cells as `(1,1), (1,2), (2,2), (2,3), ..., (n,n)`. Two cells clash only if they are neighbours in this list. So fixing `j` cells means picking `j` non-neighbouring items out of `2n - 1`, which gives `C(2n - j, j)` ways. The other `n - j` people take the free berths in `(n - j)!` ways. That counts each seating with `t` close people `C(t, j)` times. So the answer for exactly `k` is the sum over `j ≥ k` of `(-1)^(j-k) C(j,k) C(2n-j, j) (n-j)!`.

## Writing The Solution

Read the input, call `countClose`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:berth-own-or-next-exact-count-run]]

The time complexity is O(n + log MOD) and the extra space is O(n).

Common mistake: choosing `j` cells out of `2n - 1` freely, which allows one passenger on two berths.

**Forbidden cells in one chain give one binomial, and signs turn "at least" into "exactly".**
