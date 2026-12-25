## Problem

**Cut the log into as many spells of energy at least K as possible and count the ways.**

```text
Input     Output
4 3       2 2
5 1 4 2
```

Cutting after 5, or after 5 1, gives two spells that are strong enough. No three spells work, so the answer is 2 2.

## Understand The Problem

- A spell's energy is the XOR of the numbers inside it.
- Every spell must reach K, also the last one.
- First maximise the number of spells, then count only those cuts.

> **Note:** The energy of turns j+1 to i is P[i] xor P[j], where P is the prefix XOR.

## Coming Up With The Solution

### Example 1: three equal turns

Take 6 6 6 with K = 6. Prefix values are 0, 6, 0, 6. Turn 1: cut from the start, 1 spell, 1 way. Turn 2: the energy of the first two turns is 0, but the second turn alone is 6, so 2 spells, 1 way. Turn 3: 3 spells, 1 way.

**Why this example?** It shows that the whole prefix can be weak while a cut of it is still fine.

### Brute force

Try all ways to place the cuts. There are 2 to the power n-1 of them.

### Optimal

Let count[i] and ways[i] describe prefix i. It takes the largest count[j] among all j with P[j] xor P[i] at least K, plus 1, and adds the ways of those j. Keep the earlier P[j] in a binary tree of 30 bits, each node holding the largest count below and its ways. Walking down with P[i] and K, a whole branch is good when K has a 0 bit and the XOR bit is 1.

## Writing The Solution

Read the input, call `bestSpells`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kho-kho-match-log-spells-run]]

The time complexity is O(30 · n) and the extra space is O(30 · n).

Common mistake: cutting as early as possible. An early cut can leave a weak tail, and it finds only one way.

**A trie node can hold any summary that can be combined, here a maximum with its count.**
