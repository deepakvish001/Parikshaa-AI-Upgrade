## Problem

**Count the pairs of radios whose code XOR is at most both of their strengths.**

```text
Input     Output
4         3
1 4 6 3
7 5 2 6
```

The linked pairs are radios 1 and 2, 1 and 4, and 2 and 3. The other three pairs have a gap above the weaker strength.

## Understand The Problem

- The gap is the XOR of the two codes.
- Both strengths must be at least the gap, so only the smaller one matters.
- A gap equal to the strength is allowed.

> **Note:** A condition with a minimum of two values becomes easy when you process the items in sorted order of that value.

## Coming Up With The Solution

### Example 1: three radios with different strengths

Take codes 2, 3 and 6 with strengths 9, 1 and 4. In order of strength we have code 2, code 6, code 3. Code 2 finds nothing. Code 6 has gap 4 with code 2, and its strength is 4, so one link. Code 3 has strength 1: gap with 2 is 1, a link, and gap with 6 is 5, not a link. The answer is 2.

**Why this example?** It shows that each pair is judged by the weaker radio, at the time that radio is added.

### Brute force

Test all pairs, about 1.8 billion for 60000 radios.

### Optimal

Sort the radios from the strongest to the weakest. When a radio comes, every earlier one is at least as strong, so the pair works exactly when the gap is at most the current strength. Keep the earlier codes in a tree of bit prefixes where each node stores how many codes pass through it. To count codes with `code XOR other ≤ limit`, walk from the top bit. If the limit bit is 1, all codes that make a 0 in the gap here are surely smaller, so add that whole node and follow the other child. If the limit bit is 0, follow the child that makes a 0. At the end add the codes that give exactly the limit. Then insert the code. Since codes are below 2^20, the tree fits in one array.

## Writing The Solution

Read the input, call `countLinks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:ambulance-radios-within-both-r-run]]

The time complexity is O(20 · n + n log n) and the extra space is O(2^21).

Common mistake: sorting from weak to strong, which checks the larger strength.

**Sort by the limit that is the minimum, then ask one-sided questions.**
