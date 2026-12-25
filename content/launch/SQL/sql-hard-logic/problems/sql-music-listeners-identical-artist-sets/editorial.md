## Problem

**Report every pair of listeners whose counting plays cover exactly the same artists.**

## Understand The Problem

This is set equality, a cousin of relational division. Sets ignore order and repeats, so plays must first become one row per `(listener_id, artist_id)`.

- Short plays and NULL artists are removed before anything else.
- A listener left with nothing disappears, which is what we want.

> **Note:** Remove repeats **before** the self-join. Three plays on one side and four on the other make twelve rows for one artist.

## Coming Up With The Solution

**Why this example?** The second sample has a repeat, a listener with part of the set and one with an extra artist. Each breaks a different shortcut.

Two sets `A` and `B` are equal when `|A| = |B|` and the overlap is that same size. The self-join on `artist_id` gives one row per shared artist, so `COUNT(*)` is the overlap. A window adds each set's size to its rows, and `b.total = a.total` throws away hopeless pairs inside the join.

A second idea turns each set into one sorted text and joins equal texts. In SQLite the order inside `group_concat` must be forced, here with a window.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Check repeats, a subset, two different sets with equal id sums, a play of exactly 30000 and listeners with nothing left.

**Time complexity:** making the list distinct is `O(n log n)` for `n` plays. The join produces one row per pair per shared artist, at worst `O(u^2 * k)` for `u` listeners and `k` artists, then groups them. The signature version sorts once and joins equal texts, which is cheaper when popular artists are shared by almost everyone.

Common mistakes: testing only one direction, comparing counts or sums, and counting raw plays.
