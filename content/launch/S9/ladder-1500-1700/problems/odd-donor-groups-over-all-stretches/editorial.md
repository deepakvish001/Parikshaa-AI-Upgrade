## Problem

**Add, over all stretches, the number of codes that appear an odd number of times.**

```text
Input       Output
5           25
1 2 1 3 2
```

For `1 2 1 3 2`, code 1 is odd in 8 stretches, code 2 in 9 and code 3 in 8. The sum is 25.

## Understand The Problem

- Throwing away pairs leaves exactly the codes with an odd count.
- A stretch is fixed by its start and end.
- Stretches at different places count separately.

> **Note:** There are n + 1 cut points: before the first donor, between donors, and after the last.

## Coming Up With The Solution

### Example 1: two equal cards around another

Take 5, 7, 5. For code 5 the cuts have counts 0, 1, 1, 2, so two cuts are odd and two are even: 4 stretches. For code 7 the counts are 0, 0, 1, 1: again 4. The sum is 8.

**Why this example?** The stretch with both 5s shows that a code can be present and still add nothing.

### Brute force

Take every start, extend the stretch and keep the set of odd codes. That is about 5 billion steps.

### Optimal

Swap the two sums: for each code, count the stretches where it is odd. The count inside a stretch is the count up to its end minus the count before its start. It is odd when these two differ in parity. So if `odd` of the n + 1 cut points have an odd count so far, the code adds `odd * (n + 1 - odd)`. The parity only changes at the cards of this code, so add the length of each odd block between them.

## Writing The Solution

Read the input, call `totalOdd`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:odd-donor-groups-over-all-stre-run]]

The time complexity is O(n + G), G is the largest code and the extra space is O(n + G).

Common mistake: forgetting the block after the last card when the code appears an odd number of times.

**Count per value, and turn "odd inside" into "two different parities at the ends".**
