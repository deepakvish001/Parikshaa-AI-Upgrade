## Problem

**Return the requests that no live booking in the same theatre and day overlaps.**

## Understand The Problem

Clashing is easy to define and being free is its opposite. So we search for a clash and keep requests where the search finds nothing.

> **Note:** Two ranges overlap exactly when `a.start < b.end` and `b.start < a.end`. This single test covers every shape.

## Coming Up With The Solution

1. A booking `10:00` to `10:30` and a request `09:00` to `12:00`. **Why this example?** The request starts in free time but swallows the booking.
2. A request starting exactly when a booking ends. **Why this example?** It decides between `<` and `<=`.
3. A booking with NULL `status`. **Why this example?** `NULL <> 'cancelled'` is unknown, so the booking would be ignored. `IS NOT` treats NULL as a normal value.

Times written as `'HH:MM'` with 2 digits compare correctly as text.

## Writing The Solution

The first query uses `NOT EXISTS`. The second writes the same idea as an anti join.

[[code-tabs]]

## Testing / Reflection

In the sample, request 1 meets booking 1 and is dropped. Request 3 meets only a cancelled booking, so it stays.

The time complexity with an index on `(theatre, op_date, starts)` is about `O(R log B)` plus the bookings of that day; without it, up to `O(R·B)` for `R` requests and `B` bookings.

**Common mistakes:** `<=` at the edges; testing only the request's start; `<>` on a column with NULL.

**Follow-up:** if the theatre needs cleaning time between operations, widen each booking with the `time` function before the overlap test.
