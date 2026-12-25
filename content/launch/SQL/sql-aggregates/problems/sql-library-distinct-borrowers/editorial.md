## Problem

**Count the books lent in February 2028 and the different members who took them.**

In the sample, four loans fall in February. Ravi appears twice, so only 3 members borrowed.

## Understand The Problem

The two numbers count different things. One counts loans, the other counts people.

> **Note:** `COUNT(DISTINCT col)` counts each different value once and never counts NULL.

A member is identified by `member_id`, not by name, because two people can be called the same. Guests have no id: their books count as loans, but they are not borrowers here. 2028 is a leap year, so February ends on the 29th.

## Coming Up With The Solution

Take these member ids: 7, 7, 9 and NULL.

**Why this example?** It has a repeat and a guest. The loans are 4 and the members are 2.

`COUNT(*)` gives 4. `COUNT(member_id)` would give 3, since it counts the repeat. `COUNT(DISTINCT member_id)` gives 2. No special handling is needed for the guest. Replacing NULL with 0 would invent a member.

## Writing The Solution

Filter the dates in `WHERE`, then use both counts in one `SELECT`. The second tab builds the list of different ids first and counts that. It also writes the month as "before 1 March", which works in any year.

[[code-tabs]]

## Testing / Reflection

Check loans dated 31 January, 29 February and 1 March. An empty month gives 0 and 0.

**Time complexity:** one scan of `n` rows; removing duplicates needs sorting or a temporary index, `O(n log n)`.

**Common mistakes:** counting names; stopping at 28 February; counting guests as one member.

**Decide what one "thing" is before you count it.**
