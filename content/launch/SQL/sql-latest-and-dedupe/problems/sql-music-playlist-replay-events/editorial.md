## Problem

Turn a log of playlist actions into the playlists as they stand now.

## Understand The Problem

Replaying one event at a time would need a loop. Instead, ask for each song which events can still affect the result.

**Why this example?** It has a removal, a move to the front and 2 playlists whose events are mixed.

> **Note:** The order of the list depends on 2 different times: when the song joined and when it was last moved up.

## Coming Up With The Solution

1. A `'clear'` erases history. Keep only events after the last one for that playlist.
2. A `'remove'` erases the song's history. The song is present if it has an `'add'` after its last `'remove'`.
3. The **first** such `'add'` is when it joined; later adds change nothing.
4. A `'top'` counts only if it is later than the joining time.

A song that was moved to the top sits above all songs never moved, and among moved songs the latest move is highest. A new song goes to the end, which is still behind them. So the sort is: moved first, by move time descending, then the rest by joining time.

## Writing The Solution

The first tab builds these stages. The second keeps adds that nothing later undoes and counts the songs ahead of each.

[[code-tabs]]

## Testing / Reflection

Test a repeated add, a remove of an absent song, a top before the add, a song added again after a top, and a playlist that ends empty.

**Time complexity:** grouping and sorting `N` events is `O(N log N)`.

> **Note:** Counting adds minus removes is wrong, because repeated actions change nothing.
