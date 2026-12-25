## Problem

**Call as few nurses as possible so that hour `h` has at least `need[h]` of them.**

```text
Input       Output
5 5         4
1 2 1 3 1
1 2
1 4
2 3
4 5
3 5
```

Hour 1 takes the nurse who stays till 4. Hour 2 takes the one who stays till 3. Hour 4 needs 3 and takes the two who stay till 5, so 4 nurses are called.

## Understand The Problem

- A called nurse stays for her whole block.
- More nurses than needed in an hour is fine.
- `-1` means even all nurses are not enough.

> **Note:** Hours on the left are already covered, so only the hours to the right can still profit from a new nurse.

## Coming Up With The Solution

### Example 1: two blocks that start together

Take need 1, 1, 1 and blocks 1-1, 1-3 and 2-3. In hour 1 choose 1-3, not 1-1. It covers all three hours, so the answer is 1.

**Why this example?** The block that ends first looks tidy but leaves later hours short.

### Brute force

Try all sets of nurses. With 40000 nurses there are 2 to the power 40000 sets.

### Optimal

Go hour by hour. Put the blocks that start now into a max-heap keyed by their last hour. While the hour is short, take the top one, count it, and note that it leaves after its last hour. If the heap is empty or its top block has already ended, print -1. Choosing the farthest end is safe: swapping any other choice for it never loses a later hour.

## Writing The Solution

Read the input, call `fewestNurses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ward-nurses-for-every-hour-run]]

The time complexity is O((n + m) log n) and the extra space is O(n + m).

Common mistake: choosing the block that ends soonest, or using a block that is already over.

**When you must pick someone now, pick the one who is useful longest.**
