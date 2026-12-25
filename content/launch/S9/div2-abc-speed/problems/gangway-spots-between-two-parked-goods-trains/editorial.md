## Problem

**Find the distances where both trains have a joint, and the longest walk between neighbouring points.**

```text
Input     Output
4 4       2 6
2 3 3 4
2 4 2 1
```

A has joints at 2, 5 and 8, and B at 2, 6 and 8. The common ones are 2 and 8. The walks are 0 to 2 and 2 to 8, so the longest is 6.

## Understand The Problem

- A joint is at the sum of the lengths before it.
- A train with `k` wagons has `k - 1` joints.
- The wall is a starting point, not a spot.

> **Note:** The wagon numbers at a spot can be very different in the two trains.

## Coming Up With The Solution

### Example 1: a late first spot

Take A as 1, 1, 4 and B as 2, 3. A reaches 1, then 2, and B is at 2. Both are joints, so 2 is a spot. Now A is at 6, which is its far end, so we stop. The answer is one spot and a walk of 2.

**Why this example?** It shows both an early mismatch and the stop at a far end.

### Brute force

Build both lists of joints and search each joint of A in B one by one. With 50000 wagons each that is billions of comparisons.

### Optimal

Joint distances grow along a train. Keep `left` and `right`, the distance reached in each train. If one is smaller, its joint cannot match anything later in the other train, so move it forward. If they are equal, record a spot, update the longest walk from the last spot and move both. Stop when either train is on its last wagon.

## Writing The Solution

Read the input, call `gangwaySpots`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:gangway-spots-between-two-park-run]]

The time complexity is O(n + m) and the extra space is O(1).

Common mistake: letting the loop run onto the last wagon. Then the far end of a train is counted as a joint.

**Two growing sequences can be matched by always moving the smaller one.**
