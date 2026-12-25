## Problem

**Count the first moves that win the game of sending parcels to the junction.**

```text
Input     Output
4         2
1 2 3
7 1 3 4
```

The odd depth stations 2 and 4 give XOR 5. Two moves bring it to 0: 3 parcels from station 4, or 3 parcels from station 3.

## Understand The Problem

- A move sends parcels one step towards station 1.
- Moves differ if the station or the number differs.
- Parcels at station 1 are out of the game.

> **Note:** The depth of a station is the number of steps to the junction. Every move changes the depth of some parcels by one.

## Coming Up With The Solution

### Example 1: a chain with three stations below the junction

Take counts 0, 2, 2, 0 on the chain 1, 2, 3, 4. Only station 2 has odd depth and parcels, so the XOR is 2. Sending both parcels of station 2 wins. Station 3 would have to add 0 − 2 to station 2, which is not possible. So there is 1 winning move.

**Why this example?** Moves from even depth add to an odd station, and they can only raise it.

### Brute force

Search every position of the game. The number of positions explodes with the number of parcels.

### Optimal

If the opponent sends parcels from even depth, send the same ones on: odd counts stay as they were. So only the odd depth counts matter, and the first clerk can win when their XOR `X` is not zero. A move from an odd station with `b` parcels wins if it leaves `b ^ X`. A move from an even station wins if its parent ends with `b ^ X`, where `b` is the parent's count. In both cases check that the number sent is between 1 and `a[v]`.

## Writing The Solution

Read the input, call `winningMoves`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:parcel-branch-line-winning-fir-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: forgetting moves from even depth. They can also be winning.

**Moves that can always be answered do not decide a game, but they still may be good first moves.**
