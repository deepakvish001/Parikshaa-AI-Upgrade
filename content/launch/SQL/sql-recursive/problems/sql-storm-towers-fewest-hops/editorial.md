## Problem

**Find, for every tower, the fewest working links to any gateway, and keep the cut-off towers in the list.**

## Understand The Problem

The map is a graph, not a tree. Links work both ways, loops are normal, and only `'up'` links count.

> **Note:** In a graph walk, say out loud why it stops. A loop such as 2, 3, 4, 2 offers new rows for ever unless something limits it.

## Coming Up With The Solution

**Why this example?** The first sample has a loop, a broken link and a tower beyond it, so it shows both the shortest route and a cut-off tower.

First make every link point both ways: two `SELECT`s joined by `UNION`. Then start at **all gateways at once** with hops 0 and step along edges, adding 1. A tower may be reached in several ways, so take `MIN(hops)`.

How does it stop? A shortest route never visits a tower twice, so it has fewer links than there are towers. Bound `hops` by the tower count, and use `UNION` so the same (tower, hops) pair is kept once.

A string of visited towers also stops loops, but it lists every simple path, which explodes in a well connected mesh.

## Writing The Solution

The final `LEFT JOIN` from `towers` keeps cut-off towers with NULL hops. `ORDER BY b.hops IS NULL` puts them last.

[[code-tabs]]

The second tab walks from every tower outward and then looks for gateways: correct, but much more work.

## Testing / Reflection

Check a map with no gateway, a long chain, a link stored "backwards", a NULL status, and two gateways.

**Time complexity:** with `V` towers and `E` links the walk keeps at most `V * V` pairs and scans edges for each, so it is `O(V * E)`; grouping is small beside that.

**In a graph, both the direction of edges and the stopping rule are your job.**
