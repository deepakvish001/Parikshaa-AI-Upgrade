## Problem

**Find the coach nearest to Meena and how far it is.**

```text
Input          Output
5 20 4 10 55   2 1
```

A block is 24 long. Coach 2 covers 34 to 54, and Meena at 55 is in the gap after it. Coach 2 is 1 away and coach 3 is 3 away.

## Understand The Problem

- Positions are on one line, and each coach is a closed stretch of it.
- The distance is `0` when `x` lies on a coach.
- On a tie the smaller coach number wins.

> **Note:** There can be a billion coaches, so looking at them one by one is not possible.

## Coming Up With The Solution

### Example 1: a tie in the middle of a gap

Take coaches of length 10 with gap 4, starting at 0. Coach 1 ends at 10 and coach 2 starts at 14. At position 12 both are 2 away, so coach 1 is the answer.

**Why this example?** It is the only kind of position where two coaches tie, so the tie rule matters exactly here.

### Brute force

Try every coach and keep the nearest. That is up to a billion steps.

### Optimal

If `x <= s`, the answer is coach 1. Otherwise let `block = L + g`. The quotient `(x - s) // block` counts the whole blocks before her. If it is at least `n - 1`, only the last coach matters. Otherwise the remainder tells the place inside the block: up to `L` she is on a coach. Past `L` she is in the gap, so compare `offset - L` with `block - offset`, and keep the coach behind on a tie.

## Writing The Solution

Read the input, call `nearestCoach`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:nearest-coach-from-platform-sp-run]]

The time complexity is O(1) and the extra space is O(1).

Common mistake: forgetting that the train has an end, and naming coach `n + 1`.

**For repeating pieces, divide to find the piece and use the remainder to find the place inside it.**
