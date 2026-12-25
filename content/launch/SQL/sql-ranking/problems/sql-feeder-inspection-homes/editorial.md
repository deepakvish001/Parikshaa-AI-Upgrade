## Problem

**In every area, list the homes that have fewer than one fifth of the area's read homes above them.**

## Understand The Problem

The share is measured against the size of each area, so the number of homes picked differs from area to area.

- Unread meters are left out of both the list and the count.
- Equal readings get the same answer.
- A tiny area still sends one inspector: its heaviest home has 0 homes above it.

> **Note:** Turn the sentence into a comparison before writing SQL: `above < homes / 5`, with exact division.

**Why this example?** Two areas of different sizes show that the number picked grows with the area.

## Coming Up With The Solution

Splitting each area into five equal piles looks tempting. But the piles are cut by row count, so two homes with the same reading can land in different piles.

What we need is the number of homes above. `RANK` gives it directly: its value minus 1. `COUNT(*) OVER` the same area gives the size.

The division is the second trap. In SQLite, `4 / 5` is 0. Multiply the other side instead: `(place - 1) * 5 < homes`.

The second tab uses a subquery.

## Writing The Solution

Filter unread meters inside the first block, so both the place and the size ignore them. Filter on the place outside it.

[[code-tabs]]

## Testing / Reflection

Try an area with one home, one with 6, and three equal readings at the top.

**Time complexity:** sorting `N` meters costs `O(N log N)`. The subquery version can reach `O(N^2)` without an index on `area`.

**Takeaway:** when equal values must stay together, count who is above, not how many rows fit.
