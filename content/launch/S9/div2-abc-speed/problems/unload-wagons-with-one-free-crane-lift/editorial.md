## Problem

**Remove one wagon and order the rest so that the total charge is smallest.**

```text
Input   Output
3       6
3 1
1 2
4 4
```

By hours per rupee the order is (1, 2), (4, 4), (3, 1), with charges 2, 20 and 8. Lifting (4, 4) saves its 20 and also 4 hours of wagon (3, 1), so 30 - 24 = 6.

## Understand The Problem

- A wagon pays until the moment it is empty.
- The order changes the finish times but not the hours.
- The crane removes a wagon and its hours.

> **Note:** The best order of the rest stays the sorted order after one removal.

## Coming Up With The Solution

### Example 1: a delay that costs more

Take (10, 1) and three wagons (1, 5). The fast three finish at 1, 2, 3 and cost 30. The slow one finishes at 13 and costs 13. Lifting the first fast wagon saves its 5, 5 + 5 for the two behind and 1 for the slow one, that is 16. Lifting the slow one saves only 13.

**Why this example?** Both the own charge and the delay it causes must be added.

### Brute force

Try every removal and every order. That is far too slow even for 12 wagons.

### Optimal

Compare neighbours `a` and `b`: putting `a` first is better when `hours[a] * rate[b]` is less than `hours[b] * rate[a]`. So sort by hours per rate. Walk the order with a clock and add the charges. Removing wagon `k` saves its own charge `rate[k] * clock` plus `hours[k]` times the rates of all later wagons. Keep the largest saving and subtract it. Use 64 bits.

## Writing The Solution

Read the input, call `smallestFine`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:unload-wagons-with-one-free-cr-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: lifting the wagon with the largest own charge, and forgetting the delay.

**The price of a job is what it pays plus what it makes others pay.**
