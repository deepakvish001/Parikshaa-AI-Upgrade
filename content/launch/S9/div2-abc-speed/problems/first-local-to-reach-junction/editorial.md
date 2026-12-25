## Problem

**Find the earliest arrival at the junction and the service that gives it.**

```text
Input      Output
4 20       45 2
5 12 30
25 10 20
0 20 40
2 25 35
```

At minute 20, service 1 next leaves at 29, service 2 at 25, service 3 at 20 and service 4 at 27. With the ride times they arrive at 59, 45, 60 and 62. Service 2 is first.

## Understand The Problem

- `f` is the first departure, `p` the time between two trains, `r` the ride.
- A train leaving at minute `t` can still be boarded.
- On equal arrivals the smaller service number wins.

> **Note:** Before minute `f` a service has no train at all, so the rounding formula must not be used there.

## Coming Up With The Solution

### Example 1: a train leaving right now

You come at minute 30. A service starts at 6 and runs every 8 minutes: 6, 14, 22, 30. The train at 30 is still there. With a ride of 10 you arrive at 40.

**Why this example?** The gap `t - f` is an exact multiple of `p`, the case where rounding mistakes show.

### Brute force

Step through the trains of a service one at a time until one is not before `t`. With `p = 1` and `t` a billion, that is a billion steps for each service.

### Optimal

For each service, if `t <= f` you take the train at `f`. Otherwise you need `(t - f + p - 1) // p` periods, so the departure is `f` plus that many times `p`. Add `r`. Keep the smallest arrival and change it only when a new one is strictly smaller. Use 64-bit numbers, because the arrival can be near 3 billion.

## Writing The Solution

Read the input, call `firstArrival`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:first-local-to-reach-junction-run]]

The time complexity is O(m) and the extra space is O(m).

Common mistake: choosing the train that leaves first, not the one that arrives first.

**Jump to the next departure by division, then compare what really matters.**
