## Problem

**Recompute every balance from the amounts, then report the first row per account where the stored number disagrees.**

## Understand The Problem

The stored column is the suspect, so it cannot be an input. The truth is the opening balance plus all amounts up to this row, in time order.

> **Note:** `NULL <> 500` is not true, it is unknown. A missing balance needs `IS NOT`.

## Coming Up With The Solution

**Why this example?** Bilal's first row is right and his second is off by 100, so the answer is a particular row, not just an account name.

The tempting check is "previous stored balance plus amount equals this stored balance". It looks local and cheap, but once a row is wrong it judges the next rows against a wrong base. A balance that stays shifted then looks healthy, and a single typo looks like two bad rows.

A correlated subquery that adds all earlier amounts is correct, but reads the history again for every row. A window sum reads it once.

## Writing The Solution

`checked` builds the expected balance. `bad` keeps only disagreeing rows, numbering them and counting them per account. The outer query takes number 1.

[[code-tabs]]

The order needs `entry_id` after `posted_at`, or two entries at the same instant share one running total.

## Testing / Reflection

Try a NULL balance, two entries at one instant, a late-synced row with a bigger id, a wrong row followed by right ones, and a clean account.

**Time complexity:** one sort of `n` rows for the window, `O(n log n)`; the correlated version is `O(n·k)` for `k` rows per account.

**When you audit a column, rebuild it from the source and never from itself.**
