## Problem

**List the coupons that appear on no paid order.**

## Understand The Problem

We are looking for something that is **missing**. First build the list of codes used on paid orders, then keep the coupons outside that list.

- Cancelled orders must not go into the list.
- Orders without a coupon have a NULL `coupon_code`.

## Coming Up With The Solution

The natural idea is `code NOT IN (subquery)`. It has 1 famous trap.

`NOT IN` means "different from every value in the list". Comparing with NULL gives unknown, not true. So if the list holds even 1 NULL, no row can pass, and the result is empty.

Take coupons A and B, and paid orders with codes A and NULL. We expect B. Without a NULL filter we get nothing.

**Why this example?** A single ordinary order without a coupon is enough to break the query.

**Before using `NOT IN`, remove NULL from the subquery.**

> **Note:** `NOT EXISTS` does not have this trap, because it only asks whether a matching row is there.

## Writing The Solution

The reference uses `NOT IN` with `IS NOT NULL`. The second tab uses `NOT EXISTS`.

[[code-tabs]]

## Testing / Reflection

Test a paid order with no coupon, a coupon used only on a cancelled order, and a coupon used on both kinds.

> **Note:** A join followed by `status = 'cancelled'` is not the same: it keeps coupons that also have paid orders.

**Time complexity:** SQLite can build an index of the list once, so the work is about `O((n + m) log m)`, plus the sort.

**Common mistakes:** leaving NULL in the list, forgetting the status filter, and filtering joined rows instead of testing for absence.
