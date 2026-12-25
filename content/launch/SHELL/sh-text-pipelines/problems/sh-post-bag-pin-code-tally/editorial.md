## Problem

**How many letters are there for every PIN code in the bag, listed from the smallest code?**

```text
Input    Output
4        110001 1
560001   560001 3
110001
560001
560001
```

The code 110001 appears once and 560001 appears three times. The smaller code is printed first.

## Understand The Problem

- The same code can appear far apart in the input.
- The output has the code first and the count second.

> **Note:** an empty bag gives empty output.

## Coming Up With The Solution

### Example 1: a bag with a code that comes back

Take the codes 302001, 201301, 302001. After `sort` they read 201301, 302001, 302001. `uniq -c` writes `1 201301` and `2 302001`, each with spaces in front. `awk` prints the second field and then the first: `201301 1` and `302001 2`.

**Why this example?** the two letters for 302001 were not neighbours until the codes were sorted.

### Brute force

For each different code run `grep -c` on the whole bag. With 20000 different codes the bag is read 20000 times, about 400 million lines of work.

### Optimal

`sort` puts equal codes next to each other and also fixes the order of the answer. `uniq -c` then walks once and writes the length of every run before the line. `awk` splits on blanks, so the leading spaces disappear, and `print $2, $1` puts the code first.

## Writing The Solution

Read the input, call `tally`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: calling `uniq -c` without sorting. It looks right when equal codes happen to arrive together.

**Sort, then uniq: that pair is the frequency table of the shell.**
