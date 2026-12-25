## Problem

**Answer questions about rack counts while groups add to every rack and checks empty them all.**

```text
Input   Output
3 5     3
1 2     5
1 2
2
4 2
5
```

Rack 2 first gets two single bags and then one group bag, so it holds 3. The room has 2 single bags and 1 group bag on each of 3 racks, so 5. A later police check would empty everything.

## Understand The Problem

- A group line changes all `m` racks at once.
- A check removes both single bags and group bags.
- The room total can pass 2^31, so keep it in 64 bits.

> **Note:** Doing each line rack by rack is correct but costs up to 2·10^10 steps.

## Coming Up With The Solution

### Example 1: a rack with old bags

Take 2 racks. Put a bag on rack 1, then a check, then a group, then ask rack 1. The check raises the check number to 1. Rack 1 still stores 1 bag with stamp 0, which is old, so it counts as 0. The group number is 1. The answer is 1.

**Why this example?** The old value is still in the array, and only the stamp says that it must be ignored.

### Brute force

Keep an array of `m` counts and loop over it for every group, check and total. With 10^5 such lines this is far too slow.

### Optimal

Keep `groups`, the group bags on each rack since the last check, and `singles`, the single bags since then. A check adds 1 to `checks` and sets both to 0. Each rack stores its own count and the `checks` value when it was written. A rack's answer is its own count, if the stamp is current, plus `groups`. The room total is `singles + groups · m`.

## Writing The Solution

Read the input, call `cloakRoom`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cloak-room-night-clearance-rac-run]]

The time complexity is O(m + q) and the extra space is O(m).

Common mistake: resetting one of the counters at a check and forgetting another. List every variable that belongs to the room.

**When everything must be reset, change the meaning of the old data instead of rewriting it.**
