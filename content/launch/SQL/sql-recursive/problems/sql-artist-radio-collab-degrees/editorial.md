## Problem

**From one seed artist, find everyone within `max_degree` collaboration steps, at their shortest distance, with the number of bridges.**

## Understand The Problem

No table says who works with whom. A collaboration is two credits on the same released track.

> **Note:** Build the edge list first and make it clean: released tracks only, no artist paired with themself, each pair once. Every later mistake is easier to see.

## Coming Up With The Solution

**Why this example?** The first sample has two routes to one artist (two bridges), and an artist one step too far.

Self-join `credits` on `track_id` with different artists, and keep `DISTINCT` pairs: two shared songs, or two roles on one song, must not make two edges.

Then walk from the seed, adding 1 to `degree` at each step. Collaboration runs both ways, so the walk can bounce back and forth for ever. The limit `degree < max_degree` stops it, and `MIN(degree)` picks the real degree. Without the minimum an artist appears once per route length.

`bridges` joins each artist to their edges again and keeps only neighbours exactly one degree closer.

## Writing The Solution

The edge list is already symmetric, because the self-join produces both (A, B) and (B, A).

[[code-tabs]]

The second tab carries a path string so a route never repeats an artist. It works, but lists every route, so it is only safe for a small `max_degree`.

## Testing / Reflection

Check an unreleased track, a pair with two songs, a double role, `max_degree` 0, a seed with no tracks and an empty seed.

**Time complexity:** building pairs costs the sum of (credits per track) squared; the walk keeps at most `V * max_degree` rows and follows each one's edges, about `O(max_degree * E)`.

**Shortest degree needs both a stopping rule and a `MIN`.**
