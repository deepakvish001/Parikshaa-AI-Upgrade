## Problem

**Join a swipe log to two tables, total it for each hostel and print the hostels richest first.**

```text
Input       Output
2 3 5       ganga 2 3 170
lunch 60    kaveri 1 1 50
dinner 50   rejected 1
11 ganga
12 kaveri
13 ganga
11 lunch
12 dinner
11 dinner
13 lunch
14 lunch
```

Ganga's two students swipe three times for 170. The unknown roll is the one rejected swipe.

## Understand The Problem

- A swipe needs a match in both tables.
- Eaters are different rolls; meals are swipes.
- The amount is compared as a number.

> **Note:** There is no `asort` in this awk, so the ordering is given to the `sort` command.

## Coming Up With The Solution

### Example 1: One hungry student

Roll 5 of tapti takes tea, rate 10, twice. The first swipe marks roll 5 and makes eaters 1. The second finds the mark, so eaters stays 1 while meals becomes 2 and the amount 20. The line is `tapti 1 2 20`.

**Why this example?** It separates the number of people from the number of meals.

### Brute force

Searching both tables with `grep` for every swipe starts thousands of processes and will not finish in time.

### Optimal

Read rates and register into two arrays, telling the files apart by `FILENAME`, which stays right when a file is empty. For each swipe check both keys with `in`. Count the roll once, add the meal and its rate to the hostel. Send the lines to `sort` with the amount numeric and reversed, the name as the second key, and `close` the pipe so the rejected line comes last.

## Writing The Solution

Read the input, call `hostels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(m + s + e) and the extra space is O(m + s).

Common mistake: Writing `sort -nr -k4` reverses the tie order as well; give `r` only to the amount key.

**Arrays do the join, `sort` does the order, `close` keeps them apart.**
