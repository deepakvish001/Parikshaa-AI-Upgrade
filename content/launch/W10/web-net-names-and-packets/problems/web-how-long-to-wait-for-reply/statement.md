You send letters to a hill village and wait for the replies. How long before you say "it is lost" and write again? Too short wastes letters, too long wastes days. A **TCP** sender has the same worry with every packet. It learns its waiting time from the replies.

The timer holds three numbers in milliseconds:

- `srtt`: the smoothed reply time,
- `rttvar`: how much the reply times swing around it,
- `rto`: how long to wait for a reply now. It starts at `1000`.

There are three kinds of events.

**`once R`**: a packet that was sent only once is answered after `R` milliseconds. The timer learns from it.

- The first time this event comes: `srtt = R` and `rttvar = R / 2`.
- Every later time, in this order: first `rttvar = 3/4 · rttvar + 1/4 · |srtt − R|`, where `srtt` is still the old one, then `srtt = 7/8 · srtt + 1/8 · R`.
- Then `rto = srtt + 4 · rttvar`. If that is under `1000`, `rto` becomes `1000`; if it is over `60000`, it becomes `60000`.

**`again R`**: a packet that was sent more than once is answered. Nobody can tell which copy this reply belongs to, so nothing changes.

**`timeout`**: no reply came in time. `rto` is doubled, but never goes over `60000`. `srtt` and `rttvar` stay.

**Write the class `WaitTimer`.** It has `reply(ms, sentAgain)`, where `sentAgain` is `true` for `again`, then `timeout()`, and `wait()`, which returns the present `rto`. Do not round anything.

We leave two things out: how finely the sender's clock ticks, and a special rule for opening a connection. The program around the class plays the events and prints `wait()` after each one.
