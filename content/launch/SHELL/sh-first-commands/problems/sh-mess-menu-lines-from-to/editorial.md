## Problem

**Which commands show only the lines from `from` to `to` of a file, and count them?**

```text
Input         Output
2 4           idli sambar
poha          dal rice
idli sambar   roti sabzi
dal rice      printed: 3
roti sabzi
kheer
```

The range 2 to 4 skips `poha`, takes the next three dishes and stops before `kheer`, so the count is 3.

## Understand The Problem

- The range may run past the end of the file, or start after it.
- `X` counts the lines that came out, not the size of the range.

> **Note:** `tail -n +3` and `tail -n 3` mean different things.

## Coming Up With The Solution

### Example 1: a range that runs off the end

Take a menu with the lines `a`, `b`, `c` and the range 2 to 6. `tail -n +2` gives `b`, `c`. `head -n 5` asks for five lines but only two arrive, so both pass. `wc -l` says 2, although the range held five numbers.

**Why this example?** it shows why the count has to be measured, not calculated.

### Brute force

Loop over the file with `read`, add 1 to a counter for every line and print the line when the counter is in the range. It works, but it is long and easy to get wrong with blank lines or spaces.

### Optimal

`tail -n "+$from"` starts its output at line `from`. Pipe that into `head -n` with `to - from + 1`, worked out inside `$(( ))`. Save the result in a file, show it with `cat`, and count it with `wc -l < slice.txt`. The `<` form prints only the number, and `$( )` puts it into the `echo` line.

## Writing The Solution

Read the input, call `menu_slice`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: using `head -n to` and then `tail -n` of the range length, which picks lines before `from` when the file is short.

**Cut the front with `tail -n +`, cut the back with `head`.**
