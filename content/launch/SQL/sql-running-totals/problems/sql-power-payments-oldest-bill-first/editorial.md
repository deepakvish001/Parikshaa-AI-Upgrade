## Problem

Spread each meter's money over its bills, oldest first, and show what is paid, what is due and when each bill was cleared.

## Understand The Problem

Payments carry no bill number. Only the order of bills and the total money matter for `paid`.

> **Note:** Never join `bills` straight to `payments` and add up. Every bill repeats once per payment, and the totals grow.

## Coming Up With The Solution

**Why this example?** Bills of 500, 700, 400 and 800 rupees of money. The first bill is full, the second is part paid and the third gets nothing.

Put the bills end to end. A running total `owed_upto` tells where each bill ends, so it starts at `owed_upto - amount`. The money available for this bill is the total paid minus that start. It may be negative, which means 0, or more than the bill, which means `amount`. So clip it with `MIN` and then `MAX`.

A meter with no payment needs `LEFT JOIN` and `COALESCE`.

For `cleared_on`, keep a running total of payments too. The first payment where it reaches `owed_upto` covered the last rupee. No such payment gives NULL.

The other way gives every payment its own stretch of rupees and adds the overlap with each bill.

## Writing The Solution

The first tab compares running totals; the second overlaps stretches.

[[code-tabs]]

Order bills by `bill_month`, never by `bill_id`.

## Testing / Reflection

Try an advance, no payment and an exact payment.

**Time complexity:** sorting is `O(N log N)`. The lookup of `cleared_on` can scan a meter's payments for every bill, so long histories cost more.

**Takeaway:** turn a queue of amounts into positions on a number line.
