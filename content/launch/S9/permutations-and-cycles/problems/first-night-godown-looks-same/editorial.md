## Problem

**Find the first night on which every shelf again shows its first colour, modulo `1000000007`.**

```text
Input       Output
5           6
2 3 1 5 4
1 2 3 4 5
```

The rounds have 3 and 2 shelves and no colour repeats, so each round needs its full length. The lcm of 3 and 2 is 6.

## Understand The Problem

- `p[i]` tells where the parcel of shelf `i` goes each night.
- Only colours matter, so a round may look right long before its parcels are back.
- The answer is at least 1.

> **Note:** A round of length `len` always has a period that divides `len`.

## Coming Up With The Solution

### Example 1: a round of six with a repeating word

A round of 6 shelves carries colours 1, 2, 1, 2, 1, 2. Turning by 2 places changes nothing, so its period is 2. Another round of 3 shelves carries 5, 5, 6 and has period 3. The godown looks the same first after lcm(2, 3) = 6 nights.

**Why this example?** The first round has 6 shelves, but its colours repeat much sooner, so lengths alone would be wrong.

### Brute force

Move all colours night by night until they match the first evening. The answer can be the lcm of many different primes, a number with dozens of digits, so this never ends.

### Optimal

Shelves split into rounds that never mix. Read one round as a circular word. After `t` nights the round looks right exactly when turning the word by `t` keeps it. The smallest such `t` is found with the prefix function: take `len - fail[len-1]`, and use it only if it divides `len`, else the period is `len`. The godown needs all rounds at once, so take the lcm of the periods. Do not build the lcm and divide: split every period into primes, keep the highest power of each prime, and multiply those modulo the given number.

## Writing The Solution

Read the input, call `sameLook`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-night-godown-looks-same-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: computing `gcd` with an answer that is already reduced by the modulus. The gcd is then meaningless.

**One cycle, one circular word; many cycles, one lcm of prime powers.**
