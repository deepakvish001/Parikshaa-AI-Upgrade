## Problem

**After each segment, which byte is the first one missing, and how many are already there beyond it?**

```text
Input   Output
5 1     5 0
1 4     5 3
9 3     7 3
5 2     12 0
7 2     12 0
5 2
```

The fourth segment brings only 7 and 8, yet the answer grows by five, because 9, 10 and 11 were waiting.

## Understand The Problem

- The answer never gets smaller.
- A segment may begin before the wanted byte and still bring something new.
- Waiting bytes are counted as different bytes, not as segments.

> **Note:** Wireshark shows this number as `Ack`. Several answers with the same number tell the sender that something is missing. The rule is in RFC 9293, section 3.4.

## Coming Up With The Solution

### Example 1: a strip that joins two others

Let `first` be 0. Bytes 4 to 5 come, then 8 to 9: answer 0, with 2 and then 4 waiting. Bytes 5 to 8 touch both stretches, so one stretch 4 to 9 is left: 6 waiting. Bytes 0 to 3 begin at the wanted byte and touch it. The answer is 10, and nothing waits.

**Why this example?** It shows both kinds of joining: behind the gap, and at the front.

### Brute force

Walk over all kept segments after every arrival. With 50,000 waiting segments that is over a billion steps.

### Optimal

Keep only the waiting stretches, sorted and never touching. First cut off what lies before the wanted byte. Binary search finds the first stretch the segment can touch; take it and its neighbours out while they touch, and grow the segment. If it now begins at the wanted byte, move the number to its end. Otherwise put it back into the list. The count changes with each stretch taken out or put in.

## Writing The Solution

Read the input, call `askNext`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Treating a segment that starts too early as a repeat. Its last bytes may be exactly the missing ones.

**Remember stretches, not bytes, and let the first gap speak.**
