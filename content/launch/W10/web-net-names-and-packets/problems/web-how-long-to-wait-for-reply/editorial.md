## Problem

**After each event, how long should the sender wait for a reply?**

```text
Input        Output
6            1000.000000
once 200     1175.000000
once 800     2350.000000
timeout      2350.000000
again 3000   1653.125000
once 900     3306.250000
timeout
```

The reply of 800 is far from the smoothed 200, so the swing jumps to 225 and the wait rises to 1175.

## Understand The Problem

- A bigger swing means a longer wait, even when the replies are quick on average.
- `rto` is stored after the limits are applied; a timeout doubles that stored value.
- The first learned reply may come after timeouts.

> **Note:** The names and the numbers 1/8, 1/4 and 4 are in RFC 6298. There 60 seconds is the smallest upper limit allowed, and many systems use a floor under one second. On Linux, `ss -ti` shows `rto` and `rtt` for each connection.

## Coming Up With The Solution

### Example 1: a slow road that gets quicker

`once 1600` gives `srtt` 1600, `rttvar` 800, wait 4800. A timeout makes it 9600. `once 800`: the swing is 600 + 200 = 800, then `srtt` = 1400 + 100 = 1500, and the wait is 4700. The doubling is gone.

**Why this example?** It shows that a timeout changes only the wait, and that the next learned reply works it out afresh.

### Brute force

Playing the whole log again for each question is right, but costs about 800 million steps for 40,000 events.

### Optimal

Keep `srtt`, `rttvar` and `rto`. A learned reply updates the swing with the old `srtt`, then `srtt`, then `rto` with both limits. A timeout doubles `rto` and cuts it at 60000. An `again` reply returns at once.

## Writing The Solution

Make one `WaitTimer`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: Updating `srtt` first. The swing is then measured from a point that has already moved towards the reply, and comes out too small.

**Learn from clear replies, and be patient when there are none.**
