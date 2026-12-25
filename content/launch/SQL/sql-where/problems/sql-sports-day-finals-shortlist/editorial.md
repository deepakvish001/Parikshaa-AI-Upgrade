## Problem

**Shortlist entries from three events, leaving out two houses, where the athlete won the heat or scored 80 or more.**

## Understand The Problem

There are three rules and all must hold. Only the third one offers a choice inside it.

> **Note:** SQL applies `NOT` first, then `AND`, then `OR`. Put brackets round every `OR` that sits next to an `AND`.

## Coming Up With The Solution

A list of allowed values is what `IN` is for, and a list of banned values is `NOT IN`. They are shorter than a chain of comparisons and harder to get wrong.

For two banned houses with `<>`, the joiner must be `AND`. Writing `house <> 'Yellow' OR house <> 'Black'` is true for every row, because no house equals both.

The third rule is `(heat_place = 1 OR points >= 80)`.

**Why this example?** A Shot Put athlete with 95 points appears if the brackets are missing, because `OR points >= 80` then stands on its own.

## Writing The Solution

The second tab writes the same logic with plain comparisons.

[[code-tabs]]

## Testing / Reflection

On the first sample, Aman passes by winning and Banu by points. Chetan, Dev and Ela each break one rule.

**Time complexity:** every row is tested once, so `O(n)`; the primary key already gives the `entry_id` order, otherwise sorting costs `O(k log k)` for `k` results.

**Common mistakes:** no brackets round the `OR`, `> 80` instead of `>= 80`, and excluding only one of the two houses.

**Each rule is one piece; brackets keep a piece together.**
