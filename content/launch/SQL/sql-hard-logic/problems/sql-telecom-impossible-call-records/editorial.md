## Problem

**Label every call record that could not have happened, one row per reason.**

## Understand The Problem

Four independent checks share one output shape, so build four small queries and join them with `UNION ALL`. A record may appear more than once, for example a ghost tower with a clock running backwards.

> **Note:** Only `overlap` depends on other records being sane. Remove copies and negative durations before you build the timeline.

## Coming Up With The Solution

**Why this example?** Calls 5 and 6 are identical missed calls of 0 seconds, so a duplicate appears without any overlap, and the two ideas stay separate.

For overlaps, comparing with the previous call feels enough. Picture a call from 9:00 to 11:00 followed by short ones at 9:10 and 9:30. The 9:30 call does not touch the 9:10 call, yet the SIM was busy. What matters is the latest end among all earlier calls.

For towers, `NOT IN` quietly drops NULL. `NOT EXISTS` treats it as unknown to the list.

## Writing The Solution

`copies` numbers identical records; `timeline` carries `busy_until`. Each branch of the union reads one of them or `calls`.

[[code-tabs]]

The order `started_at, call_id` settles calls that start in the same second.

## Testing / Reflection

Try back-to-back calls, a long call covering three, the same start time, NULL towers, and three copies of one record.

**Time complexity:** a few sorts of `n` rows, `O(n log n)`, against `O(k²)` pairs per SIM for the self join.

**For "was it still busy", remember the furthest end, not the last one.**
