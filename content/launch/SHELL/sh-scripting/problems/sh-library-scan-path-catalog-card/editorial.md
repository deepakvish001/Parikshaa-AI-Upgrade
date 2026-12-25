## Problem

**How can bash cut one path into folder, title and type without calling another program?**

```text
Input                               Output
2                                   history|indus valley|pdf|Ravi Rao|12
history/indus_valley.pdf;Ravi Rao   -|atlas|txt|Meena|5
atlas.txt;Meena
```

`history/indus_valley.pdf` starts with the folder `history`. Its file name is `indus_valley.pdf`, so the type is `pdf` and the title, after changing `_`, is `indus valley` with 12 characters.

## Understand The Problem

- The rules for title and type look only at the file name, never at the folders.
- A missing author arrives as an empty `$2`, not as a missing argument.

> **Note:** when a name has no dot, `${name##*.}` gives back the whole name, so test for the dot first.

## Coming Up With The Solution

### Example 1: a dot in the wrong place

Take `v1.5/maps_of_goa`. `${p##*/}` removes the longest front piece ending in `/`, leaving `maps_of_goa`. `${p%%/*}` removes everything from the first `/`, leaving `v1.5`. The name has no dot, so the type is `none` and the title stays whole; `${title//_/ }` makes it `maps of goa`, 11 characters. The author is empty, so `${2:-Unknown}` prints `Unknown`.

**Why this example?** the only dot sits in the folder, where it must be ignored.

### Brute force

Pipe the path through `basename`, `cut` and `sed` for every line. It is right, but with 2000 lines it starts thousands of programs, and starting a program costs far more than cutting a short string.

### Optimal

Parameter expansion cuts strings inside bash. `#` removes the shortest match from the front and `##` the longest; `%` and `%%` do the same from the end. So take the name with `##*/`, and only if it matches `*.*` split it with `%.*` and `##*.`. Then replace all underscores with `//`, use `:-` for the default author and `${#title}` for the length.

## Writing The Solution

Read the input, call `card`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n * length) and the extra space is O(1).

Common mistake: using `%%.*` for the title, which cuts `notes.v2.txt` down to `notes`.

**One sign cuts the shortest match, two signs cut the longest.**
