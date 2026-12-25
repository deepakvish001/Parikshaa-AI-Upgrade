## Problem

**Find every pair (A, B) where B can make all the parts that A can make.**

## Understand The Problem

- Only `'approved'` quotes count, on both sides.
- A part quoted 3 times is still 1 part.
- The pair is ordered: B covering A does not mean A covers B.
- A supplier with no approved part gets no row, although an empty list is covered by anyone.

## Coming Up With The Solution

First reduce `quotes` to a clean link list: one row per supplier and part. This is `can_make`.

Join it to itself on `part_code`. Each output row is one part that A and B share. Count them per pair.

**B covers A exactly when the shared count equals the number of A's parts.**

In sample 1, Arka has 2 parts and shares 2 with Bharani, so Bharani is a backup. Bharani has 3 parts and shares only 2 with Arka, so the reverse fails.

**Why this example?** It shows that the same 2 suppliers give 1 row, not 2.

> **Note:** Removing duplicates comes before the self join. With repeat quotes, `COUNT(*)` counts quote pairs, not parts.

## Writing The Solution

The first tab counts shared parts. The second says it as a double negative: no part of A is missing from B.

[[code-tabs]]

## Testing / Reflection

Test suppliers with equal part lists, a part that is only expired for B, and lists of the same size with different parts.

> **Note:** Comparing only the 2 sizes is not enough. You must compare the parts themselves.

**Time complexity:** with q quotes, building `can_make` needs a sort, `O(q log q)`. The self join produces one row per shared part and pair, which can grow to the square of the suppliers of a popular part.

**Common mistakes:** filtering `status` on one side only, and reporting each pair once.
