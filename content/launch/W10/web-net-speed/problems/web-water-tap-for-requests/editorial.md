## Problem

**Decide for each request if the client's bucket can pay for it, and if not, how many seconds are missing.**

```text
Input      Output
1          ok
5 2 3 6    429 1
0 asha 4   ok
1 asha 2   ok
2 asha 2   never
2 ravi 5   429 3
3 ravi 6
3 asha 3
```

Asha pays 4 of 5 tokens. At second 1 she holds 5/3 and is refused; this costs her nothing, so at second 2 she holds 7/3 and can pay 2.

## Understand The Problem

- Water comes in evenly, not `r` tokens at once every `s` seconds.
- `w` is a whole number, rounded up; it is at least 1.
- The first request may already be `never`; the bucket is full after it.

> **Note:** Open the network tab of the browser tools when a site says "too many requests": the status is `429` (RFC 6585, section 4) and often a `Retry-After` header tells how long to wait. Networks use the same bucket to limit traffic.

## Coming Up With The Solution

### Example 1: a slow tap

`b = 2`, `r = 1`, `s = 3`. A request for 2 at second 0 empties the bucket. At second 2 it holds 2/3, and a request for 1 lacks 1/3: wait 1. In parts of a third: 2 parts are there, 3 are needed, 1 part comes each second.

**Why this example?** The same numbers in thirds are whole, so there is nothing to round.

### Brute force

Add the water of each second one by one. A client who comes back after 1,000,000,000 seconds then costs that many steps.

### Optimal

Store the level and the second it was measured. The time gone by times `r` is the new water, so no work is needed between requests. Measured in parts of `1/s` token all numbers are whole and stay under 2^53: at most 86,400,000,000 parts in the bucket and 10^15 parts running in.

## Writing The Solution

Make one `TapLimiter`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q) and the extra space is O(clients).

Common mistake: Adding `r / s` as a decimal number. Ten times 0.1 is not exactly 1, and a request that should pass is refused.

**Choose the unit so small that every number in the story is whole.**
