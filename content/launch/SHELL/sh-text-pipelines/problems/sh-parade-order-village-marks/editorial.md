## Problem

**In which order do the troupes walk, and which position does each get?**

```text
Input                Output
4                    1:Amli:toli:61
Kheda:mor:42         2:Amli:rang:35
Amli:rang:35         3:Kheda:dhol wale:57
Kheda:dhol wale:57   4:Kheda:mor:42
Amli:toli:61
```

The two troupes of Amli come first, the one with 61 marks ahead, and then the two of Kheda.

## Understand The Problem

- The village is compared as text and the marks as numbers, from high to low.
- A full tie keeps the order of the input.

> **Note:** The separator is `:`, because names may contain spaces.

## Coming Up With The Solution

### Example 1: a tie on both keys

Take `Sona:tota:4`, `Sona:aam:8`, `Sona:kela:4` and `Dhan:ber:2`. The village key puts `Dhan` first. Inside `Sona` the marks key puts `aam` with 8 first. `tota` and `kela` agree on both keys. With `-s` they stay as they arrived, so `tota` is third and `kela` is fourth. Without `-s`, `sort` would compare the whole lines and put `kela` first. At the end `nl` writes 1 to 4 in front.

**Why this example?** the arrival order here is the opposite of the name order.

### Brute force

Look through all remaining lines for the next troupe, print it and remove it. With 20000 troupes this reads the list 20000 times.

### Optimal

`-t:` splits at the colon. `-k1,1` compares only the village, and the end of the key matters: plain `-k1` would use the rest of the line too. `-k3,3nr` compares the marks as numbers, largest first, and the letters affect this key only. `-s` switches off the last comparison of the whole line. `nl -ba -w1 -s:` numbers every line without padding.

## Writing The Solution

Read the input, call `parade`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: Leaving out `-s` gives the right output until two troupes tie, and then orders them by name.

**Say where each key ends, and say `-s` when arrival order counts.**
