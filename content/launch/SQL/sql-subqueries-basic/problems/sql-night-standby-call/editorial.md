## Problem

**Find the ACLS-certified nurses who are not on approved leave and have worked less than the team average.**

## Understand The Problem

The result has 1 row per nurse. The other tables only answer yes or no questions about that nurse.

> **Note:** When a table only filters and adds no columns, a subquery is safer than a join: it can never repeat a row.

## Coming Up With The Solution

1. A nurse with 2 valid ACLS certificates. **Why this example?** A join returns her twice; `IN` returns her once.
2. An approved leave row with no nurse id. **Why this example?** `x NOT IN (2, NULL)` is never true, because SQL cannot prove that `x` differs from NULL.
3. An uncertified nurse with many hours. **Why this example?** She still counts in the average of all nurses.

The average is a single value, so a subquery in brackets can stand where a number would.

## Writing The Solution

The first query uses `IN`, `NOT IN` and a scalar subquery. The second uses `EXISTS` and `NOT EXISTS`.

[[code-tabs]]

## Testing / Reflection

In the sample the average is (30 + 36 + 44 + 50) / 4 = 40. Only Anita passes all 3 rules.

The time complexity is one scan of each table, a lookup list for each `IN`, and a final sort: about `O((N + C + L) log(N + C + L))`.

**Common mistakes:** `NOT IN` over a column that has NULL; joining `certificates`; averaging only the certified nurses.

**Follow-up:** to compare each nurse with the average of her own ward, the scalar subquery would need a ward column and a link to the outer row.
