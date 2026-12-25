## Problem

**Find the artists who hold at least 10 percent of all counted plays.**

## Understand The Problem

A play under 30 seconds is a skip. It adds nothing to an artist and nothing to the total. Artists are identified by `artist_id`, because names can repeat.

> **Note:** A share is only meaningful when the top and the bottom of the fraction follow the same rules.

## Coming Up With The Solution

Say the counted plays are 17, 2 and 1. **Why this example?** The middle artist has exactly 10 percent and must stay, the last has 5 and must go.

Now add 50 skips to the data. If the total is taken from the raw `plays` table it becomes 70, and the artist with 2 plays falls off the list although nothing about real listening changed.

So we build the total **from the step we already have**:

1. `artist_plays`: counted plays per artist.
2. `overall`: one row, the sum of step 1.
3. Join that row to every artist, filter, compute the share.

The skip rule is written in one place and both numbers obey it.

## Writing The Solution

For the boundary, compare whole numbers: `plays * 10 >= total`. For the printed share use `100.0`, otherwise SQLite divides integers and cuts the decimals.

[[code-tabs]]

## Testing / Reflection

With three equal artists each share prints as 33.3, and the tie is broken by `artist_id`. If every play is a skip, step 1 is empty and no rows come out. **Time complexity:** two joins and one grouping, `O(N log N)` for `N` plays; summing the grouped step again is linear in the number of artists.
