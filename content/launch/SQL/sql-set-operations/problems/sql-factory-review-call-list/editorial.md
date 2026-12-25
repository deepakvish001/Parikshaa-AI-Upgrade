## Problem

**List the suppliers with an open complaint, plus those with a contract ending in February or March 2028 that nobody has renewed.**

## Understand The Problem

In set words the list is `A ∪ (B − C)`:

- A: suppliers with an open complaint.
- B: contracts ending in the window.
- C: contracts with a signed renewal.

B and C hold contract ids, because a renewal covers one contract. Only after subtracting do we turn contracts into suppliers.

## Coming Up With The Solution

**Why this example?** A supplier has an open complaint and also a renewed contract. It must stay on the list.

If we write `A UNION B EXCEPT C` in one chain, SQL does not read it as `A UNION (B EXCEPT C)`. **SQLite applies compound operators from left to right, all with the same priority.** So it computes `(A ∪ B) − C`, and the renewal removes the complaint too.

> **Note:** SQLite does not allow brackets around one part of a compound query. Put that part in a CTE or a subquery in `FROM`.

## Writing The Solution

The first CTE does `B − C` on contract ids. The second unites the complaint suppliers with the owners of those contracts, using `UNION` so each appears once. The second tab says the same with `EXISTS` and `OR`.

[[code-tabs]]

## Testing / Reflection

In the first sample, `B − C` is contract 11 (contract 12 is renewed, 13 ends in June). A is supplier 1. The union is suppliers 1 and 2.

**Time complexity:** each table is scanned once and the lists are sorted or indexed, about `O(n log n)`.

> **Note:** Standard SQL gives `INTERSECT` a higher priority than `UNION` and `EXCEPT`, but SQLite does not. Make the order visible instead of relying on it.
