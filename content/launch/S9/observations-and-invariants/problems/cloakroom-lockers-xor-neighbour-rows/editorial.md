## Problem

**Count the rows of codes that pressing the buttons can produce.**

```text
Input        Output
5            24
1 2 4 8 16
```

The XOR of the first 1, 2, 3 and 4 lockers is 1, 3, 7 and 15. A press swaps two neighbours in this list, so all 24 orders appear. The XOR of all five lockers never changes. So there are 24 rows.

## Understand The Problem

- A press changes only the neighbours of the chosen locker.
- The first and last lockers have no button.
- The count is huge, so it is taken modulo 1000000007.

> **Note:** A row and its list of running XORs carry the same information, so counting one counts the other.

## Coming Up With The Solution

### Example 1: five lockers with a repeat

Take 2 0 1 3 6. The running XORs are 2, 2, 3, 0, 6. The last one, 6, stays. The list 2, 2, 3, 0 has 4! / 2! = 12 orders, so 12 rows are reachable.

**Why this example?** It has a repeated running XOR and a zero, the two places where counting goes wrong.

### Brute force

Press every button from every row found so far. The number of rows grows like a factorial.

### Optimal

Let p[i] be the XOR of the first i lockers. Pressing under locker i adds a[i] to a[i-1] and a[i+1]. Then p[i-1] becomes p[i], p[i] becomes the old p[i-1], and p[i+1] does not change. So a press is exactly a swap of the neighbours p[i-1] and p[i]. Adjacent swaps make every order of p[1..n-1], and p[n] stays. Count the orders: (n-1)! divided by k! for each value that appears k times.

## Writing The Solution

Read the input, call `countRows`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cloakroom-lockers-xor-neighbou-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: including p[n] in the list, or forgetting repeated values.

**When a move looks messy, find the numbers on which it is only a swap.**
