## Problem

**At which router does each packet end, and why?**

```text
Input              Output
3 4                2 delivered
2                  2 no route
10.5.0.0/16 2      3 hop limit
10.0.0.0/8 3       3 delivered
1
10.5.1.0/24 here
2
10.9.0.0/16 here
10.0.0.0/8 1
1 10.5.1.20 5
1 10.5.2.20 5
1 10.7.0.1 4
3 10.9.4.4 2
```

The third packet meets two tables that point at each other. Its limit 4 is used up after four routers, so it ends at router 3.

## Understand The Problem

- A larger `p` means a smaller block, so a line that knows the place better.
- The place of a line in the table means nothing.
- Only handing on costs a hop; delivering does not.

> **Note:** `traceroute` uses this rule. It sends packets with the limits 1, 2, 3, …, and each router that drops one writes back. The rules are in RFC 1812; IPv4 calls the limit TTL.

## Coming Up With The Solution

### Example 1: a parcel for one village

Router 1 knows `10.0.0.0/8` to 2 and `10.3.0.0/16` to 4. A packet for 10.3.0.9 with limit 2 fits both, and 16 beats 8. The limit becomes 1 and the packet goes to router 4. Its line says `here`, so it is delivered with 1 left.

**Why this example?** It shows both choices of a router: which line, and whether the packet may move on.

### Brute force

Look at every line at every router: at most 1000 · 255 · 40, about 10 million comparisons.

### Optimal

That is fast enough, so be careful, not clever. In one pass keep the covering line with the largest `p`. Then ask in the stated order: no line, `here`, limit used up, move on. Compare first bits by dividing by 2^(32 − p) and rounding down. No memory of visited routers is needed, because the limit ends every circle.

## Writing The Solution

Read the input, call `carry`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(q · L · m) and the extra space is O(1).

Common mistake: Bit operators in JavaScript work on 32-bit numbers. A shift by 32 does nothing, which breaks `/0`, and `&` can turn a high address negative.

**The most exact line shows the way, and the hop limit pays for it.**
