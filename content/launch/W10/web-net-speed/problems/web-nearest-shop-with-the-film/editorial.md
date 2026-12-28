## Problem

**Which shop answers each request, does it have the song, and how long does it take?**

```text
Input     Output
2 2 2 6   0 miss 220
20 50     0 hit 20
60 30     1 miss 130
200 100   1 hit 50
get 0 7   1 miss 150
get 0 7
get 1 7
close 0
get 0 7
get 0 8
```

Town 1 pays 130 ms for a song that shop 0 has already, because each shop fetches for itself.

## Understand The Problem

- The shop is chosen before anyone looks for the song.
- A hit also makes a song "just asked for".
- Closing a shop stops its requests and leaves its songs alone.

> **Note:** In the browser tools, tab Network, many sites show headers such as `Age` or `X-Cache` that tell whether a nearby server had the file. The name `X-Cache` is a habit, not a standard.

## Coming Up With The Solution

### Example 1: a shelf for two songs

One shop, `room` 2, delay 10, origin 90. Songs 5, 6, 5, 8, 6 are asked for. 5 and 6 are fetched: 100 each. 5 is a hit: 10. Song 8 needs room, and 6 was asked for before the second 5, so 6 goes: 100. Song 6 is fetched again: 100.

**Why this example?** Throwing away the song that came first would remove 5 and make the last request a hit.

### Brute force

Searching up to 30000 songs at each of 30000 misses is 900 million steps.

### Optimal

Look through the shops once for each request, at most 20 steps. Give each shop a `Map`. On a hit delete the song, on a miss with full room delete the first key. Then put the song in, which places it at the end.

## Writing The Solution

Make one `Shops`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · s) and the extra space is O(s · room).

Common mistake: Calling `set` on a hit without `delete` before it. The value changes, but the key stays at its old place.

**Move each song to the end when it is asked for, and the front is the one to leave.**
