## Problem

**Which farmers have a place of at most `k`, and in what order are they printed?**

```text
Input        Output
4 2          1 ravi 6100
meena 5200   2 kamla 5900
ravi 6100
suraj 4800
kamla 5900
```

Ravi has place 1 and Kamla has place 2. Meena and Suraj have places 3 and 4, so they are left out.

## Understand The Problem

- The place counts only the pumpkins that are strictly heavier.
- The number of lines printed can be larger than `k`.

> **Note:** Equal weights must be printed in the byte order of the names, which `LC_ALL=C` gives.

## Coming Up With The Solution

### Example 1: a tie in the middle

Take the weights 40, 30, 30 and 20 with `k` equal to 3. After sorting, the line numbers are 1, 2, 3 and 4. The first line gets place 1. The second has a new weight, so its place is 2. The third has the same weight as the line before, so it keeps place 2. The fourth has a new weight, so its place becomes its line number, 4. That is more than 3, and the loop stops.

**Why this example?** it shows both a shared place and the place that is skipped after it.

### Brute force

For each farmer, read the whole list and count the heavier pumpkins. With 50000 farmers that is billions of comparisons, far too slow for a shell script.

### Optimal

After `sort -k2,2nr -k1,1` the heavier pumpkins of any farmer stand above him, except the equal ones directly before. So the place of a new weight is its line number `NR`, and an equal weight copies the place before. Places never go down, so `awk` can exit at the first place above `k`.

## Writing The Solution

Read the input, call `winners`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Using `head -n` with `k` throws away farmers who are tied at the last place.

**Cut on the place, never on the number of lines.**
