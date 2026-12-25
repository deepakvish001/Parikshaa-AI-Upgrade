## Problem

**Locate three couriers using at most four distance-to-nearest questions.**

```text
Input       Output
20 4 9 17   4 9 17
```

The two ends reveal 4 and 17. Door 10 is halfway and answers 1, so the third courier is at 9 or 11. Asking 9 gives 0.

## Understand The Problem

- An answer is a distance, not a direction.
- At door `1` the direction is known: everything is to the right.
- The doors can be a billion apart, so searching is not an option.

> **Note:** The answer 0 means a courier stands at the asked door.

## Coming Up With The Solution

### Example 1: a short corridor

Take 12 doors with couriers at 2, 3 and 9. Door 1 answers 1, so the first is at 2. Door 12 answers 3, so the last is at 9. Door 5 answers 2: the third is at 3 or 7. Door 3 answers 0, so it is 3.

**Why this example?** It shows the two mirror doors and how one question picks between them.

### Brute force

Ask at every door until three zeros appear. That needs up to a billion questions, and only four are allowed.

### Optimal

`nearest(1)` gives the first courier `a`, and `nearest(n)` gives the last one `c`. Take `mid` halfway between them. The middle courier `b` is between `a` and `c`, so it is never farther from `mid` than the outer two. So the answer `d` at `mid` is exactly its distance, and `b` is `mid - d` or `mid + d`. Keep only the candidates strictly between `a` and `c`. If both remain, ask one of them.

## Writing The Solution

Read the input, call `findCouriers`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:three-waiting-couriers-four-qu-run]]

The time complexity is O(1), four questions and the extra space is O(1).

Common mistake: asking the mirror door that is the first courier itself. It answers 0 and looks like a success.

**Ask where the answer can mean only one or two things.**
