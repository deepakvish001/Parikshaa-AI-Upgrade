## Problem

**List accounts whose balance is above the median balance of their own branch.**

## Understand The Problem

Two levels meet here: one median per branch, and one test per account. The median is computed from all visible balances, then compared with each of them.

> **Note:** An average is pulled by one very rich account; a median is not. They agree only on balanced data.

## Coming Up With The Solution

**Why this example?** Adyar holds 100, 200, 400, 500. The median 300 is nobody's balance, so it shows that the median can fall between two accounts.

Build it in two steps. A first step numbers each branch's balances with `ROW_NUMBER()` and counts them with `COUNT(*) OVER`. Keeping positions `(n + 1) / 2` and `(n + 2) / 2` and averaging them gives one median per branch. A second step joins that small table back to `accounts`.

## Writing The Solution

Partition by `branch`, or you get one bank-wide median. Compare with `>`, since a balance equal to the median is not above it. Compare against the unrounded median and round only for display. The second tab finds the middle values from running counts.

[[code-tabs]]

## Testing / Reflection

Try a branch with one account (nothing is listed), many balances equal to the median, negative balances and frozen accounts.

**Time complexity:** a sort by branch and balance, then a join: `O(N log N)`.

**Common mistakes:** using `AVG` over the whole branch, `>=`, and letting NULL balances take positions.
