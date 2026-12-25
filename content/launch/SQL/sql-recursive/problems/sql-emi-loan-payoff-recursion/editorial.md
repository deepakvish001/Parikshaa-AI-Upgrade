## Problem

**Run each loan month by month until the balance is zero, then report its length, interest, last instalment and closing date.**

## Understand The Problem

Each month depends on the month before, and the number of months is not known in advance. That is a job for recursion, one row per loan per month.

> **Note:** Keep money in integer paise. Half-up rounding is `(balance * rate + 5000) / 10000`, with no floating point at all.

## Coming Up With The Solution

**Why this example?** The first sample has a small last instalment and a loan with no interest, so you see that the last payment is rarely a full EMI.

The anchor is month 0 with the principal. Each step computes interest, pays `MIN(emi, balance + interest)` and keeps the new balance. It stops when the balance is 0.

The danger is a loan whose EMI only covers the interest: the balance never falls and the query never ends. Leave such loans out of the anchor, then bring them back with a `LEFT JOIN` so they appear with NULLs.

Dates are the other trap. SQLite turns 31 January plus one month into early March. Go to the **start** of the target month, then take the smaller of "start plus day minus one" and "last day of that month". Never add months to an already shortened date.

## Writing The Solution

`summary` folds the schedule: months is the largest month number, interest is summed, and the last payment is on the row with balance 0.

[[code-tabs]]

The second tab carries running totals inside the recursion and reads the finishing row.

## Testing / Reflection

Check EMI equal to the first interest, a principal of 0, a month end start, a leap year, and a half paisa.

**Time complexity:** the recursion makes one row per loan per month, `R` rows, so it is `O(R)` plus `O(R log R)` for grouping.

**A recursive query needs a proof that it ends; here the proof is that the balance falls every month.**
