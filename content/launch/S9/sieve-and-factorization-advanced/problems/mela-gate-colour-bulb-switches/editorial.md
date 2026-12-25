## Problem

**Find the fewest total presses that turn every bulb white.**

```text
Input     Output
4 3       7
1 0 2 1
```

Button 1 is pressed 2 times to fix bulb 1. The other counts follow one by one, and their sum is the answer.

## Understand The Problem

- `colour[i]` is what bulb `i` shows now.
- Pressing button `k` adds 1, taken modulo `c`, to bulbs `k`, `2k`, `3k` and so on.
- If all bulbs are white, the answer is 0.

> **Note:** The order of presses does not matter, only how many times each button is pressed. A button pressed `c` times does nothing, so each count lies between 0 and `c-1`.

## Coming Up With The Solution

### Example 1: four bulbs and two colours

Take 4 bulbs, 2 colours, showing 0 1 0 0. Button 1 needs nothing. Button 2 needs one press, which also flips bulb 4 to 1. Button 3 needs nothing. Button 4 needs one press. The total is 2.

**Why this example?** It shows that a button which fixes one bulb can spoil a later one, and the later button repairs it.

### Brute force

Try every press count from 0 to `c-1` for every button. That is `c` to the power `n` ways, hopeless beyond a few bulbs.

### Optimal

Button `k` touches bulb `i` only if `k` divides `i`, so `k` is at most `i`. Bulb 1 depends only on button 1. After buttons `1` to `i-1` are decided, only button `i` can still change bulb `i` among those left. So its count is forced: `(c - current) % c`. Add it to every multiple of `i`. The multiple loops take about `n ln n` steps in all. Since every count is forced, the answer is also the only choice and therefore the smallest.

## Writing The Solution

Read the input, call `minPresses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-gate-colour-bulb-switches-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: storing the sums in 32-bit numbers. With `c` near `10^9` both the total and the amount added to a bulb overflow.

**When a choice touches only itself and larger numbers, decide from small to large.**
