## Problem

**How many coaches of each of the four kinds does a train have?**

```text
Input              Output
1                  AC=1 SLEEPER=2 GENERAL=1 OTHER=1
S1 S2 B1 GEN SLR
```

The five codes are `S1`, `S2`, `B1`, `GEN` and `SLR`. Two are sleeper, one is AC, one is general, and `SLR` fits none of the three, so it is `OTHER`.

## Understand The Problem

- Each code of a train arrives as one argument of the function.
- A code with three digits or an extra letter is `OTHER`.
- Every train is counted on its own, starting from zero.

> **Note:** many wrong codes look almost like right ones.

## Coming Up With The Solution

### Example 1: codes that look alike

Take `B12`, `SL` and `UR`. `B12` does not match the one digit pattern but matches `[ABH][0-9][0-9]`, so AC becomes `1`. `SL` starts with `S`, yet `L` is not a digit, so it falls to `*`. `UR` matches `GEN | UR`.

**Why this example?** the first letter alone never decides the kind.

### Brute force

List every valid code in `if` tests, from `S1` to `S99` and so on. It gives the right counts, but the list is hundreds of names long and easy to get wrong.

### Optimal

Loop with `for code in "$@"` and sort each code with `case`. A pattern is compared with the whole word, `[0-9]` is exactly one digit, and `|` joins two choices. The branches are tried from the top, and `*` at the end takes what is left. Declare the four counters with `local` and set them to zero, so each call starts fresh.

## Writing The Solution

Read the input, call `count_rake`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total codes) and the extra space is O(1).

Common mistake: writing `S*` for sleeper; it also takes `SLR` and `S1X`.

**Make each `case` pattern say exactly what a good word looks like, and leave the rest to `*`.**
