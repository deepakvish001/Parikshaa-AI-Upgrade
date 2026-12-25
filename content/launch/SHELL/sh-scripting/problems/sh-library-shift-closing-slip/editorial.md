## Problem

**How does a shift stop at its first serious failure and still always print its slip?**

```text
Input     Output
1         shift 1: done=3 missed=0 last=m1
1 3       exit=0
m1 2
take m1
take m1
give m1
```

All three calls of `apply` succeed: two copies go out and one comes back. The loop ends, the subshell exits with 0, and the trap prints three done actions.

## Understand The Problem

- A failed `take` or `give` ends the whole shift, a failed `try` does not.
- The status after the slip is the status that ended the shift.

> **Note:** `((x++))` returns status 1 when `x` was 0, which `set -e` treats as a failure.

## Coming Up With The Solution

### Example 1: a shift cut short

Let code `k` have no copy, with actions `try k`, `give k`, `take k`, `take k`. The `try` fails inside `if`, so the script goes on and `missed` is 1. `give k` works. The first `take k` takes that copy. The second `take k` returns 3; it is a plain command, so `set -e` ends the subshell. The trap runs and prints done 2, missed 1, last `k`, and the status stays 3.

**Why this example?** the slip appears although the loop never finished.

### Brute force

After every `apply` write a check, and before every `exit` print the slip. It works, but there are three ways out, and a new one is easy to forget.

### Optimal

Let the shell do both jobs. `set -e` makes a failing plain command end the subshell with that status. `trap '...' EXIT` runs on every exit: the normal end, `exit K`, or a failure. Put the call of a `try` inside `if`, where failures are allowed. Keep the counters global so the trap still sees them, and put the trap text in single quotes so the values are read when it runs, not when it is set.

## Writing The Solution

Read the input, call `run_shift`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(total m) and the extra space is O(total m).

Common mistake: printing the slip after the loop, so a stopped shift prints nothing.

**Put the last words in an `EXIT` trap, not at the last line.**
