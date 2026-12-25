## Problem

**Count the stretches of commands after which a flag bearer who started the stretch at x is at x again.**

```text
Input   Output
6 1 4   3
1 2
2 0
1 4
2 2
```

In sample 1, stretch 4..4 is the single cross 2 2, which sends place 1 to (2 - 1) = 1. With 1..3 and 1..4 this makes 3.

## Understand The Problem

- A turn adds `k`; a cross changes the sign and then adds `k`.
- So any run of commands sends `p` to `s·p + c` mod `n`, with `s` either +1 or -1.
- A stretch starts again from `x`, not from where the full drill left the flag bearer.

> **Note:** Keep the pair (s, c) for every prefix, starting with (+1, 0) for no commands. The stretch l..r means: undo prefix l - 1, then apply prefix r.

## Coming Up With The Solution

### Example 1: one turn and one cross on 5 places

Take x = 2 and commands 1 3 and 2 4. The prefixes are (+1,0), (+1,3) and (-1,1). Undo nothing and apply both: place 2 goes to (-2 + 1) mod 5 = 4, not good. Stretch 2..2 is the cross: (4 - 2) = 2, good. Check the rule: the signs differ and 3 + 1 = 4 = 2x.

**Why this example?** The good stretch is found from the two prefixes alone, although the full drill never brings the bearer to the same place twice.

### Brute force

From every first command, replay the drill and test after each command. With 90000 commands this is about 4 billion moves.

### Optimal

Let y be the place that prefix l - 1 sends to x. The stretch is good when prefix r sends y to x. With equal signs this needs equal shifts. With different signs it needs c of one plus c of the other to be 2x. So walk once through the list and look up both kinds among earlier prefixes.

## Writing The Solution

Read the input, call `homeStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:drill-ring-flag-bearer-comes-h-run]]

The time complexity is O(q log q) and the extra space is O(q).

Common mistake: counting only equal prefixes. Those stretches bring every student home, but the flag bearer alone can come home through a cross.

**Turns and mirrors compose into s·p + c, so a stretch is a question about two prefixes.**
