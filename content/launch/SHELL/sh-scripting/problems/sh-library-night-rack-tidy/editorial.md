## Problem

**How can many files be cleaned and renamed without losing even one?**

```text
Input                      Output
3                          folders 1
rack1/My Notes.TXT|maths   rack1/my_notes.txt|maths
rack1/draft.tmp|old
rack2/x|
```

The `.tmp` file and the empty file are deleted first. `My Notes.TXT` becomes `my_notes.txt`, and `rack2`, now without files, is removed.

## Understand The Problem

- Already clean names are never changed, so they are taken before anyone else asks for them.
- The order of renaming decides who gets which number.

> **Note:** `mv` replaces an existing file silently, and `$(find ...)` breaks a name at its spaces.

## Coming Up With The Solution

### Example 1: a number that is taken

One folder holds `p.txt`, `p_2.txt` and `P.txt`. Only `P.txt` is not clean. Its clean name `p.txt` exists, so try `p_2.txt`; that exists too, so try `p_3.txt`, which is free. All three texts survive. If the script had only tried `_2`, the text of `p_2.txt` would be gone.

**Why this example?** the first free number is not always 2.

### Brute force

Keep your own array of taken names and search it for each rename. It works, but it repeats what the file system already knows, and the array must be kept in step with every delete and move.

### Optimal

Delete first, with one `find` using `-iname` and `-empty`. Then list the files with null endings, sort them, and for each compute the clean name with `${name,,}` and `${new// /_}`. Split it at the last dot, and count up while `-e` says the target exists. Deleted empty folders are one more `find`: `-delete` works from the bottom up, so a parent that becomes empty is removed too.

## Writing The Solution

Read the input, call `tidy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^2) and the extra space is O(n).

Common mistake: renaming without testing the target, which loses files with no error at all.

**Look before you move, and quote every name.**
