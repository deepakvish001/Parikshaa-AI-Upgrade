## Problem

**After each switch press, print the number of lit patches.**

```text
Input       Output
1           1 2 1 2 2
6 5
2 4 3 3 1
```

Lamps 2 and 4 give 1 and then 2 patches. Lamp 3 joins them, its second press splits them, and lamp 1 only lengthens a patch.

## Understand The Problem

- A press flips exactly one lamp.
- `n` can be a billion, so only the pressed lamps can be stored.
- Each night starts dark.

> **Note:** The answer depends only on the lit lamps, and one press changes it by at most one.

## Coming Up With The Solution

### Example 1: two patches meeting

Press 7, then 9, then 8. The counts are 1 and 2. Lamp 8 has both neighbours on, so the change is 1 - 2 = -1 and the count is 1. Press 8 again: the change is 2 - 1 = +1, giving 2.

**Why this example?** It shows both directions of the only case where two patches are involved at once.

### Brute force

After every press, sort the lit lamps and count the breaks. With 100000 presses this is billions of steps, but it is a simple partner for a stress test.

### Optimal

Keep the lit lamps in a set. For lamp x count how many of x-1 and x+1 are in it. When x turns on, add 1 minus that number. When it turns off, add that number minus 1.

## Writing The Solution

Read the input, call `litBlocks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:platform-lamp-lit-blocks-run]]

The time complexity is O(q) expected per night and the extra space is O(q).

Common mistake: keeping the set from the previous night, or forgetting that both neighbours can be lit.

**Update an answer from what one change can touch, instead of counting it again.**
