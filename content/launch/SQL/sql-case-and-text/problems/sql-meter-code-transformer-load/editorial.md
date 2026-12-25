## Problem

Add up meters and units per transformer, when the town and the transformer exist only as parts of `meter_code`.

## Understand The Problem

The code has two dashes: `town-transformer-serial`. Lengths vary, so we cannot cut at fixed positions. We must **find** each dash. A transformer is identified by the pair (town, transformer), because the label `T1` repeats across towns. Unread meters have `units` = NULL: they still count as meters but add nothing.

## Coming Up With The Solution

1. `'GOA-T1-7'` and `'NASHIK-T104-2210'`. **Why this example?** The dashes sit at very different positions, so any fixed `substr(meter_code, 1, 4)` is wrong.
2. `T07` in PUNE and `T07` in AGRA. **Why this example?** Grouping by the label alone would merge two real transformers.
3. A transformer whose meters are all unread. **Why this example?** `SUM` gives NULL there, but we must print `0`.

`instr(text, '-')` returns the position of the first dash. Everything before it is the town. Take what comes after as `rest`, and apply the same trick again: the text before the dash in `rest` is the transformer.

> **Note:** `instr` only finds the first match. To reach the second dash, cut the string first and search the shorter piece.

## Writing The Solution

The first CTE peels off the town, the second peels off the transformer, and the final query groups by both. `COUNT(*)` counts every meter, and `COALESCE(SUM(units), 0)` handles the all-unread case. Another way is to turn the code into a JSON array with `replace` and read items by index; it is neat when there are many parts, but it assumes the parts contain no quotes.

[[code-tabs]]

## Testing / Reflection

On the first sample the codes split into (PUNE, T01) twice, (PUNE, T02) once and (AGRA, T03) once, giving 200, 300 and 150 units.

**Time complexity:** one scan to split (`O(N)`), then grouping and sorting (`O(N log N)`). The computed parts cannot use an ordinary index on `meter_code`, so real systems often store them as separate columns.

**Common mistakes:** fixed positions, grouping by the transformer label only, and `COUNT(units)` when every meter should be counted.
