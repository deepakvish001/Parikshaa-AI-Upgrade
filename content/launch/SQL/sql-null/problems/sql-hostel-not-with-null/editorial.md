## Problem

**Give passes to every resident who is not proven to be blocked.**

In the sample, Asha and Bela pass. Divya and Esha each have one gap, but their other value is already over the limit.

## Understand The Problem

SQL has three answers: true, false and unknown. A comparison with NULL is unknown.

- `true OR unknown` is true.
- `false OR unknown` is unknown.
- `NOT unknown` is unknown.

> **Note:** `WHERE NOT (blocked)` does not return "everyone else". It returns only the rows where the block test is surely false.

## Coming Up With The Solution

Take a resident with fee 100 and warnings NULL.

**Why this example?** The block test is `false OR unknown`, which is unknown, so `NOT` keeps it unknown and she loses her pass for no reason.

The warden's rule says a gap never blocks. For both columns, counting a gap as 0 says exactly that, since 0 is inside each limit.

Then flip the rule with care: the opposite of "more than 500 or at least 3" is "at most 500 **and** fewer than 3".

## Writing The Solution

The first tab is the one to hand in: no `NOT` at all, just two positive limits. The second tab keeps the rule as written and asks `IS NOT TRUE`, which accepts both false and unknown. The third handles each gap with `IS NULL`.

[[code-tabs]]

## Testing / Reflection

Test 500 and 501, 2 and 3 warnings, a negative fee, and a row with both values NULL. An empty table gives no rows.

**Time complexity:** one scan of the table, `O(n)`; primary key order needs no extra sort.
