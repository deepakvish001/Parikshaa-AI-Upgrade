## Problem

**Count the seconds of a range during which one message of a repeating loop is playing.**

```text
Input    Output
3 3      4
3 2 4    4
2 12 3   12
3 14 2
5 30 3
```

A round is 9 seconds. Message 3 starts after 5 seconds of a round, so it plays in seconds 6 to 9. In the range 2 to 12 only that first play counts, which gives 4.

## Understand The Problem

- `l` and `r` are second numbers, both included.
- Times go up to 10^18, so use 64-bit integers.
- The order of messages never changes.

> **Note:** Count from second 1 and subtract, so you only ever handle ranges that start at the beginning.

## Coming Up With The Solution

### Example 1: a range that starts inside a message

Take messages of 2, 5 and 1 seconds and ask for seconds 4 to 19 of message 2. A round is 8. In the first 19 seconds there are 2 full rounds (10 seconds) and 3 more seconds, of which 1 belongs to message 2: 11. In the first 3 seconds message 2 has 1. The answer is 11 - 1 = 10.

**Why this example?** The range starts after the message has begun, so an error of one second changes the result.

### Brute force

Play the messages one after another until second r. With r near 10^18 it never ends.

### Optimal

Let `before[j]` be the seconds used in a round before message `j`, and `P` the round length. In the first `x` seconds there are `x // P` full rounds, each giving `len[j]`. The last `x % P` seconds give `x % P - before[j]`, limited to the range from 0 to `len[j]`. The answer is the count at `r` minus the count at `l - 1`.

## Writing The Solution

Read the input, call `loopSeconds`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:station-jingle-loop-seconds-he-run]]

The time complexity is O(n + q) and the extra space is O(n).

Common mistake: subtracting the count at `l`, or forgetting one of the two limits on the unfinished round.

**Turn a range question into two prefix questions, and take the left one at l - 1.**
