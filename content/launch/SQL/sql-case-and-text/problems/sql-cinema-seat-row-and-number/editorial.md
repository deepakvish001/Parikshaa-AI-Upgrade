## Problem

**Split each seat code into row letters and seat number, and list the seats in walking order.**

## Understand The Problem

`'AA-12'` must give row `AA` and seat 12. Standing tickets have no seat and are left out.

> **Note:** Never cut at a fixed position when a part can change its length. Cut at the separator.

- `seat_no` is a number.
- Sort by row, then seat, then `ticket_id`.

## Coming Up With The Solution

1. `'B-1'` and `'AA-4'`. **Why this example?** The hyphen is at a different position in each.
2. Seats `E-2` and `E-10`. **Why this example?** As text, `'10'` comes before `'2'`.

`instr(seat_code, '-')` returns the position of the hyphen, say `p`. The row is the first `p - 1` characters: `substr(seat_code, 1, p - 1)`. The seat is everything from `p + 1`. `CAST(... AS INTEGER)` makes it a real number, so sorting works.

A tempting wrong turn is `ORDER BY seat_code`: it looks perfectly sorted until a row reaches seat 10, and then the usher walks the wrong way.

## Writing The Solution

The first tab cuts at the hyphen. The second uses a different idea: `rtrim` and `ltrim` with a set of characters peel off one side and keep the other.

[[code-tabs]]

## Testing / Reflection

In the first sample, ticket 2 gives (`A`, 11), and row `C` lists seat 10 before seat 14.

**Time complexity:** one scan with constant string work per ticket, then a sort, `O(N log N)`. No index helps, because both sort keys are computed.

**Cut at the separator, then give each piece its proper type.**
