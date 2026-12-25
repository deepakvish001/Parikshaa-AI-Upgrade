## Problem

**Move every payout date to the same day of the next month, and stop at that month's last day when the day does not exist there.**

## Understand The Problem

Most dates are easy: 12 April becomes 12 May. The trouble is at the end of months, because months have 28, 29, 30 or 31 days.

- 31 March must give 30 April.
- 29, 30 and 31 January give the end of February, which depends on the year.
- December rolls into January of the next year.

> **Note:** SQLite does not clamp. `date('2027-01-31', '+1 month')` builds "31 February" and carries the extra days forward to `'2027-03-03'`.

**Why this example?** A payout on the 31st before a short month is the only kind of row that separates a correct query from a hopeful one.

## Coming Up With The Solution

Fixed offsets fail: 30 days is not a month. Capping the day at 28 moves honest dates such as 30 April.

Look at what `'+1 month'` gives. When the day exists, it is exactly right. When it does not, the result lands later, in the month after. The end of the intended month is earlier than that wrong result, and never earlier than a correct one. So the answer is always **the smaller of the two**.

The end of the next month is built in steps: go to the start of this month, add two months, step back one day. Leap years are handled by the calendar, with no rule of your own.

Another way: add the month, and if the day number changed, you overflowed.

## Writing The Solution

With two arguments, `MIN` is not an aggregate; it returns the smaller value in the same row. ISO text compares in date order.

[[code-tabs]]

## Testing / Reflection

Test January 2027, January 2028 and December.

**Time complexity:** one scan of `N` loans and a sort, `O(N log N)`.

**Takeaway:** never trust month arithmetic until you have tried the 31st.
