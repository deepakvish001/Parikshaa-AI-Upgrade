## Problem

**For every debit, say how much the wallet paid, how much the card paid, and what usable balance remained, spending the soonest-expiring credit first.**

## Understand The Problem

What a credit holds today depends on every earlier debit, and which credits were alive on each of those days. A running `SUM` of credits minus debits cannot see lapsed money.

> **Note:** When a step changes a whole set of balances that the next step reads, you need a recursive CTE that carries that set as state.

## Coming Up With The Solution

Credit A (100) expires on 10 November, credit B (200) later. Spend 60 on the 5th and 50 on the 20th. A's last 40 vanishes and the balance is 150, not 190. **Why this example?** It shows that the simple difference is wrong.

Number each user's debits. Carry a JSON object `credit_id -> remaining`. For one debit, a usable credit gives `MIN(rem, MAX(0, amount - ahead))`, where `ahead` is the usable money in credits earlier in the spending order. A window sum gives `ahead`.

## Writing The Solution

The second tab keeps the same state but takes from one credit per recursive step.

[[code-tabs]]

## Testing / Reflection

In the first sample, user 2 needs 80, has 50, and the card pays 30.

**Time complexity:** `O(D × C log C)` for D debits and C credits per user; recursion ends after the last debit.

**Common mistakes:** sorting plain `expires_on` (SQLite puts NULL first), `>` on the expiry day, spending a credit before `credited_on`, and ordering by `credited_on`.
