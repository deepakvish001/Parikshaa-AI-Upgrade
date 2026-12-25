## Problem

**Report how many learners reached each onboarding step in order, and how many stopped there.**

## Understand The Problem

Having all four events is not enough: they must happen in order, inside one session. But noise and repeats in between are fine, so you cannot demand neighbouring rows either.

> **Note:** Comparing the first time of each step is wrong. A `pick_goal` before `signup` would hide a perfectly good one after it.

## Coming Up With The Solution

Take the events `pick_goal`, `signup`, `pick_goal`, `first_lesson`. **Why this example?** The first `pick_goal` is too early and must be skipped, yet the learner still reaches step 3. The rule is "the first step k **after** the step k − 1 I already have".

So:

1. Number each learner's events and cut them into sessions.
2. `s1` is the first `signup` per session.
3. `s2` is the first `pick_goal` with a larger row number than `s1`, and so on.
4. The deepest step is the maximum per learner over all sessions.

Taking the earliest match each time is safe, because it leaves the most room for later steps.

## Writing The Solution

Count against a fixed list of four steps with a LEFT JOIN, so a step nobody reached still shows 0.

[[code-tabs]]

The second approach carries the four positions forward with window `MIN`, without joins.

## Testing / Reflection

Check a gap of exactly 30 minutes, two events in one second, a restart that gets further and an empty table. **Time complexity:** sorting is `O(N log N)` for `N` events; each step join looks up one row per learner and session.
