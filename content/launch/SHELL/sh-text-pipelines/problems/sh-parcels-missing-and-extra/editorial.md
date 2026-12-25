## Problem

**Which booked parcels were never scanned, which scanned ones were never booked, and how many match?**

```text
Input   Output
3 3     MISSING 105
105     EXTRA 110
101     OK 2
103
103
110
101
```

101 and 103 match, so `OK 2`; 105 is only booked and 110 is only scanned.

## Understand The Problem

- A repeated number, in either file, counts once.
- The two groups are printed in number order, not in text order.

> **Note:** `OK k` is printed even when both files are empty.

## Coming Up With The Solution

### Example 1: numbers of different lengths

Booked are 8 and 40, scanned are 40, 40 and 300. Without repeats and in text order the files hold 40, 8 and 300, 40. `comm -23` gives 8, `comm -13` gives 300, and `comm -12` gives 40, one line. So the output is `MISSING 8`, `EXTRA 300`, `OK 1`.

**Why this example?** in text order 300 comes before 40 and 40 before 8, which is what comm expects.

### Brute force

Run `grep -qx` over the other file for every number. With 5000 numbers on each side that starts 10000 processes.

### Optimal

`comm` walks two files together, so both must be sorted the way it compares, which is as text. `sort -u` does that and drops repeats. Each option hides columns: `-23` leaves lines only in the first file, `-13` only in the second, `-12` the common ones. The differences go through `sort -n` for the required order, then `sed` adds the word.

## Writing The Solution

Read the input, call `check_parcels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((a + b) log(a + b)) and the extra space is O(a + b).

Common mistake: preparing the files with `sort -n`. comm then finds them out of order and misses matches.

**comm wants text order; put numbers back in number order afterwards.**
