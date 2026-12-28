## Problem

**When is the last packet acknowledged, with how many sendings, and how many packets were open at most?**

```text
Input         Output
1             14 4 2
3 2 2 6 1 2
```

One loss costs a lot here: without it all would be over at tick 8 with three sendings.

## Understand The Problem

- The sender sees a packet done only `2d` ticks after sending it.
- One acknowledgement can finish several packets at once.
- A repeat needs no room in the window, because its packet is open already.

> **Note:** The one timer and its restarts follow RFC 6298, section 5; window and acknowledgement are in RFC 9293. In Wireshark look for "TCP Retransmission".

## Coming Up With The Solution

### Example 1: one lost bucket in a window of three

Three packets, `w = 3`, `d = 1`, `limit = 4`, sending 1 is lost. Packets 1, 2, 3 leave at ticks 0, 1, 2. Packets 2 and 3 arrive, and both answers say 1. The timer has run since tick 0, so packet 1 goes again at 4 and arrives at 5. The receiver now has all three, and the answer 4 is back at 6: `6 4 3`.

**Why this example?** It shows an answer without news, and one answer that finishes three packets.

### Brute force

Searching the first missing packet from 1 at every arrival costs up to 2000 steps for each packet that arrives.

### Optimal

Store what left at each tick, and look `d` ticks back for arrivals. The receiver's pointer to the first missing packet only moves forward. The sender holds `base`, the next new number and the tick when the timer started. Do the three steps in the given order. With these limits there are under a million ticks.

## Writing The Solution

Read the input, call `runWindow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(T + n) and the extra space is O(T + n).

Common mistake: Starting the timer again at the wrong moment: with each sending, or with an answer that brings nothing new.

**Keep both sides apart, keep the order inside a tick, and the rest follows.**
