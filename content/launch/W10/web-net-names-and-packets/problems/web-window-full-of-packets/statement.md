At a village well, buckets go along a line of people to a tank. The man at the well does not wait for each bucket to be reported: several may be on their way at once, but never more than a fixed number. A computer sends **packets** the same way, and that number is its **window**.

A sender has the packets `1` to `n` for a receiver. Time runs in ticks `0, 1, 2, …`.

- **The way** takes `d` ticks. A packet sent at tick `x` arrives at `x + d`, and the answer sent then reaches the sender at `x + 2d`. Answers are never lost.
- **Losses.** All sendings are counted, first ones and repeats together: 1st, 2nd, 3rd, … A list names the sendings that get lost. They never arrive.
- **The receiver** keeps every packet that arrives, also a later one while an earlier one is missing. For each arriving packet, also a repeated one, it sends an **acknowledgement**: the smallest packet number it does not have yet (`n + 1` when it has all).
- **The sender** knows `base`, the largest acknowledgement it has received, at first `1`. Packets before `base` are done. A packet sent at least once and not done is **open**. New packets go out in order, and only packets below `base + w` may be sent.
- **One timer.** It is either off or remembers the tick when it was started. At first it is off.

In every tick this happens, in this order:

1. If a packet arrives at the receiver, it answers as above.
2. If an acknowledgement larger than `base` reaches the sender, `base` takes its value. If `base` is now `n + 1`, everything ends at this tick. Otherwise the timer is started again now if packets are open, and turned off if none is. An acknowledgement that is not larger changes nothing.
3. The sender sends at most one packet:
   - If the timer is on and was started `limit` or more ticks ago, it sends packet `base` again, and only that one, and starts the timer again now.
   - Otherwise, if there is a new packet and the window allows it, it sends the next new one. If the timer is off, it starts now.

**Write `runWindow(n, w, d, limit, lost)`.** `lost` is an array of sending numbers in rising order. Return `[tick, sent, most]`: the tick when everything ends, how many sendings there were, lost ones too, and the largest number of packets open at the end of any tick.

Real TCP counts bytes, changes its window all the time and doubles its waiting time; here both stay fixed. The program around your function reads the cases and prints.
