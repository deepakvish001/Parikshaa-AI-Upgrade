## Problem

**For each question, find the first night on which both parcels stand on their target shelves.**

```text
Input       Output
5 3         5
2 3 1 5 4   3
1 3 4 5     -1
1 1 4 5
1 4 4 5
```

The cycles have 3 and 2 shelves. Night 5 gives remainder 2 by 3 and remainder 1 by 2, which is what the first question needs.

## Understand The Problem

- A question names two starting shelves and two targets.
- A target outside the parcel's cycle means `-1`.
- Night 0 counts.

> **Note:** One parcel visits a fixed shelf of its cycle once in every `len` nights.

## Coming Up With The Solution

### Example 1: two cycles of 4 and 6 shelves

The first parcel is on its target on nights 2, 6, 10, 14, and so on. The second is on its target on nights 4, 10, 16. Night 10 is the first in both lists. If the second list were 3, 9, 15, it would hold only odd nights and the first only even ones, so there would be no answer.

**Why this example?** The lengths share the factor 2, which decides whether the two lists ever meet.

### Brute force

Move both parcels night by night. Two long cycles repeat together only after up to about 600 million nights, and there are 20000 questions.

### Optimal

Walk every cycle once and store each shelf's cycle and position. A parcel starting at `a` is on `x` after `d1 = (place[x] - place[a]) mod len1` nights and then every `len1` nights. So `t = d1 + len1·k` and we need `t mod len2 = d2`. That is `len1·k ≡ d2 - d1 (mod len2)`. Let `g = gcd(len1, len2)`. If `g` does not divide the right side, the answer is `-1`. Otherwise divide everything by `g`, and multiply by the inverse of `len1/g`, which the extended Euclid algorithm gives. The smallest `k` in `0..len2/g - 1` gives the smallest night.

## Writing The Solution

Read the input, call `meetingNights`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-parcels-on-targets-togethe-run]]

The time complexity is O(n + q log n) and the extra space is O(n).

Common mistake: using the inverse without first dividing by the gcd, or thinking that shared factors always mean no answer.

**A cycle turns a question about time into a remainder.**
