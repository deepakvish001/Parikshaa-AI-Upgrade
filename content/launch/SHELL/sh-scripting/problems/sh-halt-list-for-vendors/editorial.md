## Problem

**Which stations have a halt of at least `k` minutes, how many are they, and what is their total halt?**

```text
Input       Output
3 5         Bhopal
2 Itarsi    Jhansi
10 Bhopal   2 17
7 Jhansi
```

Here `k` is `5`. Itarsi has only `2` minutes, so it is left out. Bhopal with `10` and Jhansi with `7` are printed, giving a count of `2` and a total of `17`.

## Understand The Problem

- A name can have spaces, so it is everything after the halt.
- A halt equal to `k` is long enough.
- The last line is printed even when nothing was chosen.

> **Note:** the totals must still be there after the loop ends.

## Coming Up With The Solution

### Example 1: a short list

Let `k` be `3`. The line `3 Old Ganj` gives `h=3` and `name=Old Ganj`; `3` is at least `3`, so we print it, `count` is `1`, `total` is `3`. The line `2 Ara` changes nothing. The line `8 Mau` makes `count` `2` and `total` `11`.

**Why this example?** one name had two words and one halt was exactly `k`.

### Brute force

Save every line in an array with a first loop and filter it with a second one. It is correct, but it keeps all lines in memory for no reason.

### Optimal

`while read -r h name` takes one line per turn and stops at the end of input. The last variable of `read` gets the whole rest of the line, so names stay complete. The option `-r` keeps backslashes as they are. Test with `-ge`, print, and add. The loop reads the script's own input, so it runs in the same shell and the totals survive.

## Writing The Solution

Read the input, work out the answer, and print it.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `cat | while read`; the loop then runs in a subshell and the script prints `0 0` at the end.

**Give a loop its input without a pipe when you need its variables afterwards.**
