## Problem

**Find members with at least three non-textbook loans in 2026.**

In the first sample, only member 7 qualifies. Member 3 has one loan from 2025, and member 5 has three textbooks.

## Understand The Problem

Sort the conditions by what they talk about. The date and the category describe **one loan**. "3 or more" describes **all of a member's loans**.

> **Note:** `WHERE` runs before grouping, `HAVING` runs after it. A row removed by `WHERE` is never counted.

## Coming Up With The Solution

Take a member with two novels and two textbooks. **Why this example?** If textbooks are counted first, the member has 4 and gets a badge by mistake. Removing textbooks first leaves 2.

So the category test must be in `WHERE`. In `HAVING`, SQLite would check `category` on just one row of the group.

## Writing The Solution

`BETWEEN` includes both ends, which is what "from 1 January to 31 December" means. After `WHERE`, group by `member_id` and keep groups with `COUNT(*) >= 3`.

[[code-tabs]]

## Testing / Reflection

On the sample, `WHERE` leaves three rows for member 7 and two for member 3. `HAVING` keeps member 7.

**Time complexity:** one scan and a sort for grouping, `O(n log n)`. An index on `issued_on` lets the database read only the loans of 2026.

**Common mistakes:** no upper date, using `>` and `<` at the ends, and testing the category in `HAVING`.
