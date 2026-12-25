## Problem

**Join groups of junctions with new tracks under the port limits, and report the fewest groups.**

```text
Input         Output
6 2           2
1 0 1 0 2 0
1 2
3 4
```

Three groups have ports, 4 in total, so two merges are possible. Four groups minus two merges leaves 2.

## Understand The Problem

- A track inside a group changes nothing, so only tracks between groups matter.
- A group acts as one unit with the sum of its ports.
- A group with sum 0 is out of reach for ever.

> **Note:** Both limits matter: the number of groups that can take part and the number of ports.

## Coming Up With The Solution

### Example 1: too few ports

Take 5 lonely junctions with ports 2, 1, 1, 1, 1. Here p = 5 and S = 6, so there are min(4, 3) = 3 merges and 2 groups remain. With ports 1, 1, 1, 1, 1 only 2 merges are possible, leaving 3.

**Why this example?** One extra port changes the answer, which the formula p - 1 cannot see.

### Brute force

Try every new track between two groups, and repeat. It works for six junctions and is the right partner for a stress test with a random generator.

### Optimal

Build the groups with a union-find. Add the ports at each root. Let p count the roots with ports and S their total. Each merge spends 2 ports, and at most p - 1 merges join p groups. Both can be reached: always join a group with the most ports to one with few, keeping the big group alive.

## Writing The Solution

Read the input, call `fewestGroups`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:spare-switch-ports-join-yards-run]]

The time complexity is O((n + m) α(n)) and the extra space is O(n).

Common mistake: using the number of all groups instead of the groups that have a port.

**Under degree budgets, a forest is limited both by its nodes and by half its total budget.**
