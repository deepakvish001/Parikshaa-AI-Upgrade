## Problem

**To which addresses does each asked name lead, if it leads to any?**

```text
Input                                     Output
5 3                                       192.0.2.10 192.0.2.4
A mithai.example 192.0.2.10               loop
CNAME old-mithai.example mithai.example   not found
A mithai.example 192.0.2.4
CNAME juice.example ras.example
CNAME ras.example juice.example
Old-Mithai.example
juice.example
books.example
```

`Old-Mithai.example` is an alias, and its other name has the addresses `192.0.2.10` and `192.0.2.4`. The names `juice` and `ras` send you round in a circle, and nobody has heard of `books.example`.

## Understand The Problem

- A name with several addresses is normal: a big site has more than one machine.
- `not found` can also come after some steps, when the last name has no record.

> **Note:** Run `nslookup` or `dig` on a name to see such records. RFC 1034 has the rule that a name with a CNAME has no other data, and says that loops are an error; RFC 4343 is about capital letters.

## Coming Up With The Solution

### Example 1: a stall that moved

Records: `pan` is another name for `corner`, `corner` for `gali`, `gali` for `corner`. Ask for `pan`: pass `pan`, pass `corner`, pass `gali`, and `corner` comes again. The answer is `loop`, although `pan` itself was never met again.

**Why this example?** the ring does not contain the name we started from.

### Brute force

Read all records at every step. With 2000 records, 2000 steps and 1000 questions that is 4 billion looks.

### Optimal

Bring each name to one form: small letters, no dot at the end. Keep one `Map` for aliases and one for lists of addresses. For each question step through the first map and put each name into a `Set`. A name that is in the set already means `loop`; a name that is not an alias ends the walk.

## Writing The Solution

Read the input, call `answerNames`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q * r) and the extra space is O(r).

Common mistake: Using a plain object `{}` as the table. It already knows words like `constructor`, so a name nobody wrote seems to be there. A `Map` starts really empty.

**One form for every name, one step at a time, and a memory of where you have been.**
