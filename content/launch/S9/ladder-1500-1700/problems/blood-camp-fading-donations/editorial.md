## Problem

**Pick `k` volunteers and order them to get the largest total.**

```text
Input    Output
4 2      220
100 0
90 5
80 40
120 70
```

Volunteer 4 goes first and gives 120. Volunteer 1 goes second and gives 100, as b = 0. The total is 220.

## Understand The Problem

- `t` counts the chosen donors before this one.
- Exactly `k` must donate.
- A negative value is counted as it is.

> **Note:** The order and the choice are two different questions. Solve the order first.

## Coming Up With The Solution

### Example 1: the large values are a trap

Take k = 2 and (50, 0), (60, 40), (61, 45). Taking 61 first and 60 second gives 61 + 20 = 81. Taking 61 first and 50 second gives 111.

**Why this example?** A volunteer with a smaller a but no loss is worth more in a late place.

### Brute force

Try all choices and orders. That is n!/(n-k)! orders, far too many.

### Optimal

For two neighbours x then y, swapping them changes the total by b of x minus b of y. So larger b must come first. Sort by b, large first. Then every chosen set keeps this order, and a person taken when t are already taken gives a - b times t. A table best[t] over the sorted list solves it in n times k steps.

## Writing The Solution

Read the input, call `mostBlood`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:blood-camp-fading-donations-run]]

The time complexity is O(n · k) and the extra space is O(k).

Common mistake: choosing by a first, or picking greedily turn by turn.

**Exchange argument fixes the order, dynamic programming makes the choice.**
