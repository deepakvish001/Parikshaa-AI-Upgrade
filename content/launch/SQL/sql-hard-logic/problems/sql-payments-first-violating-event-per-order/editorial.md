## Problem

**Replay each order's successful captures and refunds in time order and report the first event that breaks a rule.**

## Understand The Problem

The rules talk about the past of each event: was there a capture, how much has been given back. That is running state.

- Failed events and `auth` never happened as far as money goes.
- Equal times are settled by `event_id`.
- A NULL refund is a full refund, so `SUM` must not skip it.

> **Note:** A data hunt reports **where it first went wrong**. Later rows of a broken order are consequences, not causes.

## Coming Up With The Solution

**Why this example?** Order 602 in the second sample goes over at its second refund, not its first and not its last. Totals can say the order is bad but not which event did it.

One window counts captures and remembers the captured amount at every row. A second window adds refunds, using the captured amount for NULL ones. It needs a separate step because one window cannot read another in the same `SELECT`. Before the first violation there is at most one capture, so `MAX` is that amount.

A `CASE` names the violation, and `ROW_NUMBER` keeps the first named row of each order.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Check the same second, a refund of exactly the captured amount and one paisa more, a failed capture, a NULL refund and ids that run against time.

**Time complexity:** sorting by order, time and id is `O(n log n)` for `n` events, and each window then makes one pass. The second solution sums earlier refunds for every refund, which is quadratic inside one order.

Common mistakes: grouping totals, keeping failed rows, the default `RANGE` frame and `>=` instead of `>`.
