## Problem

**Find the smallest order that rotations of three neighbouring coaches can make.**

```text
Input         Output
4             10 20 30 40
30 10 20 40
```

Rotating the first three coaches turns 30 10 20 40 into 10 20 30 40, which is already sorted, so nothing smaller exists.

## Understand The Problem

- One move is `x y z` to `y z x`; doing it twice gives `z x y`.
- Numbers may repeat.
- With fewer than 3 coaches nothing moves.

> **Note:** The answer is always the sorted train or the sorted train with its last two numbers swapped.

## Coming Up With The Solution

### Example 1: two trains of six coaches

Take the train 2 1 3 5 4 9. It needs two swaps from sorted, so it is even and 1 2 3 4 5 9 is reachable. Now take 2 1 3 4 5 9. It is one swap from sorted, so it is odd, and the best is 1 2 3 4 9 5.

**Why this example?** The two trains look alike, but one can be sorted and the other cannot.

### Brute force

Search every order that the moves produce. A train of 10 coaches already has millions of orders.

### Optimal

A rotation equals two swaps of neighbours, so it never changes whether the number of swaps from sorted is even or odd. With rotations you can bring the smallest number to the front, then the next, and so on until two coaches are left. So exactly the orders of the same parity can be reached. If some number repeats, swapping the two equal coaches changes nothing you can see, so the parity does not bind you. Count parity as `n` minus the number of cycles.

## Writing The Solution

Read the input, call `smallestOrder`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shunting-three-coach-rotation-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: forgetting the repeated numbers and printing the swapped order for them.

**A move that is always even splits all orders into two halves, unless equal items join them.**
