## Problem

**Count the blocks on which the first porter wins the carrying game.**

```text
Input     Output
4         3
1 2 3 1
```

For each of the 10 blocks add `a[i] · (r − i)`. The total is odd on 3 of them.

## Understand The Problem

- `a[i]` is the number of suitcases at post `i`.
- A jump is any odd length, and it stops at `r`.
- The game ends when every suitcase is at `r`.

> **Note:** A jump of one post is always possible for a suitcase that is not at `r`, so the game cannot stop early.

## Coming Up With The Solution

### Example 1: three posts

Take `1 1 0` and the whole block. The suitcases are 2 and 1 posts away, so the total is 3. Raju may jump by 1, the total becomes 2, and whatever follows, three moves or one move are played. Both numbers are odd.

**Why this example?** The players have real choices, yet the winner is fixed.

### Brute force

Add up the distances for every block. That is about n³ steps, and even a smarter n² is 20 billion at the limit.

### Optimal

Every move lowers the total distance by an odd number, so it flips its parity, and the final total is 0. Raju wins exactly when the start total is odd. Modulo 2 only posts at an odd distance from `r` with an odd count matter. They are the posts of the other class (odd or even number) than `r`. Keep a prefix parity for each class and count earlier values that differ.

## Writing The Solution

Read the input, call `countWins`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:porters-game-count-winning-blo-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: using a 32-bit counter. There can be about 20 billion blocks.

**If every move flips a parity and the end state is known, the game is already decided.**
