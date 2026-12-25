## Problem

**Find the shortest run of deliveries that brings every urgent medicine at least twice.**

```text
Input         Output
6 3           4 2
1 2 0 3 3 1
```

Deliveries 4 and 5 both bring medicines 0 and 1. No single delivery can count twice, so length 2 is the best.

## Understand The Problem

- Each delivery is a set of medicines written as bits.
- Medicines outside `need` can be ignored.
- The answer is a start and a length, and `-1 -1` when nothing works.

> **Note:** One delivery adds at most 1 to the count of a medicine, so the answer is never shorter than 2.

## Coming Up With The Solution

### Example 1: one medicine that is urgent

Let only medicine 0 be urgent and the log be 1, 0, 1, 1. The right end reaches delivery 3 and the count becomes 2, so the run 1 to 3 has length 3. Dropping delivery 1 leaves one arrival. Then delivery 4 makes the count 2 again, so the left end moves to delivery 3, and the run 3 to 4 has length 2.

**Why this example?** It shows the run shrinking from the left after it starts to work.

### Brute force

Start at every delivery and read forward until the counts are all 2. When the good runs are long this is about 5 billion steps.

### Optimal

A run that works stays working when it grows. So when the right end moves forward, the best left end never moves back. Keep, for each of the 20 medicines, the number of deliveries in the run that hold it. Add the new delivery on the right. While every urgent medicine has a count of 2 or more, record the run if it is strictly shorter, then remove the left delivery. Both ends move at most n times, and each move touches 20 counts.

## Writing The Solution

Read the input, call `shortestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shortest-restock-run-two-each-run]]

The time complexity is O(20 · n) and the extra space is O(20).

Common mistake: keeping only the OR of the run. It cannot say whether a medicine arrived twice, and it cannot forget a delivery.

**When you must remove things from a set of bits, keep a count for every bit.**
