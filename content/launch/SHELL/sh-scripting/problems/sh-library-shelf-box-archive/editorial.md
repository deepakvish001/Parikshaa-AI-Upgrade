## Problem

**How do you pack records into boxes and bring back only the missing ones?**

```text
Input                   Output
5                       pack may: 2
put s1 ravi two books   show s1: empty
put s1 asha no dues     list may: s1/asha s1/ravi
pack s1 may
show s1
list may
```

Both records of `s1` are packed into `may` and removed, so showing the shelf prints `empty`. Listing the box shows `asha` before `ravi`.

## Understand The Problem

- A box remembers the shelf of each record in its path.
- Opening never removes the box and never changes a record that exists.

> **Note:** without `nullglob` an unmatched `*.txt` stays as plain text and looks like one record.

## Coming Up With The Solution

### Example 1: half a box comes back

Put `n` and `m` on shelf `k` and pack them into box `z`. Put a new `n`. Now open `z`: `shelves/k/n.txt` exists, `shelves/k/m.txt` does not, so the count is 1. `tar` with `--skip-old-files` writes only `m`. The shelf shows the old `m` and the new `n`, and the box still lists both.

**Why this example?** it shows that the count and the files follow the same rule.

### Brute force

Unpack every box into a spare folder, then copy the files that are missing one by one. It works, but needs a folder to make and clean each time.

### Optimal

With `nullglob` an array of `shelves/S/*.txt` is empty for an empty shelf, and is already in name order. Give `tar` the names from inside `shelves`, using `-C`, so the box holds `S/NAME.txt`; remove the files only after packing. To open, first count the members that do not exist, then unpack with `--skip-old-files`. For listing, sort the output of `tar -tzf` and cut `.txt` with `%.txt`. Work in a `mktemp -d` folder and remove it in an `EXIT` trap.

## Writing The Solution

Read the input, call `do_pack`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q^2) and the extra space is O(q).

Common mistake: unpacking without `--skip-old-files`, which quietly puts old text over new text.

**Ask what is already there before an archive writes into a folder.**
