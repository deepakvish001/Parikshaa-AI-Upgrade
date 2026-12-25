## Problem

**Find the smallest time in which all neighbour gaps can be made at least d, when flag bearers may not move.**

```text
Input         Output
4 5           8
10 11 12 30
0000
```

In sample 1, students 1 and 3 need 10 metres between them and have 2. Both walk, so each covers 4 metres and 2T = 8.

## Understand The Problem

- Students `i < j` must end `(j - i)·d` apart or more.
- With `b[i] = x[i] - i·d` this says: the final value of `i` is not larger than the final value of `j`.
- A walker can reach any value from `b - T` to `b + T`; a flag bearer only `b`.

> **Note:** A pair matters only when b[i] > b[j]. Two walkers close the drop together, a walker and a flag bearer need the walker to do all of it, and two flag bearers make it impossible.

## Coming Up With The Solution

### Example 1: a crowd with one flag bearer

Take d = 2, positions 4, 4, 4 and the middle student holding the flag. The b values are 4, 2, 0. Students 1 and 2 drop by 2, and only student 1 can move, so T is at least 2. Students 2 and 3 also give T at least 2. Students 1 and 3 drop by 4 and share it, again 2. So 2T = 4.

**Why this example?** The flag bearer changes which pair is the hardest: without the flag the two end students alone decide.

### Brute force

Try times one after another in half second steps, placing everyone as far back as allowed. The time can be about 10^13, so this never ends.

### Optimal

Every pair gives a lower limit for T, and these limits are enough: give each student the smallest final value allowed by everyone before, and it stays inside its own range. So the answer is the worst pair. Scan once, keeping the largest b among earlier walkers and among earlier flag bearers.

## Writing The Solution

Read the input, call `twiceShortestTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:march-past-gaps-flag-bearers-f-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: checking only neighbours. 10 students on one spot need the two end students to walk far, though every single gap looks small.

**Subtract i·d first; spacing turns into plain non-decreasing order.**
