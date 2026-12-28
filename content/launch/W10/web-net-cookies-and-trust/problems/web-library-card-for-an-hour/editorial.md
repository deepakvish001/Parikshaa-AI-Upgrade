## Problem

**For every shown id, say whose session it is, if that session is still going on.**

```text
Input                 Output
9 100 250             asha
login 0 asha k1 -     asha
visit 60 k1           ravi
visit 150 k1          asha
login 155 ravi m7 -   login again
visit 200 m7          ravi
visit 240 k1          login again
visit 260 k1
visit 280 m7
visit 390 m7
```

The visit at 240 comes 90 seconds after the one at 150, so it passes. At 260 the idle time is only 20, but the total limit stops the session.

## Understand The Problem

- Two times belong to a session: its start and its last use.
- A login in a browser with an old id ends that old session.
- The same user may have several sessions, one for each device.

> **Note:** Look under Application, then Cookies, in the browser's tools: many sites keep the session id in a cookie there. A new id at login matters: otherwise somebody could slip you an id he knows, wait for your login and use your account.

## Coming Up With The Solution

### Example 1: a short evening

Let `idle` be 20 and `total` 50. Login at 100. A visit at 115 passes, the idle end moves to 135. A visit at 134 passes, the end would move to 154. But the total limit ends the session at 150. A visit at 149 passes, and one at 150 is refused.

**Why this example?** The idle limit alone would let the session go on; here the second limit decides.

### Brute force

Before each event, check every session and remove the ended ones. With 30,000 events and up to that many sessions this is hundreds of millions of checks.

### Optimal

Keep the sessions in a map by id. When an id is shown, find its session and compare both times with the limits. If one is reached, delete it and answer `login again`; otherwise set the last use to now. A login deletes the old id and adds the new one. Ended sessions that nobody shows again stay in memory; a real server sweeps them out now and then.

## Writing The Solution

Make one `CardDesk`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Writing the last use before the check. Then a refused visit wakes the session up.

**Check first, then renew, and never renew the start.**
