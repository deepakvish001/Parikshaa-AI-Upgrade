## Problem

**For each outer container, add up the empty weight and the goods of everything nested inside it.**

## Understand The Problem

The containers form trees through `parent_id`, with no fixed depth. Weight sits in two places: every box has a tare, and every content line has its own weight.

> **Note:** Two different grains meet here: one row per box and many lines per box. Join them carelessly and the tare is added once per line.

## Coming Up With The Solution

**Why this example?** The first sample nests two levels deep, so adding only direct children is not enough, and it has two outer containers to keep apart.

First list every `(root_id, container_id)` pair: start with each outer container paired with itself, then keep adding the children, carrying `root_id` along.

Next reduce `contents` to **one row per container** before joining. Then each box appears once and its tare is counted once.

An empty box has no row there, so use `LEFT JOIN` and `COALESCE`, or its tare disappears.

What about the looped records? The walk starts only at outer containers. Each box has one parent, so a box in a loop can never be reached from a root, and the recursion ends without any extra guard.

## Writing The Solution

`boxes_inside` is the number of pairs minus one. `COUNT(*) - COUNT(unit_weight_g)` counts the unweighed lines.

[[code-tabs]]

The second tab stacks tare rows and goods rows with `UNION ALL` and sums them together, which also avoids multiplying.

## Testing / Reflection

Check an empty outer container, a box with three lines, a deep chain, a NULL weight, equal totals and a loop.

**Time complexity:** with `B` containers, depth `d` and `L` lines, the walk makes at most `B * d` rows; grouping lines is `O(L log L)`, and the joins use keys.

**Aggregate the many side first, then walk and join.**
