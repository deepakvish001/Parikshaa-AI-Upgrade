## Problem

Find agents who have at least one confirmed booking and **no** confirmed booking that is short of money.

## Understand The Problem

The test is per booking, not per agent. Payments come in parts, refunds are negative, and only cleared money counts. Cancelled bookings are left out of both checks.

## Coming Up With The Solution

"Every booking is paid" becomes "no booking is unpaid", which is a `NOT EXISTS`. Inside it, a correlated scalar subquery sums the cleared payments of the one booking we are looking at.

Two traps follow. First, `SUM` over no rows is NULL, not 0. `price > NULL` is unknown, so an unpaid booking would slip through. `COALESCE` fixes it. Second, "for all" is true on an empty list: an agent with no bookings has no short booking. So we add an `EXISTS`.

**Why this example?** Naveen paid one booking fully but is 1500 short on the other, so one failure is enough to drop him.

> **Note:** Comparing total collected with total price lets an overpaid booking cover an unpaid one.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Test no payments, a pending cheque, a refund, only cancelled bookings and a shortfall of 1 rupee.

**Time complexity:** indexes on `bookings(agent_id)` and `payments(booking_id)` turn every check into small lookups. Without them each subquery scans a table. The grouped version joins once and groups, which costs about O(n log n).

**For all, plus at least one: write both.**
