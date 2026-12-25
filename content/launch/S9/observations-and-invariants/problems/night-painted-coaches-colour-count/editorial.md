## Problem

**Count the coaches of one colour between positions L and R of a train that triples every night.**

```text
Input   Output
2       2
1 8 G   3
3 7 B
```

The train starts R G B G B R B R G. In 1..8 the green coaches are 2 and 4. In 3..7 the blue coaches are 3, 5 and 7.

## Understand The Problem

- The front of the train never changes, so a position has one colour for ever.
- R and L can be 10^18, so the train cannot be built.
- The colour R stands for red, not for the right end.

> **Note:** Number the coaches from 0. In base 3, the last digit says which of the three copies the coach is in on the first night.

## Coming Up With The Solution

### Example 1: counting up to coach 7

Take green coaches among the first 7. Coaches 1-3 and 4-6 give one green each, so 2. Coach 7 is position 6, written 20 in base 3. Its digit sum is 2, so it is blue. The count stays 2.

**Why this example?** It uses both parts: the full groups and the left-over coach.

### Brute force

Build the train and count. A train of 10^18 coaches does not fit in any memory.

### Optimal

With positions from 0, the colour is the sum of the base-3 digits modulo 3, because each night adds a leading digit 0, 1 or 2 and shifts the colour by it. The positions `3m, 3m+1, 3m+2` then differ by 0, 1, 2, so each aligned group has all colours. The count in the first `m` coaches is `m // 3` plus a check of the at most two left over. Answer with the count up to R minus the count up to L−1.

## Writing The Solution

Read the input, call `coachCount`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:night-painted-coaches-colour-c-run]]

The time complexity is O(log R) per query and the extra space is O(1).

Common mistake: assuming any three neighbours have three colours. Coaches 2, 3, 4 are green, blue, green.

**Small cases show the block structure; after that only the edges need work.**
