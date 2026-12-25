## Problem

**Find the largest weight two couriers carry when Bittu carries exactly `d` grams more than Aman.**

```text
Input       Output
4 3         17
10 4 3 30
```

With parcels 10, 4, 3 and 30 and a gap of 3, Bittu takes 10 and Aman takes 4 and 3, for a total of 17. The 30 stays.

## Understand The Problem

- A parcel may stay in the shop, so there are three choices per parcel.
- The gap is Bittu minus Aman, and its direction matters for who gets what.
- `-1` means no choice at all follows the rule.

> **Note:** The weights are huge, so there is no table indexed by the difference.

## Coming Up With The Solution

### Example 1: two parcels on each side

Take parcels 6, 2, 5, 1 and `d = 2`. The first half 6, 2 can make differences such as -8, -6, -4, -2, 0, 2, 4, 6 and 8. The second half 5, 1 can make -6, -5, -4, -1, 0, 1, 4, 5 and 6. A left difference 6 with a right difference -4 gives 2: Bittu has 6 and 1, Aman has 5, and the total is 12. A left difference -4 with a right difference 6 also gives 2: Bittu has 2, 5 and 1, Aman has 6, total 14. Everything is carried.

**Why this example?** It shows that one half may go far past `d`, and the other half brings it back.

### Brute force

Try all three choices for every parcel. With 24 parcels that is about 282 billion ways.

### Optimal

Split the parcels into two halves of 12. A half has 531441 ways. Only two numbers of a way matter: its difference and its total. For the same difference only the largest total can ever help. A left difference `x` must be joined with the right difference `d - x`, so look it up and add the two totals.

## Writing The Solution

Read the input, call `heaviestShare`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-couriers-fixed-weight-gap-run]]

The time complexity is O(3^(n/2) · log) and the extra space is O(3^(n/2)).

Common mistake: Keeping the first total for a difference, or cutting away half states whose difference is larger than `d`.

**Choose the key that the two halves must agree on, and keep only the best value for each key.**
