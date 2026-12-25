## Problem

**Count the stretches of the log that hold exactly t full prescriptions, for some t of at least 1.**

```text
Input         Output
6 2           4
1 2
1 2 2 2 1 2
```

One prescription is 1 tablet of kind 1 and 2 tablets of kind 2. There are three stretches of three tablets that fit, and the whole log holds two prescriptions.

## Understand The Problem

- The order of tablets inside a stretch does not matter.
- All kinds must use the same t.
- The answer can pass 32 bits.

> **Note:** With positive `w`, a clean stretch always holds at least one tablet of kind 1, so different prefixes give different kind 1 totals.

## Coming Up With The Solution

### Example 1: one prescription of one and one

Let w be 1 and 1 and the log be 2, 1, 1, 2. The prefix counts are (0,0), (0,1), (1,1), (2,1), (2,2). Subtracting q times (1,1), where q is the first count, gives (0,0), (0,1), (0,0), (0,-1), (0,0). The vector (0,0) appears three times, which gives 3 pairs, and the others appear once. The clean stretches are tablets 1 to 2, 3 to 4 and 1 to 4.

**Why this example?** It has a stretch with two prescriptions and leftovers that go below zero.

### Brute force

Start a stretch at every tablet and extend it, checking all kinds each time. With 100000 tablets that is billions of checks.

### Optimal

A stretch is prefix r minus prefix l. It is clean when that difference is `t · w`. Give every prefix a standard form: let `q` be its count of kind 1 divided by `w[1]`, rounded down, and subtract `q · w` from all its counts. Adding one whole prescription raises `q` by one, so the form stays the same. So two prefixes differ by whole prescriptions exactly when their forms are equal. Counts never go down, so the later prefix gives t of at least 1. Walk once and add how often the current form was seen before.

## Writing The Solution

Read the input, call `countStretches`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:pharmacy-stretches-of-full-pre-run]]

The time complexity is O(n · k) and the extra space is O(n · k).

Common mistake: taking each kind modulo its own `w`. That forgets that all kinds need the same t.

**When a difference may be any multiple of a vector, first remove the multiple from each prefix.**
