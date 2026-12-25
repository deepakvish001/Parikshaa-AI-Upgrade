## Problem

**Add up each student's bill by looking every ordered item up in a second file.**

```text
Input          Output
2 3            ravi 20 1
idli 10        meena 8 0
chai 8
ravi idli 2
meena chai 1
ravi dosa 1
```

Ravi's idli costs 20 and his dosa is not listed, so he has `20 1`. Meena has `8 0`.

## Understand The Problem

- The first file is a table to look things up in; the second is the work.
- `in` asks whether a key exists, whatever its value.
- The output order is the order of first orders.

> **Note:** A `for (x in array)` loop visits keys in no promised order, so keep your own numbered list.

## Coming Up With The Solution

### Example 1: Two teas and a lassi

Prices: tea 6. Orders: Sam tea 2, then Sam lassi 1. Line one of the price file sets `price["tea"] = 6`. The first order adds 12 to Sam. The second finds no lassi, so Sam's missing count becomes 1. The end prints `Sam 12 1`.

**Why this example?** It shows both outcomes of a lookup for one student.

### Brute force

Calling `grep` on the price file for each order starts thousands of processes, which is far too slow in a shell.

### Optimal

Read the price file first into `price[item]`; a later line simply overwrites an earlier one. Recognise that file by `FILENAME == ARGV[1]`, because `NR == FNR` is also true for the second file when the first one is empty. For each order, record a new student in a list, then add to the total or to the missing count. Print from the list at the end.

## Writing The Solution

Read the input, call `bills`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(p + q) and the extra space is O(p + q).

Common mistake: Writing `if (price[$2])` drops free items, because `0` is false. It also creates an empty entry for unknown items.

**Join by storing one file in an array and reading the other against it.**
