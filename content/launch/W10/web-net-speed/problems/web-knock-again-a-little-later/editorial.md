## Problem

**Find the times at which the helper sends its request and why it stops.**

```text
Input                    Output
2                        final 0 200 400
GET 200 5000 4 10000     final 0 3000
100 50 75 100
503 0 200 200
POST 1000 8000 5 60000
50 50 50 50 50
429:3 502 200 200 200
```

The GET sends at 0, 200 and 400 and then has a good answer. The POST waits 3000 ms because the server asked for it, and it stops at 502 since a repeat could book twice.

## Understand The Problem

- `final` does not mean success: a `404`, or a `502` to a `POST`, is final too.
- `tries` counts the first request as well.
- The percent touches only the helper's own wait, never the server's.

> **Note:** The header is `Retry-After` (RFC 9110, section 10.2.3); you can see it in the network tab of the browser tools. The RFC also lists which methods may be repeated safely (section 9.2.2). It may hold a date instead of seconds; we left that out.

## Coming Up With The Solution

### Example 1: a tired server

Base 100, cap 300, percents 100, 100, 50, 50, and the server always says 503. Waits: 100, then 200, then half of 300 (400 is cut) which is 150. The tries are at 0, 100, 300 and 450.

**Why this example?** It shows that the cap comes before the percent: half of 400 would be 200, which is a different time.

### Brute force

For each wait, begin at `base` and double it again. With 60 tries that is about 1,800 small steps a case, so it is fast enough here, only wasteful.

### Optimal

Carry the full wait along and double it after each try, never above `cap`. For each answer go through the four questions in the order of the statement. The larger of the own wait and the header's wait, in milliseconds, is added to the time.

## Writing The Solution

Read the input, call `knockAgain`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(tries) and the extra space is O(1).

Common mistake: Using `base << k`. After 31 doublings the number leaves 32 bits and becomes negative or zero, and the helper knocks without any wait.

**Wait longer each time, but let the server have the last word.**
