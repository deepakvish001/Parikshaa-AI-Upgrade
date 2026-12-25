## Problem

**Find the badge with the k-th smallest badge XOR y, using at most 30 range counts.**

```text
Input     Output
4 125 2   7
1 4 7 6
```

With key 125 the four priorities are 124, 121, 122 and 123. The second smallest is 122, which belongs to badge 7.

## Understand The Problem

- You see `n`, `y` and `k`, not the badges.
- `ask(lo, hi)` counts badges in a range, including both ends.
- 30 is exactly the number of bits in a badge.

> **Note:** One question per bit means no question can be wasted, so never ask about both halves.

## Coming Up With The Solution

### Example 1: a walk on three bits

Say badges have 3 bits, they are 0, 3, 5 and 6, the key is 2 and k is 3. Priorities are 2, 1, 7 and 4. At the top bit, the key has 0, so count 0 to 3: there are 2. We need the third, so k becomes 1 and we go to 4 to 7. Next bit of the key is 1, so count 6 to 7: there is 1, enough. Last bit of the key is 0, so count 6 to 6: there is 1. The badge is 6, with priority 4.

**Why this example?** It has one skip and two stays, and the key changes which half is first.

### Brute force

With all badges visible you could sort them by priority. Here they are hidden, and asking about each number needs up to 2^30 questions.

### Optimal

Priorities are compared from the highest bit. All ambulances whose priority has 0 at that bit are called before the others. They are the badges whose bit equals the bit of y. Because the top bits are already fixed, those badges form one range of numbers. Ask how many are there. If it is at least k, the answer is inside. If not, subtract that count from k and go to the other half. Repeat for the next bit. After 30 bits one badge remains.

## Writing The Solution

Read the input, call `findBadge`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-ambulance-call-thirty-ques-run]]

The time complexity is O(30) questions and the extra space is O(1).

Common mistake: forgetting to subtract the skipped count from k.

**A k-th element can be found bit by bit when you can count each half.**
