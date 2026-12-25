## Problem

**Split every rider's shift time by the number of orders in the bag, and report the highest number held.**

## Understand The Problem

Two kinds of intervals, shifts and orders, cross each other. Adding order durations counts stacked minutes twice, and ignores breaks.

> **Note:** The state of a rider changes only when a shift starts or ends, or an order is picked or dropped.

## Coming Up With The Solution

**Why this example?** An order picked at 10:50 in a morning shift and dropped at 15:20 counts in both shifts but not in the break between them.

Cut the timeline at every change. Write four kinds of events, each with two numbers: the change in duty and the change in bag. Running sums give the state after each event, and `LEAD` gives when that state ends. A slice then has a length, a duty flag and an order count.

Keep slices with duty above zero and positive length, then total them by count. Zero-length slices come from events in the same minute; dropping them means the order among ties cannot change the answer, including the peak.

## Writing The Solution

First attach to each order the shift it was picked in, to fill a missing drop time. Use one named window so both sums and `LEAD` see the same order, and `LEFT JOIN` from `riders`. The second tab builds distinct cut points and counts orders covering each slice.

[[code-tabs]]

## Testing / Reflection

For R1 in sample 1 the slices are 10, 20, 10, 20 and 60 minutes with 0, 1, 2, 1 and 0 orders: 70 idle, 40 single, 10 stacked, peak 2.

**Time complexity:** `E` events need one sort, `O(E log E)`. The cut-point method scans a rider's orders for every slice, which is slower for busy riders.
