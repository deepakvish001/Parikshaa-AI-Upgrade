## Problem

**Run the yard commands and report which wagon leaves at each send-off.**

```text
Input     Output
4 3 5     3
1 2 1 2   1
1 1 2     0
2 2
3 2
3 2
3 1
```

Track 1 holds wagons 1 and 3 and track 2 holds 2 and 4. After coupling, track 2 is 2, 4, 1, 3. Turning gives 3, 1, 4, 2, so wagons 3 and 1 leave. Track 1 is empty and gives 0.

## Understand The Problem

- Coupling puts track `a` at the back of track `b`, not the front.
- A turn affects the whole line, including wagons coupled earlier.
- Any track may be empty.

> **Note:** A turn flag per track is not enough: after coupling, different parts of a line were turned differently.

## Coming Up With The Solution

### Example 1: turn, then couple

Track 1 has 1, 2 and track 2 has 3. Turn track 1: it reads 2, 1. Couple track 1 behind track 2: the line is 3, 2, 1. Turn track 2: 1, 2, 3. A send-off gives 1.

**Why this example?** The line now contains a part that was turned before joining and a part that was not.

### Brute force

Keep a list per track and copy it on every command. With 10^5 wagons on one track, 5·10^4 turns mean billions of steps.

### Optimal

Give each wagon two neighbour slots without saying which is front. Each track keeps its front and back wagon. A turn swaps these two. Coupling links the back of `b` with the front of `a` by filling a free slot in each. A send-off takes the front wagon, whose only neighbour becomes the new front, and clears the slot that pointed back.

## Writing The Solution

Read the input, call `runYard`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:shunting-yard-turning-rakes-co-run]]

The time complexity is O(n + k + q) and the extra space is O(n + k).

Common mistake: leaving the back wagon of an emptied track set, which later joins wagons that are gone.

**When direction changes often, do not store direction at all.**
