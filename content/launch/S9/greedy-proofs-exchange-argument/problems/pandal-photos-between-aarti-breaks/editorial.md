## Problem

**Find the fewest photo seconds outside the breaks so that every act has one of them.**

```text
Input   Output
3 1     2
1 6
5 9
6 10
5 6
```

The first act ends at 6, which is inside the break, so its photo goes to second 4. The next act starts at 5, so it needs a new photo at second 9, and the third act is on stage then too.

## Understand The Problem

- An act and a break include both of their end seconds.
- A photo is one whole second that is in no break.
- `-1` means some act has no free second at all.

> **Note:** Breaks may overlap or touch, so stepping back once may not be enough until they are joined.

## Coming Up With The Solution

### Example 1: a break over the end of the first act

Acts 2 to 8 and 7 to 12, break 8 to 9. The first act ends at 8, which is blocked, so take second 7. That second is also inside the second act. One photo is enough.

**Why this example?** It shows that moving a photo earlier, out of a break, can still serve later acts.

### Brute force

Try every set of free seconds, smallest sets first. With times up to a billion this can never finish.

### Optimal

Sort the acts by end. The first act needs a photo somewhere inside it. Take any correct answer and look at its photo inside this act. Move that photo to the last free second of the act. Every other act ends at the same time or later, so any act that had the old second also has the new one. Nothing is lost, so this choice is safe. Then skip all acts that start before that photo, and repeat. Join the breaks first. If the end of an act is inside a joined break, the last free second is one before the break. A binary search finds that break.

## Writing The Solution

Read the input, call `fewestPhotos`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pandal-photos-between-aarti-br-run]]

The time complexity is O((n + m) log(n + m)) and the extra space is O(n + m).

Common mistake: stepping back from only one of several overlapping breaks.

**For points that must hit intervals, put each point as late as the first ending interval allows.**
