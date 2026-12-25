## Problem

Remove every hotel that is **beaten** by another hotel of the same city. What remains is the shortlist of real choices.

## Understand The Problem

A hotel stays if there is no better deal. Cheaper but worse rated does not beat you, and neither does a costlier but better one. Equal twins do not beat each other.

## Coming Up With The Solution

This is a question asked once per row: does a better hotel exist? A correlated `NOT EXISTS` says it directly. The subquery is tied to the outer row by `city`.

The condition has two parts. First, not worse on anything: `price <=` and score `>=`. Second, better on something: price `<` or score `>`. Without the second part a hotel would beat itself and its twins.

An unrated hotel has score 0. A plain comparison with NULL is never true, so we use `COALESCE`.

**Why this example?** Hotel 3 of Manali costs 2500 with 4.0, while hotel 2 costs 2000 with 4.2. It loses on both, so it goes. Hotel 1 is cheapest, so nothing beats it. Hotel 4 is costly, but no cheaper hotel reaches 4.8.

> **Note:** "Best price" and "best rating" alone miss the middle choices such as hotel 2.

## Writing The Solution

[[code-tabs]]

## Testing / Reflection

Check equal twins, same price with different ratings, same rating with different prices and unrated hotels.

**Time complexity:** the `NOT EXISTS` query is O(n²) in the worst case. An index on `hotels(city, price)` limits each check to cheaper hotels of the city. The window version sorts once, so it costs O(n log n).

**Not beaten means: nothing is at least as good everywhere and better somewhere.**
