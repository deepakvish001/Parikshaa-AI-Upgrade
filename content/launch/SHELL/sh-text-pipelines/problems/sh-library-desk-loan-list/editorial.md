## Problem

**How do you list every member with their books, mark those with none, and name them on one line?**

```text
Input      Output
2 3        7 arjun -
12 meena   12 meena atlas
7 arjun    12 meena poems
12 poems   free: arjun
99 maps
12 atlas
```

Member 7 has no loan line, so the row ends in `-` and `arjun` is free. The loan for 99 has no member and is not printed.

## Understand The Problem

- Loans with unknown ids are dropped.
- The rows go by id as a number, then by book.

> **Note:** `free: none` is printed when no row ends in `-`.

## Coming Up With The Solution

### Example 1: ids of different lengths

Members are `4 lata` and `31 om`; the only loan is `31 kites`. In text order 31 comes before 4. `join -a 1 -e - -o 0,1.2,2.2` gives `31 om kites` and `4 lata -`. Sorting by number puts 4 first. The free names, one a line, pass through `paste -sd,` and give `free: lata`.

**Why this example?** the order join needs is not the order the answer needs.

### Brute force

For every member run `grep` over the loans file. With 3000 members that is 3000 processes and 9 million lines read.

### Optimal

`join` reads two files sorted on the key as text. `-a 1` also prints members that found no loan, `-o 0,1.2,2.2` fixes the three columns and `-e -` fills the empty one. A second sort gives the order of the answer. `awk` picks the names of rows ending in `-`, and `paste -sd,` joins them into one line.

## Writing The Solution

Read the input, call `loan_list`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O((m + k) log(m + k)) and the extra space is O(m + k).

Common mistake: sorting the input files with `-n`. join then meets ids out of its order and silently misses rows.

**Sort as join compares, join, then sort as the reader wants.**
