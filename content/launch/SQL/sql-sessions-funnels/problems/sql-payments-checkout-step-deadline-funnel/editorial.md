## Problem

**For each payment method, find what share of started checkouts can go through all four steps with no gap longer than N minutes.**

## Understand The Problem

A step can happen many times. The question is whether **some** chain of events works, so picking one time per step in advance is risky.

> **Note:** Taking the first `otp` after `details` looks reasonable and is still wrong.

## Coming Up With The Solution

With N = 10, say details is at 10:02, OTPs are at 10:05 and 10:09, and paid is at 10:18. **Why this example?** From the first OTP, payment is 13 minutes away. From the resent one it is 9 minutes, so the checkout completed. So do not keep one time per step. Keep **every** event that is reachable: an event of step k is reachable if some reachable event of step k − 1 lies at most N minutes before it.

## Writing The Solution

Start with all `start` events. Join the next step's events that fall inside the window, and use `DISTINCT` so repeats do not multiply. Do this three times. Then count over the started checkouts, so a method with no completion still shows 0. Compare whole seconds, and multiply by 100.0 to avoid integer division.

[[code-tabs]]

## Testing / Reflection

Test a gap of exactly N, a resent OTP, a restart after an abandoned try, steps out of order and a NULL method. **Time complexity:** three indexed joins; the cost grows with the number of pairs inside one checkout, about `O(N log N)` when retries are few.
