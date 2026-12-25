## Problem

**Find loads that are heavier than the limit of the vehicle the rider had that day.**

## Understand The Problem

A load knows its rider and date, but not its vehicle. The vehicle sits in `roster`, and one roster row is identified by **two columns together**: `rider_id` and `work_date`.

## Coming Up With The Solution

**The key idea: when the key has two columns, the join condition needs both.**

A small case: Asha had a 20 kg scooter on Monday and a 120 kg van on Tuesday. She carries 50 kg on Tuesday. **Why this example?** If we match on rider only, the load also pairs with Monday's scooter and looks overweight. If we match on date only, it pairs with other riders' vehicles.

> **Note:** Before writing a join, ask what makes one row of the other table unique. Every column of that answer goes into `ON`.

## Writing The Solution

Start from `loads`, join `roster` on both columns, then `vehicles` for the limit and `riders` for the name. Keep `weight_kg > max_kg`. An inner join already drops loads with no roster row or a NULL vehicle. The second tab writes the two-column match as a row value.

[[code-tabs]]

## Testing / Reflection

In the sample, load 1 is 30 kg on a 20 kg scooter, so the excess is 10. Load 2 is within its limit. Load 3 is 20 kg over.

**Time complexity:** each load finds its roster row through the primary key index, so joins cost `O(L log S)` for `L` loads and `S` roster rows. Sorting the `K` results costs `O(K log K)`.

> **Note:** A load exactly at the limit is allowed, so the test is `>`.

**Common mistakes:** matching only the rider (rows multiply across days), matching only the date, and using `>=`.
