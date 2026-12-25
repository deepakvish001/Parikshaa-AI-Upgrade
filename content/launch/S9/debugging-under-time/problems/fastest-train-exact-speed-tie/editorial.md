## Problem

**Find the fastest run, comparing speeds exactly, and count the runs with that speed.**

```text
Input   Output
4       1 2
120 2
150 3
180 3
200 4
```

The runs do 60, 50, 60 and 50 metres a second. The top speed is 60, held by runs 1 and 3, so the answer is run 1 and a count of 2.

## Understand The Problem

- A speed is a fraction, not a rounded number.
- Equal speeds can be written with very different numbers, such as `2 4` and `500 1000`.
- The answer is the first run at the top speed, plus how many runs reach it.

> **Note:** With numbers up to 10^9, two speeds can differ only after 17 decimal places.

## Coming Up With The Solution

### Example 1: a tie in disguise

Take runs 8 metres in 3 seconds, 13 in 5 and 16 in 6. Compare run 2 with run 1: 13·3 = 39 and 8·5 = 40, so run 2 is slower. Compare run 3 with run 1: 16·3 = 48 and 8·6 = 48, so they tie. The answer is run 1 with count 2.

**Why this example?** Integer division would call all three runs equal, and it shows why cross multiplication does not.

### Brute force

Compare every run with every other run using exact fractions. With 40000 runs that mostly tie this is around a billion comparisons.

### Optimal

Keep the best run so far and a count. For run `i`, compare `dist[i] · secs[best]` with `dist[best] · secs[i]`. A larger left side means a new best with count 1, and equality adds 1 to the count. Both products reach 10^18, which fits in 64 bits but not in 32.

## Writing The Solution

Read the input, call `fastestTrain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fastest-train-exact-speed-tie-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: dividing into a `double` and testing `==`, or multiplying two `int` values before storing them in a wider type.

**Compare fractions by multiplying across, in a type wide enough for the product.**
