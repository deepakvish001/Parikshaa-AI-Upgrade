## Problem

**Group accounts that share a phone, device or card, directly or through a chain, and label every account with its group.**

## Understand The Problem

Accounts are points of a graph and a shared identifier is a line between two points. An identity is a **connected component**.

- The link needs the same `kind` **and** the same `value`.
- NULL links nothing; `=` already gives that.
- An account with no identifiers is its own identity.

> **Note:** Links can form a ring, so the walk must be able to notice a pair it has already seen.

## Coming Up With The Solution

**Why this example?** In the second sample, accounts 4 and 7 share nothing, yet both touch account 9. A single self-join finds 4-9 and 9-7 but never puts 7 under 4.

Joining two or three times only moves the problem: a longer chain still breaks. We need a loop, which in SQL is a recursive CTE.

Start one walk at every account. `UNION` drops a `(start_id, account_id)` pair that already exists, so rings end and nothing is counted twice. Links work both ways, so the accounts that reach `X` are exactly the members of its group: the smallest is the identity and their number is the size.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Check a ring, a NULL value, one value under two kinds, repeated rows and a chain whose ids go down and then up.

**Time complexity:** building `links` is `O(m log m + P)` for `m` identifier rows and `P` matching pairs, using an index on `(kind, value)`. The closure holds the sum of (group size)^2 pairs, and the final grouping sorts them. Small groups make this fast; one huge group makes it quadratic, and then a loop that spreads the minimum label is the better tool.

Common mistakes: stopping at direct links, matching on the value alone, and walking only towards larger ids.
