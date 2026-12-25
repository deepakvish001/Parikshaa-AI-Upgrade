## Problem

**Share the orders among halwais so that the total waiting time is the smallest.**

```text
Input     Output
2 4       24
1 4
1 2 4 6
```

The four cheapest prices are 1, 2, 3 and 4 per kilo, so the total is 6·1 + 4·2 + 2·3 + 1·4 = 24.

## Understand The Problem

- `v` is minutes per kilo, so a smaller number means a faster halwai.
- Each customer waits from minute 0 until his order is ready.
- A halwai may be left without work.

> **Note:** The total can reach about 5·10^15, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: two halwais with speeds 2 and 3

The places cost 2, 4, 6 per kilo on the first and 3, 6, 9 on the second. For orders of 3, 2 and 2 kilos the three cheapest are 2, 3 and 4. The total is 3·2 + 2·3 + 2·4 = 20.

**Why this example?** The slow halwai gets the middle order, though he is never the fastest choice for a single order.

### Brute force

Try all `m^n` ways of sharing, with each halwai doing small orders first. It works only for a handful of orders.

### Optimal

Count the waiting from the order side. If a halwai makes an order and k − 1 orders after it, then k customers wait through its `v·t` minutes. So every place, the k-th from the end of a halwai, has a price `k·v` per kilo. We need the n cheapest places and must pair them with orders. By the exchange argument, the biggest order gets the cheapest place. The cheapest places of one halwai are used in sequence, so a min heap holding the next price of each halwai is enough.

## Writing The Solution

Read the input, call `leastWaiting`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:halwai-counters-of-different-s-run]]

The time complexity is O((n + m) log m) and the extra space is O(n + m).

Common mistake: giving each order to whoever would finish it soonest.

**Charge each job for everyone who waits behind it, then the problem is only matching prices with sizes.**
